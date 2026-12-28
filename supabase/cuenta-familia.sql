-- Learn and Play 4.0: cuenta de familia. Pegar en Supabase > SQL Editor > New query > Run, en el mismo proyecto que Friends Stars.
-- Se puede ejecutar más de una vez. No toca la tabla de Friends Stars.
create table if not exists public.lp_jugadores (
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  uid        text not null check (uid ~ '^[a-z0-9]{12,40}$'),   -- un jugador; es un código al azar
  v          integer not null default 1,                         -- sube en cada guardado: evita pisar el de otro dispositivo
  ep         integer not null default 0,
  borrado    boolean not null default false,
  datos      jsonb check (datos is null or octet_length(datos::text) < 700000),
  updated_at timestamptz not null default now(),
  primary key (user_id, uid)
);
alter table public.lp_jugadores enable row level security;
revoke all on public.lp_jugadores from anon, authenticated;
grant select, insert, update on public.lp_jugadores to authenticated;

-- Cada cuenta solo ve y cambia lo suyo. Las cuentas de invitado no entran
drop policy if exists "leer mis jugadores" on public.lp_jugadores;
drop policy if exists "crear mis jugadores" on public.lp_jugadores;
drop policy if exists "cambiar mis jugadores" on public.lp_jugadores;
create policy "leer mis jugadores" on public.lp_jugadores for select to authenticated
  using ((select auth.uid()) = user_id and coalesce(((select auth.jwt()) ->> 'is_anonymous')::boolean, false) = false);
create policy "crear mis jugadores" on public.lp_jugadores for insert to authenticated
  with check ((select auth.uid()) = user_id and coalesce(((select auth.jwt()) ->> 'is_anonymous')::boolean, false) = false);
create policy "cambiar mis jugadores" on public.lp_jugadores for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id and coalesce(((select auth.jwt()) ->> 'is_anonymous')::boolean, false) = false);

-- Tope de filas por cuenta y fecha del último guardado
create or replace function public.lp_jugadores_antes() returns trigger language plpgsql security invoker set search_path = '' as $$
begin
  new.updated_at := now();
  if tg_op = 'INSERT' and (select count(*) from public.lp_jugadores where user_id = new.user_id) >= 30 then
    raise exception 'demasiados jugadores';
  end if;
  return new;
end; $$;
drop trigger if exists lp_jugadores_antes on public.lp_jugadores;
create trigger lp_jugadores_antes before insert or update on public.lp_jugadores for each row execute function public.lp_jugadores_antes();

-- Borrar la cuenta entera desde la app: usuario, jugadores y la partida de Friends Stars
create or replace function public.lp_borrar_cuenta() returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'sin sesión'; end if;
  delete from auth.users where id = auth.uid();
end; $$;
revoke all on function public.lp_borrar_cuenta() from public, anon;
grant execute on function public.lp_borrar_cuenta() to authenticated;
