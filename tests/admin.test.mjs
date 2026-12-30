// v4.55.0 «Panel de administración»: el permiso está en la base de datos, y lo que escribe una familia no puede hacer nada en la pantalla del administrador
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const mem = new Map();
globalThis.localStorage = { getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
const A = await import('../js/admin.js'), { fusion } = await import('../js/fusion.js'), { localDay } = await import('../js/progress.js');
const leer = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8'), sql = leer('supabase/admin-familias.sql');

test('servidor: cada función que puede llamar la app comprueba primero al administrador', () => {
  const da = sql.match(/^grant execute.*$/gm); assert.equal(da.length, 1); assert.match(da[0], / to authenticated;$/); assert.doesNotMatch(da[0], /anon|_alta|_baja|_jugadores|_buzon|_apunta/);
  const suyas = [...da[0].matchAll(/public\.(lp_admin_\w+)/g)].map(x => x[1]); assert.equal(suyas.length, 8);
  for (const f of suyas.filter(x => x !== 'lp_admin_soy')) { const c = sql.split(`create or replace function public.${f}(`)[1].split('end; $$;')[0]; assert.match(c, /declare yo uuid := public\.lp_admin_yo\(\)/, f); }
  for (const c of sql.split('create or replace function ').slice(1)) assert.match(c.split('$$')[0], /set search_path = ''/, c.slice(0, 40));
  for (const t of ['lp_admins', 'lp_admin_notas', 'lp_admin_registro']) assert.match(sql, new RegExp(`alter table public\\.${t} enable row level security`));
  assert.match(sql, /p\.proname like 'lp\\_admin\\_%'/); assert.match(sql, /revoke all on function %s from public, anon, authenticated/);
});
test('en lo público no hay ningún correo ni clave de administrador', () => {
  for (const f of ['supabase/admin-familias.sql', 'js/admin.js', 'admin.html', 'js/cuenta.js', 'privacidad.html']) { const s = leer(f); const ok = ['tu@gmail.com', 'gmail.com']; if (f === 'privacidad.html') ok.push('manuel@avilesbautista.es'); assert.deepEqual((s.match(/[\w.+-]+@[\w-]+\.\w+/g) || []).filter(x => !ok.includes(x)), [], f); assert.doesNotMatch(s, /service_role|sb_secret/); }
});
test('la página no ejecuta nada de dentro del HTML', () => {
  const h = leer('admin.html'); assert.match(h, /script-src 'self';/); assert.doesNotMatch(h, /<script(?![^>]*src=)/); assert.match(h, /noindex/);
});
test('lo que manda una familia se escapa siempre', () => {
  const malo = '"><img src=x onerror=alert(1)>', limpio = h => assert.doesNotMatch(h, /<img|<script/i);
  limpio(A.jugadorHtml({ uid: malo, nombre: malo, alias: malo, curso: malo, guardado: malo, bytes: malo, v: 1, p: { stars: malo, alias: malo, online: malo, limiteFs: malo, dias: [malo, 3, null], diario: { [localDay()]: { mision: malo, fs: malo } }, sesiones: { [malo]: malo }, learn: { hist: { [localDay()]: malo }, dom: { maths: { [malo]: { n: malo, a: localDay() } } }, rep: { maths: [malo, { tema: malo, prompt: malo }] }, miss: { maths: [malo] } } } }, 0));
  limpio(A.filaHtml({ id: malo, correo: malo, jugadores: malo, creada: malo, ultimo: malo, avisos: [malo, 'constructor', 'parada'] })); limpio(A.columnasHtml([{ d: malo, n: malo }]));
  for (const p of [null, 3, [], 'x', { learn: 4, dias: 5, diario: 6 }]) assert.match(A.jugadorHtml({ nombre: 'Lola', curso: '3', p }, 0), /Lola/);
});
test('un jugador: su semana y sus ajustes', () => {
  const h = A.jugadorHtml({ uid: 'a', nombre: 'Lola', alias: 'Lol', curso: '3', p: { stars: 5, alias: 'Lol', online: 'sala', limiteFs: 30, dias: [localDay()], diario: { [localDay()]: { mision: 1, fs: 12 } } } }, 2);
  assert.match(h, /1 lección o misión y 12 minutos/); assert.match(h, /selected value="30"/); assert.match(h, /Solo con código/); assert.match(h, /selected value="3"/);
});
test('solo viaja lo que se ha tocado, y permitir las partidas en línea no se puede', () => {
  const c = (k, antes, value, type = 'text', checked = false) => ({ dataset: { k, antes }, value, type, checked });
  assert.deepEqual(A.cambiosDe([c('nombre', 'Lola', ' Lola '), c('curso', '3', '4'), c('limiteFs', '30', '0'), c('alias', 'x', ''), c('online', 'on', 'on', 'checkbox', true)]), { curso: '4', limiteFs: 0, online: 'no' });
  assert.deepEqual(A.cambiosDe([c('online', 'on', 'on', 'checkbox')]), {});
});
test('el ajuste llega al dispositivo aunque el niño haya seguido practicando', () => {
  const base = { curso: '3', p: { nombre: 'Lola', alias: 'Lol', stars: 10, limiteFs: 30, online: 'sala' } }, aqui = { curso: '3', p: { ...base.p, stars: 14 } }, { limiteFs, ...resto } = base.p;
  assert.deepEqual(fusion(base, aqui, { curso: '4', p: { ...resto, nombre: 'Lola B', online: 'no' } }), { curso: '4', p: { nombre: 'Lola B', alias: 'Lol', stars: 14, online: 'no' } });
});
test('la familia sabe lo que puede ver quien administra', () => { const p = leer('privacidad.html'); assert.match(p, /Quién administra la app y qué puede ver/); assert.doesNotMatch(p, /acceso solo para esa cuenta/); });
test('la pantalla va en la dirección, y solo se acepta un identificador de verdad', () => {
  const id = '00000000-0000-0000-0000-00000000000a';
  assert.deepEqual(A.rutaDe('#familia=' + id), { que: 'familia', id }); assert.equal(A.rutaDe('#familias').que, 'familias');
  for (const h of ['', '#', '#resumen', '#familia=', '#familia=<img>', '#familia=' + id + 'x']) assert.equal(A.rutaDe(h).que, 'resumen', h);
});
test('la gráfica se puede leer sin verla, también vacía', () => {
  const h = A.columnasHtml([{ d: '2026-12-01', n: 3 }, { d: '2026-12-02', n: 1 }]); assert.match(h, /role="img" aria-label="Últimos 2 días\. El día con más, 1 dic[^"]*: 3 jugadores/); assert.match(h, /<table>/);
  assert.match(A.columnasHtml([]), /Sin datos/); assert.match(A.columnasHtml([{ d: '2026-12-01', n: 0 }]), /0 jugadores/);
});
test('en administración nada se lee por debajo de 16 px y hay dónde anunciar lo que pasa', () => {
  const c = leer('css/admin.css'); for (const [, x] of c.matchAll(/font(?:-size)?:[^;}]*?(\d*\.?\d+)rem/g)) assert.ok(+x >= 1, x);
  assert.match(leer('admin.html'), /<\/main>\s*<p id="ad-di" role="status">/);
});
