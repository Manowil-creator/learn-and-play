-- Learn and Play 4.53: mensajes del buzón de familia. Antes hay que haber ejecutado cuenta-familia.sql.
-- Pegar entero en Supabase > SQL Editor > New query > Run. Se puede ejecutar más de una vez.
-- El informe de la semana no pasa por aquí: lo prepara la app y viaja con el progreso de cada jugador (js/buzon.js).
create table if not exists public.lp_buzon (
  id      uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  titulo  text not null check (char_length(titulo) between 1 and 80),
  texto   text not null check (char_length(texto) between 1 and 2000),
  creado  timestamptz not null default now(),
  leido   timestamptz
);
create index if not exists lp_buzon_cuenta on public.lp_buzon (user_id, creado desc);
alter table public.lp_buzon enable row level security;
revoke all on public.lp_buzon from public, anon, authenticated;
-- La familia lee lo suyo, lo marca como leído y lo borra. No puede escribir mensajes ni cambiar su texto
grant select, delete on public.lp_buzon to authenticated;
grant update (leido) on public.lp_buzon to authenticated;
drop policy if exists "leer mi buzon" on public.lp_buzon;
drop policy if exists "marcar mi buzon" on public.lp_buzon;
drop policy if exists "borrar de mi buzon" on public.lp_buzon;
create policy "leer mi buzon" on public.lp_buzon for select to authenticated
  using ((select auth.uid()) = user_id and coalesce(((select auth.jwt()) ->> 'is_anonymous')::boolean, false) = false);
create policy "marcar mi buzon" on public.lp_buzon for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "borrar de mi buzon" on public.lp_buzon for delete to authenticated
  using ((select auth.uid()) = user_id);

-- Deja un mensaje en el buzón de una familia. No la puede llamar la app: solo otra función que antes compruebe que es el administrador, o el SQL Editor
create or replace function public.lp_buzon_escribe(cuenta uuid, titulo text, cuerpo text) returns boolean language plpgsql security definer set search_path = '' as $$
declare t text := btrim(coalesce($2, '')); c text := btrim(coalesce($3, ''));
begin
  if char_length(t) not between 1 and 80 or char_length(c) not between 1 and 2000 or not exists (select 1 from auth.users u where u.id = cuenta) then return false; end if;
  insert into public.lp_buzon (user_id, titulo, texto) values (cuenta, t, c);
  return true;
end; $$;
revoke all on function public.lp_buzon_escribe(uuid, text, text) from public, anon, authenticated;

-- El informe por correo (4.32) ya no se usa: se para su tarea de cada diez minutos, si estaba puesta. Sus tablas no se tocan
do $$ begin
  if to_regclass('cron.job') is not null then perform cron.unschedule(jobid) from cron.job where jobname = 'lp-correos'; end if;
end; $$;
