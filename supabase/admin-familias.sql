-- Learn and Play 4.54: panel de administración (admin.html). Antes hay que haber ejecutado cuenta-familia.sql.
-- Pegar entero en Supabase > SQL Editor > New query > Run. Se puede ejecutar más de una vez.
-- Después, una sola vez, con el correo de la cuenta de Google que administra:   select public.lp_admin_alta('tu@gmail.com');
-- Para quitarle el permiso:   select public.lp_admin_baja('tu@gmail.com');
-- La web y este archivo son públicos: el permiso se comprueba aquí, en cada función, y no en la pantalla.

create table if not exists public.lp_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  creado  timestamptz not null default now()
);
-- Lo que apunta el administrador de una familia
create table if not exists public.lp_admin_notas (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  texto      text not null default '' check (char_length(texto) <= 1000),
  pendiente  boolean not null default false,
  updated_at timestamptz not null default now()
);
-- Qué ha mirado o cambiado el administrador, y cuándo. Se guarda un año
create table if not exists public.lp_admin_registro (
  id      bigint generated always as identity primary key,
  admin   uuid not null,
  familia uuid,
  accion  text not null,
  detalle text not null default '',
  creado  timestamptz not null default now()
);
create index if not exists lp_admin_registro_familia on public.lp_admin_registro (familia, creado desc);
alter table public.lp_admins enable row level security;
alter table public.lp_admin_notas enable row level security;
alter table public.lp_admin_registro enable row level security;
revoke all on public.lp_admins, public.lp_admin_notas, public.lp_admin_registro from public, anon, authenticated;

-- ---------- El permiso ----------
create or replace function public.lp_admin_soy() returns boolean language sql stable security definer set search_path = '' as $$
  select auth.uid() is not null and not coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false) and exists (select 1 from public.lp_admins a where a.user_id = auth.uid());
$$;
create or replace function public.lp_admin_yo() returns uuid language plpgsql stable security definer set search_path = '' as $$
begin
  if public.lp_admin_soy() is not true then raise exception 'solo para administradores' using errcode = '42501'; end if;
  return auth.uid();
end; $$;
-- Solo desde el SQL Editor. Pide una cuenta de Google, y le quita la contraseña y las sesiones abiertas: así nadie que hubiera
-- registrado antes ese correo con una contraseña suya puede entrar como administrador
create or replace function public.lp_admin_alta(correo text) returns text language plpgsql security definer set search_path = '' as $$
declare quien uuid;
begin
  select u.id into quien from auth.users u where lower(u.email) = lower(trim(correo)) and u.email_confirmed_at is not null;
  if quien is null then raise exception 'No hay ninguna cuenta con ese correo. Entra primero en la app con Google.'; end if;
  if not exists (select 1 from auth.identities i where i.user_id = quien and i.provider = 'google') then raise exception 'Esa cuenta no entra con Google. Entra primero en la app con Google.'; end if;
  if exists (select 1 from public.lp_admins a where a.user_id = quien) then return 'Esa cuenta ya administra.'; end if;
  update auth.users set encrypted_password = null where id = quien;
  delete from auth.sessions where user_id = quien;
  insert into public.lp_admins (user_id) values (quien);
  return 'Listo. Vuelve a entrar en la app con Google y abre admin.html.';
end; $$;
create or replace function public.lp_admin_baja(correo text) returns text language plpgsql security definer set search_path = '' as $$
begin
  delete from public.lp_admins a using auth.users u where u.id = a.user_id and lower(u.email) = lower(trim(correo));
  return case when found then 'Hecho: ya no administra.' else 'Esa cuenta no administraba.' end;
end; $$;

-- ---------- Leer sin fiarse: cada familia escribe lo suyo, y un dato raro no puede estropear el panel ----------
create or replace function public.lp_admin_n(x jsonb) returns numeric language sql immutable set search_path = '' as $$
  select case when jsonb_typeof(x) = 'number' then least(greatest(x::numeric, 0), 1000000000) else 0 end;
$$;
create or replace function public.lp_admin_t(x jsonb, largo integer) returns text language sql immutable set search_path = '' as $$
  select case when jsonb_typeof(x) = 'string' then left(regexp_replace(x #>> '{}', '[<>&"''`[:cntrl:]]', '', 'g'), largo) else '' end;
$$;
-- Los días en los que ha practicado, hasta hoy
create or replace function public.lp_admin_dias(p jsonb, hoy date) returns text[] language sql immutable set search_path = '' as $$
  select coalesce(array_agg(distinct d order by d), '{}') from jsonb_array_elements_text(case when jsonb_typeof(p -> 'dias') = 'array' then p -> 'dias' else '[]' end) d where d ~ '^20\d\d-\d\d-\d\d$' and d <= hoy::text;
$$;
create or replace function public.lp_admin_hoy() returns date language sql stable set search_path = '' as $$ select (now() at time zone 'Europe/Madrid')::date; $$;
-- Un jugador por fila, con lo que necesitan la lista y las estadísticas. bytes: la app deja de guardar a partir de 450000
create or replace function public.lp_admin_jugadores() returns table (user_id uuid, uid text, curso text, dias text[], minutos integer, guardado timestamptz, bytes integer) language sql stable security definer set search_path = '' as $$
  select j.user_id, j.uid, coalesce(substring(public.lp_admin_t(j.datos -> 'curso', 1) from '^[1-6]$'), ''), public.lp_admin_dias(j.datos -> 'p', public.lp_admin_hoy()),
    (select coalesce(round(sum(least(public.lp_admin_n(s.value -> 't'), 14400)) / 60), 0)::integer from jsonb_each(case when jsonb_typeof(j.datos #> '{p,sesiones}') = 'object' then j.datos #> '{p,sesiones}' else '{}' end) s where s.key between (public.lp_admin_hoy() - 6)::text and public.lp_admin_hoy()::text),
    j.updated_at, octet_length(j.datos::text)
  from public.lp_jugadores j where not j.borrado and j.datos is not null;
$$;
create or replace function public.lp_admin_apunta(que text, cual uuid, mas text default '') returns void language plpgsql security definer set search_path = '' as $$
begin
  delete from public.lp_admin_registro where creado < now() - interval '1 year';
  insert into public.lp_admin_registro (admin, familia, accion, detalle) values (auth.uid(), cual, que, left(mas, 300));
end; $$;
-- El buzón de Familia (buzon-familia.sql), si está instalado
create or replace function public.lp_admin_hay_buzon() returns boolean language sql stable set search_path = '' as $$ select to_regprocedure('public.lp_buzon_escribe(uuid,text,text)') is not null; $$;
create or replace function public.lp_admin_buzon(cual uuid, titulo text, texto text) returns boolean language plpgsql security definer set search_path = '' as $$
declare r boolean;
begin
  if not public.lp_admin_hay_buzon() then return false; end if;
  execute 'select public.lp_buzon_escribe($1, $2, $3)' into r using cual, titulo, texto;
  return coalesce(r, false);
end; $$;

-- ---------- Lo que llama el panel. Todas empiezan por comprobar el permiso ----------
-- Las cifras de toda la app, sin nombres ni correos
create or replace function public.lp_admin_resumen() returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare yo uuid := public.lp_admin_yo(); hoy date := public.lp_admin_hoy(); r jsonb;
begin
  with j as materialized (select * from public.lp_admin_jugadores()), f as (select u.id, u.created_at from auth.users u where u.email is not null and not coalesce(u.is_anonymous, false))
  select jsonb_build_object(
    'hoy', hoy, 'familias', (select count(*) from f), 'nuevas', (select count(*) from f where created_at > now() - interval '30 days'),
    'activas', (select count(distinct user_id) from j where dias && array(select (hoy - i)::text from generate_series(0, 6) i)),
    'jugadores', (select count(*) from j), 'jugadores_activos', (select count(*) from j where dias && array(select (hoy - i)::text from generate_series(0, 6) i)),
    'minutos', (select coalesce(sum(minutos), 0) from j), 'pendientes', (select count(*) from public.lp_admin_notas where pendiente),
    'cursos', (select coalesce(jsonb_object_agg(c, n), '{}') from (select curso c, count(*) n from j group by curso) x),
    'dias', (select jsonb_agg(jsonb_build_object('d', hoy - i, 'n', (select count(*) from j where (hoy - i)::text = any (dias))) order by i desc) from generate_series(0, 13) i),
    'megas', round(pg_database_size(current_database()) / 1048576.0)) into r;
  return r;
end; $$;

-- La lista. filtro: '' todas, 'avisos' las que piden atención, 'pendiente' las marcadas. orden: 'uso', 'nuevas' o 'correo'
create or replace function public.lp_admin_familias(busca text default '', filtro text default '', orden text default 'uso', salta integer default 0) returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare yo uuid := public.lp_admin_yo(); hoy date := public.lp_admin_hoy(); r jsonb;
begin
  with j as materialized (select x.user_id, count(*) jugadores, max(x.dias[cardinality(x.dias)]) ultimo, max(x.guardado) guardado, max(x.bytes) bytes, sum((select count(*) from unnest(x.dias) d where d >= (hoy - 6)::text)) dias7 from public.lp_admin_jugadores() x group by x.user_id),
  f as (select u.id, u.email correo, u.created_at creada, coalesce(j.jugadores, 0) jugadores, j.ultimo, j.guardado, coalesce(j.dias7, 0) dias7, coalesce(n.pendiente, false) pendiente,
      array_remove(array[case when j.jugadores is null and u.created_at < now() - interval '1 day' then 'vacia' end, case when j.ultimo < (hoy - 14)::text then 'parada' end, case when j.bytes > 400000 then 'llena' end], null) avisos
    from auth.users u left join j on j.user_id = u.id left join public.lp_admin_notas n on n.user_id = u.id where u.email is not null and not coalesce(u.is_anonymous, false)),
  g as (select * from f where (coalesce(trim(busca), '') = '' or position(lower(trim(busca)) in lower(correo)) > 0) and (coalesce(filtro, '') = '' or (filtro = 'avisos' and avisos <> '{}') or (filtro = 'pendiente' and pendiente))),
  h as (select *, row_number() over (order by case when orden = 'correo' then lower(correo) end, case when orden = 'nuevas' then creada end desc nulls last, ultimo desc nulls last, creada desc, id) k from g)
  select jsonb_build_object('total', (select count(*) from g), 'familias', coalesce((select jsonb_agg(to_jsonb(h) - 'k' order by k) from h where k > greatest(salta, 0) and k <= greatest(salta, 0) + 50), '[]')) into r;
  return r;
end; $$;

-- Una familia por dentro. Queda apuntado que se ha mirado
create or replace function public.lp_admin_familia(cual uuid) returns jsonb language plpgsql security definer set search_path = '' as $$
declare yo uuid := public.lp_admin_yo(); r jsonb;
begin
  select jsonb_build_object('id', u.id, 'correo', u.email, 'creada', u.created_at, 'entrada', u.last_sign_in_at, 'admin', exists (select 1 from public.lp_admins a where a.user_id = u.id), 'buzon', public.lp_admin_hay_buzon(),
    'nota', coalesce((select n.texto from public.lp_admin_notas n where n.user_id = u.id), ''), 'pendiente', coalesce((select n.pendiente from public.lp_admin_notas n where n.user_id = u.id), false),
    -- de cada jugador solo lo que hace falta para ver su uso y su semana: ni juegos, ni partida de Friends Stars
    'jugadores', coalesce((select jsonb_agg(jsonb_build_object('uid', j.uid, 'v', j.v, 'guardado', j.updated_at, 'bytes', octet_length(j.datos::text), 'curso', public.lp_admin_t(j.datos -> 'curso', 1), 'nombre', public.lp_admin_t(j.datos #> '{p,nombre}', 14), 'alias', public.lp_admin_t(j.datos #> '{p,alias}', 14),
        'p', (select coalesce(jsonb_object_agg(k.key, k.value), '{}') from jsonb_each(case when jsonb_typeof(j.datos -> 'p') = 'object' then j.datos -> 'p' else '{}' end) k where k.key in ('stars', 'alias', 'dias', 'diario', 'desde', 'sesiones', 'learn', 'lastSessionDay', 'limiteFs', 'online'))) order by j.uid)
      from public.lp_jugadores j where j.user_id = u.id and not j.borrado and j.datos is not null), '[]'),
    'registro', coalesce((select jsonb_agg(jsonb_build_object('a', x.accion, 't', x.detalle, 'd', x.creado) order by x.id desc) from (select * from public.lp_admin_registro g where g.familia = u.id and g.accion <> 'mirar' order by g.id desc limit 20) x), '[]'))
    into r from auth.users u where u.id = cual and u.email is not null;
  if r is null then raise exception 'no existe esa familia'; end if;
  perform public.lp_admin_apunta('mirar', cual);
  return r;
end; $$;

-- Cambia ajustes de un jugador, como si lo hiciera otro dispositivo de la familia: les llega al abrir la app con internet.
-- cambios: { curso: '1'-'6', limiteFs: 0 (sin límite), 10, 15, 20, 30, 45 o 60, nombre, alias, online: 'no' }. Permitir las partidas en línea solo puede hacerlo la familia.
-- Devuelve 'bien', 'cambiado' (la familia ha guardado mientras tanto) o 'nada'
create or replace function public.lp_admin_ajusta(cual uuid, jugador text, version integer, cambios jsonb) returns text language plpgsql security definer set search_path = '' as $$
declare yo uuid := public.lp_admin_yo(); antes jsonb; d jsonb; k text; x jsonb; t text; dicho text[] := '{}'; quien text;
begin
  if jsonb_typeof(cambios) is distinct from 'object' then raise exception 'datos no válidos'; end if;
  select j.datos into antes from public.lp_jugadores j where j.user_id = cual and j.uid = jugador and not j.borrado and j.datos is not null for update;
  if antes is null or jsonb_typeof(antes -> 'p') is distinct from 'object' then raise exception 'no existe ese jugador'; end if;
  d := antes; quien := coalesce(nullif(public.lp_admin_t(antes #> '{p,nombre}', 14), ''), nullif(public.lp_admin_t(antes #> '{p,alias}', 14), ''), 'un jugador');
  for k, x in select * from jsonb_each(cambios) loop
    t := x #>> '{}';
    if k = 'curso' and t ~ '^[1-6]$' then d := jsonb_set(d, '{curso}', to_jsonb(t)); if d is distinct from antes and antes ->> 'curso' is distinct from t then dicho := dicho || ('curso: ' || t || '.º'); end if;
    elsif k = 'limiteFs' and t in ('0', '10', '15', '20', '30', '45', '60') then
      if coalesce(antes #>> '{p,limiteFs}', '0') <> t then dicho := dicho || ('Friends Stars al día: ' || case when t = '0' then 'sin límite' else t || ' minutos' end); end if;
      d := case when t = '0' then d #- '{p,limiteFs}' else jsonb_set(d, '{p,limiteFs}', to_jsonb(t::integer)) end;
    elsif k in ('nombre', 'alias') then
      t := trim(regexp_replace(public.lp_admin_t(to_jsonb(t), 200), '\s+', ' ', 'g'));
      if t = '' or char_length(t) > 14 then raise exception 'datos no válidos'; end if;
      if antes #>> array['p', k] is distinct from t then dicho := dicho || (case k when 'nombre' then 'nombre: ' else 'alias: ' end || t); end if;
      d := jsonb_set(d, array['p', k], to_jsonb(t));
    elsif k = 'online' and t = 'no' then if coalesce(antes #>> '{p,online}', 'no') <> 'no' then dicho := dicho || 'partidas en línea: no permitidas'::text; end if; d := jsonb_set(d, '{p,online}', '"no"');
    else raise exception 'datos no válidos'; end if;
  end loop;
  if cardinality(dicho) = 0 then return 'nada'; end if;
  update public.lp_jugadores j set datos = d, v = j.v + 1 where j.user_id = cual and j.uid = jugador and j.v = version;
  if not found then return 'cambiado'; end if;
  perform public.lp_admin_apunta('ajustar', cual, quien || ', ' || array_to_string(dicho, '; '));
  perform public.lp_admin_buzon(cual, 'Hemos cambiado un ajuste', 'El equipo de Learn and Play ha cambiado un ajuste de ' || quien || '. ' || upper(left(array_to_string(dicho, '; '), 1)) || substr(array_to_string(dicho, '; '), 2) || '. Puedes volver a cambiarlo cuando quieras en Familia, Jugadores.');
  return 'bien';
end; $$;

create or replace function public.lp_admin_nota(cual uuid, texto text, pendiente boolean) returns void language plpgsql security definer set search_path = '' as $$
declare yo uuid := public.lp_admin_yo();
begin
  if coalesce(trim($2), '') = '' and not $3 then delete from public.lp_admin_notas n where n.user_id = cual; return; end if;
  insert into public.lp_admin_notas as n (user_id, texto, pendiente) values (cual, coalesce($2, ''), $3) on conflict (user_id) do update set texto = excluded.texto, pendiente = excluded.pendiente, updated_at = now();
end; $$;

-- Escribe en el buzón de la familia. Devuelve false si no se ha podido
create or replace function public.lp_admin_escribe(cual uuid, titulo text, texto text) returns boolean language plpgsql security definer set search_path = '' as $$
declare yo uuid := public.lp_admin_yo();
begin
  if char_length(trim(coalesce(titulo, ''))) not between 1 and 80 or char_length(trim(coalesce(texto, ''))) not between 1 and 2000 then raise exception 'datos no válidos'; end if;
  if not public.lp_admin_buzon(cual, trim(titulo), trim(texto)) then return false; end if;
  perform public.lp_admin_apunta('escribir', cual, trim(titulo)); return true;
end; $$;

-- Borra la cuenta de una familia que lo ha pedido, con todo lo guardado en la nube. Hay que repetir su correo. A un administrador no se le puede borrar
create or replace function public.lp_admin_borra(cual uuid, correo text) returns boolean language plpgsql security definer set search_path = '' as $$
declare yo uuid := public.lp_admin_yo();
begin
  if exists (select 1 from public.lp_admins a where a.user_id = cual) then raise exception 'es una cuenta de administración'; end if;
  delete from auth.users u where u.id = cual and lower(u.email) = lower(trim(correo));
  if not found then return false; end if;
  delete from public.lp_admin_registro g where g.familia = cual; -- llevaba nombres de jugadores
  perform public.lp_admin_apunta('borrar', cual); return true;
end; $$;

-- ---------- Permisos: de serie, nada. La app solo llama a ocho, y las ocho comprueban al administrador ----------
do $$ declare f regprocedure; begin
  for f in select p.oid::regprocedure from pg_catalog.pg_proc p join pg_catalog.pg_namespace n on n.oid = p.pronamespace where n.nspname = 'public' and p.proname like 'lp\_admin\_%' loop
    execute format('revoke all on function %s from public, anon, authenticated', f);
  end loop;
end; $$;
grant execute on function public.lp_admin_soy(), public.lp_admin_resumen(), public.lp_admin_familias(text, text, text, integer), public.lp_admin_familia(uuid), public.lp_admin_ajusta(uuid, text, integer, jsonb), public.lp_admin_nota(uuid, text, boolean), public.lp_admin_escribe(uuid, text, text), public.lp_admin_borra(uuid, text) to authenticated;
