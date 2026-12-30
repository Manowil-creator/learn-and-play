-- Learn and Play 4.57: borrado automático de cuentas de familia sin uso. Antes hay que haber ejecutado cuenta-familia.sql y admin-familias.sql.
-- Pegar entero en Supabase > SQL Editor > New query > Run. Se puede ejecutar más de una vez.
-- Qué hace: una vez al día borra las cuentas (y todo lo guardado en la nube) que llevan 12 meses sin NINGUNA actividad real.
--   - La actividad se mide por el último guardado de los jugadores (lp_jugadores.updated_at), no solo por el último inicio de sesión:
--     una familia que sigue usando la app con la sesión abierta cuenta como activa aunque no vuelva a entrar con Google.
--   - NUNCA borra una cuenta de administrador (lp_admins).
--   - Solo cuentas de familia (con correo, no invitado).
-- Antes de programarlo puedes ver a quién afectaría:   select * from public.lp_purga_preview(12);   (desde la app, como administrador)

-- ---------- Última actividad real y borrado ----------
-- Devuelve cuántas cuentas ha borrado. 'meses' es el tiempo sin uso (por defecto 12).
create or replace function public.lp_purga_inactivas(meses integer default 12) returns integer
  language plpgsql security definer set search_path = '' as $$
declare corte timestamptz; n integer;
begin
  if meses is null or meses < 1 then meses := 12; end if;
  corte := now() - make_interval(months => meses);

  create temporary table _lp_purga on commit drop as
    select u.id
    from auth.users u
    where u.email is not null
      and not coalesce(u.is_anonymous, false)
      and not exists (select 1 from public.lp_admins a where a.user_id = u.id)
      and greatest(
            coalesce((select max(j.updated_at) from public.lp_jugadores j where j.user_id = u.id), u.created_at),
            coalesce(u.last_sign_in_at, u.created_at)
          ) < corte;

  -- El registro del panel lleva nombres de jugadores y no se borra en cascada: hay que quitarlo a mano
  delete from public.lp_admin_registro g where g.familia in (select id from _lp_purga);
  -- Borrar la cuenta: en cascada caen jugadores, buzón, notas y la partida de Friends Stars
  delete from auth.users u where u.id in (select id from _lp_purga);
  get diagnostics n = row_count;
  return n;
end; $$;
revoke all on function public.lp_purga_inactivas(integer) from public, anon, authenticated;

-- Ver qué cuentas se borrarían, sin borrar nada. Solo el administrador (si no, da error). Correos recortados por privacidad del propio listado
create or replace function public.lp_purga_preview(meses integer default 12)
  returns table (correo text, creada timestamptz, ultima_actividad timestamptz, jugadores bigint)
  language plpgsql stable security definer set search_path = '' as $$
declare yo uuid := public.lp_admin_yo(); m integer := greatest(coalesce(meses, 12), 1);
begin
  return query
  select left(u.email, 3) || '…@…', u.created_at,
         greatest(coalesce((select max(j.updated_at) from public.lp_jugadores j where j.user_id = u.id), u.created_at),
                  coalesce(u.last_sign_in_at, u.created_at)),
         (select count(*) from public.lp_jugadores j where j.user_id = u.id)
  from auth.users u
  where u.email is not null
    and not coalesce(u.is_anonymous, false)
    and not exists (select 1 from public.lp_admins a where a.user_id = u.id)
    and greatest(coalesce((select max(j.updated_at) from public.lp_jugadores j where j.user_id = u.id), u.created_at),
                 coalesce(u.last_sign_in_at, u.created_at)) < now() - make_interval(months => m)
  order by 3;
end; $$;
revoke all on function public.lp_purga_preview(integer) from public, anon;
grant execute on function public.lp_purga_preview(integer) to authenticated;

-- ---------- Cerrar un hueco del borrado desde la app ----------
-- Cuando la familia borra su cuenta (lp_borrar_cuenta, de cuenta-familia.sql), el registro del panel con sus datos no se iba:
-- podía dejar nombres de jugadores en 'detalle'. Aquí se redefine para que también lo borre. (Necesita admin-familias.sql.)
create or replace function public.lp_borrar_cuenta() returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'sin sesión'; end if;
  delete from public.lp_admin_registro where familia = auth.uid();
  delete from auth.users where id = auth.uid();
end; $$;
revoke all on function public.lp_borrar_cuenta() from public, anon;
grant execute on function public.lp_borrar_cuenta() to authenticated;

-- ---------- Programarlo una vez al día ----------
-- Necesita la extensión pg_cron (Database > Extensions). Si no está, actívala y vuelve a ejecutar este archivo.
do $$ begin
  if to_regclass('cron.job') is not null then
    perform cron.unschedule(jobid) from cron.job where jobname = 'lp-purga-inactivas';
    perform cron.schedule('lp-purga-inactivas', '15 4 * * *', 'select public.lp_purga_inactivas(12);');
    raise notice 'Borrado automático programado: cada día a las 04:15 borra las cuentas con 12 meses sin uso.';
  else
    raise notice 'pg_cron no está activo. Actívalo en Database > Extensions (pg_cron) y vuelve a ejecutar este archivo para programar el borrado.';
  end if;
end; $$;
