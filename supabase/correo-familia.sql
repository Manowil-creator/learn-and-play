-- Learn and Play 4.32: informe por correo a la familia. Antes hay que haber ejecutado cuenta-familia.sql.
-- Pegar entero en Supabase > SQL Editor > New query > Run. Se puede ejecutar más de una vez.
-- Después, una sola vez, con la clave de Brevo y el correo que envía:   select public.lp_correo_config('xkeysib-...', 'tu@correo.es');
-- Nadie recibe nada si no lo activa en Familia > Cuenta de familia.
create extension if not exists pg_cron with schema pg_catalog;
create extension if not exists pg_net with schema extensions;

-- Qué quiere recibir cada cuenta. baja: el código del enlace para dejar de recibirlo
create table if not exists public.lp_avisos (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  semanal    boolean not null default false,
  sesion     boolean not null default false,
  falta      boolean not null default false,
  baja       uuid not null unique default gen_random_uuid(),
  updated_at timestamptz not null default now()
);
-- El resumen de cada jugador que prepara la app (js/informe.js), sin nombre: solo el alias, si lo tiene
create table if not exists public.lp_informes (
  user_id    uuid not null references auth.users(id) on delete cascade,
  uid        text not null,
  datos      jsonb not null check (octet_length(datos::text) < 20000),
  updated_at timestamptz not null default now(),
  primary key (user_id, uid)
);
-- Lo enviado. La clave impide mandar dos veces lo mismo
create table if not exists public.lp_correos (
  user_id  uuid not null references auth.users(id) on delete cascade,
  tipo     text not null,
  uid      text not null default '',
  dia      date not null,
  pedido   bigint,
  estado   text not null default 'enviado',
  intentos integer not null default 1,
  creado   timestamptz not null default now(),
  primary key (user_id, tipo, uid, dia)
);
-- A las tablas no llega nadie: solo se usan con las funciones de abajo
alter table public.lp_avisos enable row level security;
alter table public.lp_informes enable row level security;
alter table public.lp_correos enable row level security;
revoke all on public.lp_avisos, public.lp_informes, public.lp_correos from public, anon, authenticated;

-- ---------- Lo que llama la app ----------
create or replace function public.lp_mia() returns uuid language plpgsql stable set search_path = '' as $$
begin
  if auth.uid() is null or coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false) then raise exception 'sin sesión'; end if;
  return auth.uid();
end; $$;

create or replace function public.lp_correo_listo() returns boolean language sql stable security definer set search_path = '' as $$
  select count(*) = 2 from vault.decrypted_secrets where name in ('lp_brevo', 'lp_remitente') and decrypted_secret <> '';
$$;

create or replace function public.lp_avisos_lee() returns jsonb language plpgsql security definer set search_path = '' as $$
declare yo uuid := public.lp_mia(); a public.lp_avisos;
begin
  select * into a from public.lp_avisos where user_id = yo;
  return jsonb_build_object('listo', public.lp_correo_listo(), 'semanal', coalesce(a.semanal, false), 'sesion', coalesce(a.sesion, false), 'falta', coalesce(a.falta, false));
end; $$;

create or replace function public.lp_avisos_pon(semanal boolean, sesion boolean, falta boolean) returns void language plpgsql security definer set search_path = '' as $$
declare yo uuid := public.lp_mia();
begin
  insert into public.lp_avisos as a (user_id, semanal, sesion, falta) values (yo, $1, $2, $3)
    on conflict (user_id) do update set semanal = excluded.semanal, sesion = excluded.sesion, falta = excluded.falta, updated_at = now();
  if not ($1 or $2 or $3) then delete from public.lp_informes where user_id = yo; end if; -- sin correos no hace falta guardarlo
end; $$;

-- Guarda los resúmenes, solo si la cuenta quiere algún correo. Devuelve si los ha guardado
create or replace function public.lp_informe(jugadores jsonb) returns boolean language plpgsql security definer set search_path = '' as $$
declare yo uuid := public.lp_mia(); x jsonb;
begin
  if not exists (select 1 from public.lp_avisos a where a.user_id = yo and (a.semanal or a.sesion or a.falta)) then return false; end if;
  if jsonb_typeof(jugadores) <> 'array' or jsonb_array_length(jugadores) > 3 then raise exception 'datos no válidos'; end if;
  for x in select * from jsonb_array_elements(jugadores) loop
    -- solo de jugadores que son suyos
    if exists (select 1 from public.lp_jugadores j where j.user_id = yo and j.uid = x ->> 'uid' and not j.borrado) then
      insert into public.lp_informes (user_id, uid, datos) values (yo, x ->> 'uid', x - 'uid')
        on conflict (user_id, uid) do update set datos = excluded.datos, updated_at = now();
    end if;
  end loop;
  return true;
end; $$;

-- El enlace «Dejar de recibirlo»: funciona sin entrar en la cuenta
create or replace function public.lp_correo_baja(codigo uuid) returns boolean language plpgsql security definer set search_path = '' as $$
declare quien uuid;
begin
  update public.lp_avisos set semanal = false, sesion = false, falta = false, updated_at = now() where baja = codigo returning user_id into quien;
  if quien is null then return false; end if;
  delete from public.lp_informes where user_id = quien;
  return true;
end; $$;

-- ---------- El texto de los correos ----------
create or replace function public.lp_esc(t text) returns text language sql immutable set search_path = '' as $$
  select replace(replace(replace(replace(coalesce(t, ''), '&', '&amp;'), '<', '&lt;'), '>', '&gt;'), '"', '&quot;');
$$;
create or replace function public.lp_nombre(d jsonb) returns text language sql immutable set search_path = '' as $$
  select left(coalesce(nullif(d ->> 'n', ''), nullif(d ->> 'pj', ''), 'Tu jugador'), 30);
$$;
-- «Ana, Leo y Eva»
create or replace function public.lp_y(l text[]) returns text language sql immutable set search_path = '' as $$
  select case when cardinality(l) < 2 then coalesce(l[1], '') else array_to_string(l[1:cardinality(l) - 1], ', ') || ' y ' || l[cardinality(l)] end;
$$;
create or replace function public.lp_n(n integer, uno text, varios text) returns text language sql immutable set search_path = '' as $$
  select n || ' ' || case when n = 1 then uno else varios end;
$$;
-- Los temas de una lista del informe, tres como mucho. Si se da un día, solo los aprendidos desde entonces
create or replace function public.lp_temas(titulo text, l jsonb, desde text default '') returns text language sql immutable set search_path = '' as $$
  with t as (select x, row_number() over () k, count(*) over () n from jsonb_array_elements(case when jsonb_typeof(l) = 'array' then l else '[]' end) x where coalesce(x ->> 'd', '9') >= desde)
  select coalesce('<p style="margin:14px 0 4px"><b>' || titulo || '</b></p><ul style="margin:0;padding-left:20px">' || string_agg('<li>' || public.lp_esc(x ->> 'q') || case when coalesce(x ->> 'm', '') <> '' then ' <span style="color:#5b5b73">(' || public.lp_esc(x ->> 'm') || ')</span>' else '' end || '</li>', '' order by k) filter (where k <= 3) || '</ul>' || case when max(n) > 3 then '<p style="margin:4px 0 0;color:#5b5b73">Y ' || max(n) - 3 || ' más.</p>' else '' end, '') from t;
$$;
create or replace function public.lp_marco(titulo text, cuerpo text, baja uuid) returns text language sql immutable set search_path = '' as $$
  select '<!doctype html><html lang="es"><body style="margin:0;background:#fff8ec;padding:20px 12px;font:16px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#1c1440"><div style="max-width:520px;margin:auto;background:#fff;border:2px solid #1c1440;border-radius:16px;padding:22px"><p style="margin:0;color:#5b5b73;font-weight:600">Learn and Play</p><h1 style="margin:4px 0 12px;font-size:23px;line-height:1.25">' || titulo || '</h1>' || cuerpo
    || '<p style="margin:22px 0 0"><a href="https://manowil-creator.github.io/learn-and-play/" style="display:inline-block;background:#4fe26b;color:#1c1440;border:2px solid #1c1440;border-radius:12px;padding:10px 18px;font-weight:700;text-decoration:none">Abrir Learn and Play</a></p></div><p style="max-width:520px;margin:16px auto 0;font-size:13px;color:#5b5b73">Lo recibes porque lo activaste en la app, en Familia. Ahí puedes cambiar cuándo llega. <a href="https://manowil-creator.github.io/learn-and-play/baja.html#' || baja || '" style="color:#5b5b73">Dejar de recibirlo</a></p></body></html>';
$$;

-- Un jugador en el resumen de la semana: los siete días que acaban en hoy
create or replace function public.lp_semana_html(d jsonb, hoy date) returns text language plpgsql stable set search_path = '' as $$
declare i integer; f date; x jsonb; casillas text := ''; dias integer := 0; hechas integer := 0; mins integer := 0; b integer := 0; n integer := 0; r text;
begin
  for i in reverse 6..0 loop
    f := hoy - i; x := d -> 'd' -> f::text;
    if x is not null then dias := dias + 1; hechas := hechas + coalesce((x ->> 'l')::integer, 0); mins := mins + coalesce((x ->> 't')::integer, 0); b := b + coalesce((x ->> 'b')::integer, 0); n := n + coalesce((x ->> 'n')::integer, 0); end if;
    casillas := casillas || '<td style="width:34px;height:34px;text-align:center;border-radius:9px;font-weight:700;' || case when x is not null then 'background:#4fe26b">' else 'background:#ececf4;color:#5b5b73">' end || (array['L','M','X','J','V','S','D'])[extract(isodow from f)::integer] || '</td>';
  end loop;
  r := '<h2 style="margin:20px 0 8px;font-size:19px">' || public.lp_esc(public.lp_nombre(d)) || coalesce(' <span style="font-weight:400;color:#5b5b73">' || substring(d ->> 'c' from '^[1-6]$') || '.º</span>', '') || '</h2><table role="presentation" style="border-spacing:4px;margin-left:-4px"><tr>' || casillas || '</tr></table>';
  if dias = 0 then return r || '<p style="margin:8px 0">Esta semana no hay ninguna sesión guardada. Con un rato corto basta para volver a coger el ritmo.</p>'; end if;
  r := r || '<p style="margin:8px 0">Ha practicado <b>' || public.lp_n(dias, 'día', 'días') || '</b>' || case when hechas > 0 then ', con ' || public.lp_n(hechas, 'lección o misión', 'lecciones y misiones') else '' end || '.' || case when n >= 10 then ' En los ejercicios de su sesión acierta a la primera el ' || round(100.0 * b / n) || ' %.' else '' end || '</p>';
  return r || public.lp_temas('Ha aprendido', d -> 'a', (hoy - 6)::text) || public.lp_temas('Le cuesta', d -> 'x')
    || case when coalesce(d ->> 'i', '') <> '' then '<p style="margin:14px 0 4px"><b>En casa</b></p><p style="margin:0">' || public.lp_esc(d ->> 'i') || '</p>' else '' end;
end; $$;

-- Un día: lo que ha hecho en la sesión de hoy
create or replace function public.lp_dia_html(d jsonb, hoy date) returns text language plpgsql stable set search_path = '' as $$
declare x jsonb := coalesce(d -> 'd' -> hoy::text, '{}'); t integer := coalesce((x ->> 't')::integer, 0); n integer := coalesce((x ->> 'n')::integer, 0); b integer := coalesce((x ->> 'b')::integer, 0);
begin
  return '<p style="margin:0">Ha acabado su sesión de hoy' || case when t > 0 then ', de unos ' || public.lp_n(t, 'minuto', 'minutos') else '' end || '.' || case when n > 0 then ' En los ejercicios de Mates y de repaso ha acertado a la primera ' || b || ' de ' || n || '.' else '' end || '</p>'
    || public.lp_temas('Hoy ha aprendido', d -> 'a', hoy::text)
    || case when jsonb_typeof(d -> 'x') = 'array' and jsonb_array_length(d -> 'x') > 0 then public.lp_temas('Le cuesta', d -> 'x') || case when coalesce(d ->> 'i', '') <> '' then '<p style="margin:14px 0 4px"><b>Para ayudar en casa</b></p><p style="margin:0">' || public.lp_esc(d ->> 'i') || '</p>' else '' end else '' end;
end; $$;

-- ---------- El envío ----------
-- Prepara el correo de un tipo. Devuelve el asunto y el contenido, o nada si ya no toca
create or replace function public.lp_correo_texto(cuenta uuid, tipo text, quien text, hoy date) returns table (asunto text, html text) language plpgsql stable security definer set search_path = '' as $$
declare a public.lp_avisos; l jsonb[]; d jsonb; nombres text[]; cuerpo text; t text;
begin
  select * into a from public.lp_avisos v where v.user_id = cuenta;
  select array_agg(i.datos order by i.uid) into l from public.lp_informes i join public.lp_jugadores j on j.user_id = i.user_id and j.uid = i.uid and not j.borrado where i.user_id = cuenta and (quien = '' or i.uid = quien);
  if l is null then return; end if;
  select array_agg(public.lp_nombre(x)) into nombres from unnest(l) x;
  d := l[1];
  if tipo = 'sesion' then
    t := public.lp_nombre(d) || ' ha acabado su sesión de hoy'; cuerpo := public.lp_dia_html(d, hoy);
  elsif tipo = 'falta' then
    t := '¿Un ratito con ' || public.lp_nombre(d) || '?';
    cuerpo := '<p style="margin:0">Hace unos días que no vemos una sesión de ' || public.lp_esc(public.lp_nombre(d)) || '. No pasa nada: lo que ya sabe sigue guardado. Con 15 minutos retoma el ritmo.</p><p style="margin:12px 0 0;color:#5b5b73">Si ha practicado sin internet, abre la app con conexión y se pondrá al día. No enviaremos otro aviso hasta que vuelva a practicar.</p>';
  else
    t := 'La semana de ' || public.lp_y(nombres);
    select string_agg(public.lp_semana_html(x, hoy), '' order by k) into cuerpo from unnest(l) with ordinality u(x, k);
  end if;
  return query select t, public.lp_marco(public.lp_esc(t), cuerpo, a.baja);
end; $$;

-- Manda un correo y lo apunta. Si ese ya se había mandado, no hace nada
create or replace function public.lp_correo_manda(cuenta uuid, que text, quien text, clave date, hoy date) returns boolean language plpgsql security definer set search_path = '' as $$
declare a_quien text; m record; k text; de text; id bigint;
begin
  select u.email into a_quien from auth.users u where u.id = cuenta and u.email_confirmed_at is not null;
  select decrypted_secret into k from vault.decrypted_secrets where name = 'lp_brevo';
  select decrypted_secret into de from vault.decrypted_secrets where name = 'lp_remitente';
  if a_quien is null or coalesce(k, '') = '' or coalesce(de, '') = '' then return false; end if;
  if (select count(*) from public.lp_correos where creado > now() - interval '24 hours') >= 280 then return false; end if; -- el plan gratuito de Brevo da 300 al día
  select * into m from public.lp_correo_texto(cuenta, case when que like 'prueba%' then 'semanal' else que end, quien, hoy);
  if m.asunto is null then return false; end if;
  insert into public.lp_correos as c (user_id, tipo, uid, dia) values (cuenta, que, quien, clave)
    on conflict (user_id, tipo, uid, dia) do update set intentos = c.intentos + 1, estado = 'enviado', creado = now() where c.estado = 'reintentar';
  if not found then return false; end if;
  id := net.http_post(url := 'https://api.brevo.com/v3/smtp/email', headers := jsonb_build_object('api-key', k, 'content-type', 'application/json', 'accept', 'application/json'), timeout_milliseconds := 15000,
    body := jsonb_build_object('sender', jsonb_build_object('name', 'Learn and Play', 'email', de), 'to', jsonb_build_array(jsonb_build_object('email', a_quien)), 'subject', m.asunto, 'htmlContent', m.html));
  update public.lp_correos c set pedido = id where c.user_id = cuenta and c.tipo = que and c.uid = quien and c.dia = clave;
  return true;
end; $$;

-- Cada diez minutos: mira qué toca, con la hora de España
create or replace function public.lp_correos_envia(ahora timestamptz default now()) returns integer language plpgsql security definer set search_path = '' as $$
declare aqui timestamp := ahora at time zone 'Europe/Madrid'; hoy date := aqui::date; h integer := extract(hour from aqui); x record; n integer := 0;
begin
  if not public.lp_correo_listo() then return 0; end if;
  -- Cómo fueron los anteriores: si falló Brevo o la conexión, se vuelve a intentar dos veces más; si el dato está mal, no
  update public.lp_correos c set estado = case when r.status_code between 200 and 299 then 'bien' when c.intentos < 3 and (r.status_code is null or r.status_code = 429 or r.status_code >= 500) then 'reintentar' else 'fallo' end
    from net._http_response r where r.id = c.pedido and c.estado = 'enviado';
  for x in select c.* from public.lp_correos c join public.lp_avisos a using (user_id) where c.estado = 'reintentar' and c.creado > ahora - interval '12 hours' and (c.tipo like 'prueba%' or (c.tipo = 'sesion' and a.sesion) or (c.tipo = 'semanal' and a.semanal) or (c.tipo = 'falta' and a.falta)) loop
    if public.lp_correo_manda(x.user_id, x.tipo, x.uid, x.dia, case when x.tipo = 'falta' then hoy else x.dia end) then n := n + 1; end if;
  end loop;
  if h between 8 and 21 then
    for x in select i.user_id, i.uid from public.lp_informes i join public.lp_avisos a using (user_id) where a.sesion and i.datos -> 'd' -> hoy::text ->> 's' = '1' loop
      if public.lp_correo_manda(x.user_id, 'sesion', x.uid, hoy, hoy) then n := n + 1; end if;
    end loop;
  end if;
  -- El domingo por la tarde. Si nadie ha entrado en tres semanas, no se insiste
  if extract(isodow from hoy) = 7 and h between 18 and 21 then
    for x in select a.user_id from public.lp_avisos a where a.semanal and exists (select 1 from public.lp_informes i where i.user_id = a.user_id and i.datos ->> 'u' >= (hoy - 21)::text) loop
      if public.lp_correo_manda(x.user_id, 'semanal', '', hoy, hoy) then n := n + 1; end if;
    end loop;
  end if;
  -- Tres días sin practicar: un aviso por parón, a media tarde
  if h between 17 and 19 then
    for x in select i.user_id, i.uid, (i.datos ->> 'u')::date ultimo from public.lp_informes i join public.lp_avisos a using (user_id) where a.falta and i.datos ->> 'u' ~ '^\d{4}-\d{2}-\d{2}$' and i.datos ->> 'u' between (hoy - 10)::text and (hoy - 3)::text loop
      if public.lp_correo_manda(x.user_id, 'falta', x.uid, x.ultimo, hoy) then n := n + 1; end if;
    end loop;
  end if;
  delete from public.lp_correos where creado < ahora - interval '60 days';
  return n;
end; $$;

-- «Enviarme uno de prueba»: tres al día como mucho. Dice 'bien', 'tope' o 'nada' (aún no hay informe)
create or replace function public.lp_correo_prueba() returns text language plpgsql security definer set search_path = '' as $$
declare yo uuid := public.lp_mia(); hoy date := (now() at time zone 'Europe/Madrid')::date; k integer;
begin
  if not public.lp_correo_listo() then raise exception 'correo sin preparar'; end if;
  select count(*) into k from public.lp_correos where user_id = yo and tipo like 'prueba%' and dia = hoy;
  if k >= 3 then return 'tope'; end if;
  return case when public.lp_correo_manda(yo, 'prueba' || k + 1, '', hoy, hoy) then 'bien' else 'nada' end;
end; $$;

-- Guarda la clave de Brevo y el correo que envía, cifrados en Vault. Solo desde el SQL Editor
create or replace function public.lp_correo_config(clave text, remitente text) returns text language plpgsql security definer set search_path = '' as $$
declare x record; id uuid;
begin
  if clave !~ '^xkeysib-' then raise exception 'La clave tiene que empezar por xkeysib-'; end if;
  if remitente !~ '^\S+@\S+\.\S+$' then raise exception 'El remitente tiene que ser un correo'; end if;
  for x in select * from (values ('lp_brevo', clave), ('lp_remitente', remitente)) v(nombre, valor) loop
    select s.id into id from vault.secrets s where s.name = x.nombre;
    if id is null then perform vault.create_secret(x.valor, x.nombre); else perform vault.update_secret(id, x.valor); end if;
  end loop;
  return 'Listo. Ya se pueden activar los correos en Familia > Cuenta de familia.';
end; $$;

-- ---------- Permisos: de serie, nada; la app solo llama a cinco ----------
do $$ declare f regprocedure; begin
  for f in select p.oid::regprocedure from pg_catalog.pg_proc p join pg_catalog.pg_namespace n on n.oid = p.pronamespace where n.nspname = 'public' and p.proname in ('lp_mia', 'lp_correo_listo', 'lp_avisos_lee', 'lp_avisos_pon', 'lp_informe', 'lp_correo_baja', 'lp_esc', 'lp_nombre', 'lp_y', 'lp_n', 'lp_temas', 'lp_marco', 'lp_semana_html', 'lp_dia_html', 'lp_correo_texto', 'lp_correo_manda', 'lp_correos_envia', 'lp_correo_prueba', 'lp_correo_config') loop
    execute format('revoke all on function %s from public, anon, authenticated', f);
  end loop;
end; $$;
grant execute on function public.lp_avisos_lee(), public.lp_avisos_pon(boolean, boolean, boolean), public.lp_informe(jsonb), public.lp_correo_prueba() to authenticated;
grant execute on function public.lp_correo_baja(uuid) to anon, authenticated;

select cron.schedule('lp-correos', '*/10 * * * *', 'select public.lp_correos_envia()');
