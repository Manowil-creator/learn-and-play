// v4.32.0 «Informe por correo»: el resumen de cada jugador, cuándo sale del dispositivo y lo que hay en el servidor
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const mem = new Map();
globalThis.localStorage = new Proxy({ getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) }, { ownKeys: () => [...mem.keys()], getOwnPropertyDescriptor: (_, k) => mem.has(k) ? { enumerable: true, configurable: true } : undefined });
const P = await import('../js/progress.js'), S = await import('../js/subjects.js'), N = await import('../js/nube.js'), { informeDe } = await import('../js/informe.js');
const leer = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8'), hoy = P.localDay(), ayer = P.localDay(-1);
const uno = () => {
  const p = P.sanitize({ nombre: 'Secreto', alias: 'Lola', stars: 9, personaje: 'captain', dias: [P.localDay(-20), ayer, hoy], sesiones: { [hoy]: { n: 12, b: 10, s: 8, t: 880 } }, diario: { [hoy]: { mision: 1 } } });
  const L = S.learnState(p), t = S.TEMARIO.maths[4].temas[0]; L.hist[hoy] = 2; p.learn = L;
  return { p, t };
};

test('informe: los días, la sesión y el alias, nunca el nombre', () => {
  const r = informeDe(uno().p, '3');
  assert.deepEqual(r.d, { [hoy]: { l: 3, s: 1, t: 15, b: 10, n: 12 }, [ayer]: { l: 0 } }); assert.equal(r.u, hoy); assert.equal(r.n, 'Lola'); assert.equal(r.c, '3');
  assert.ok(!JSON.stringify(r).includes('Secreto')); assert.equal(informeDe(P.sanitize({ nombre: 'Secreto' })).n, '');
});
test('informe: lo aprendido lleva su día una sola vez, y cabe de sobra en lo que admite el servidor', () => {
  const p = P.sanitize({ dias: [ayer, hoy] }), L = S.learnState(p);
  for (const m of ['maths', 'lengua', 'natura', 'sociales', 'ingles']) S.TEMARIO[m][0].temas.slice(0, 8).forEach((t, i) => { L.dom[m][`1:${t[2]}`] = { r: [1, 1, 1], n: 1, a: i % 2 ? hoy : ayer, dia: hoy, v: 3 }; });
  p.learn = L; const r = informeDe(p, '1');
  assert.ok(r.a.length > 5 && r.a.length <= 12, String(r.a.length)); assert.equal(new Set(r.a.map(x => x.q + x.m)).size, r.a.length); assert.ok(r.a.every(x => x.d === hoy || x.d === ayer)); assert.ok(JSON.stringify(r).length < 5000);
});
test('solo sale el resumen si la cuenta quiere correos, y no se repite si no cambia', async () => {
  const pedidos = []; let quiere = false, filas = [];
  const tabla = () => { let op = '', d; const q = { select: () => q, eq: () => q, update(x) { op = 'u'; d = x; return q; }, insert(x) { op = 'i'; d = x; return q; }, then: (si, no) => Promise.resolve().then(() => { if (op === 'i') filas.push(structuredClone(d)); if (op === 'u') Object.assign(filas[0], structuredClone(d)); return { data: structuredClone(filas), error: null }; }).then(si, no) }; return q; };
  N.usaCliente({ from: tabla, auth: { signOut: async () => ({}) }, rpc: async (f, x) => { pedidos.push([f, x]); if (f === 'lp_informe') return { data: quiere, error: null }; if (f === 'lp_avisos_pon') quiere = x.semanal || x.sesion || x.falta; return { data: 'bien', error: null }; } });
  mem.set('fs_auth', JSON.stringify({ user: { id: 'u1', email: 'a@b.c' } })); P.guardarCurso('3'); P.save(uno().p);
  N.junta({ '': '' }); await N.sincroniza(); const n = () => pedidos.filter(x => x[0] === 'lp_informe').length;
  assert.equal(n(), 1); await N.sincroniza(); assert.equal(n(), 1); // ha dicho que no: hasta mañana no se vuelve a preguntar
  await N.ponCorreos({ semanal: true }); assert.equal(n(), 2); await N.sincroniza(); assert.equal(n(), 2);
  const p = P.load(); p.dias = [hoy]; P.save(p); await N.sincroniza(); assert.equal(n(), 3);
  assert.ok(!JSON.stringify(pedidos).includes('Secreto')); assert.equal(pedidos.at(-1)[1].jugadores[0].uid.length, 24);
  await N.cierra(); assert.equal(mem.has('lp-nube-correo'), false);
});
test('si el servidor aún no tiene los correos, el progreso se guarda igual', async () => {
  let filas = []; const tabla = () => { let d; const q = { select: () => q, eq: () => q, insert(x) { d = x; return q; }, update: () => q, then: (si, no) => Promise.resolve().then(() => { if (d) filas.push(d); return { data: filas, error: null }; }).then(si, no) }; return q; };
  N.usaCliente({ from: tabla, auth: { signOut: async () => ({}) }, rpc: async () => ({ error: { code: 'PGRST202', message: 'Could not find the function' } }) });
  mem.set('fs_auth', JSON.stringify({ user: { id: 'u1', email: 'a@b.c' } })); N.junta({ '': '' }); const r = await N.sincroniza();
  assert.equal(r.error, undefined); assert.equal(filas.length, 1); assert.equal(N.info().error, '');
});
test('servidor: nada accesible sin permiso, apagado de serie y con enlace de baja', () => {
  const s = leer('supabase/correo-familia.sql');
  for (const t of ['lp_avisos', 'lp_informes', 'lp_correos']) assert.match(s, new RegExp(`alter table public\\.${t} enable row level security`));
  const fs = [...s.matchAll(/create or replace function public\.(\w+)/g)].map(x => x[1]), lista = s.match(/p\.proname in \(([^)]+)\)/)[1];
  for (const f of fs) assert.ok(lista.includes(`'${f}'`), f); // todas pierden el permiso de serie
  const da = [...s.matchAll(/^grant execute.*$/gm)].join('\n'); assert.doesNotMatch(da, /manda|envia|config|texto/); assert.match(s, /semanal\s+boolean not null default false/);
  assert.doesNotMatch(s, /xkeysib-[a-z0-9]{6}/i); assert.match(leer('baja.html'), /lp_correo_baja/); assert.match(leer('privacidad.html'), /Brevo/);
});
