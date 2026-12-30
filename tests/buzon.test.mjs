// v4.53.0 «Buzón de la familia»: el informe de cada semana y los mensajes de la cuenta
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const mem = new Map();
globalThis.localStorage = new Proxy({ getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) }, { ownKeys: () => [...mem.keys()], getOwnPropertyDescriptor: (_, k) => mem.has(k) ? { enumerable: true, configurable: true } : undefined });
const P = await import('../js/progress.js'), S = await import('../js/subjects.js'), N = await import('../js/nube.js'), B = await import('../js/buzon.js'), { fusion } = await import('../js/fusion.js'), F = await import('../js/familia-panel.js');
const leer = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const este = B.lunesDe(), dia = n => { const [a, m, d] = este.split('-').map(Number); return P.localDay(n, new Date(a, m - 1, d)); }, pasado = dia(-7);
const uno = (x = {}) => {
  const p = P.sanitize({ nombre: 'Lola', listo: true, stars: 9, dias: [dia(-20), pasado, dia(-5), este], desde: dia(-20), sesiones: { [pasado]: { n: 12, b: 9, s: 8, t: 880 }, [este]: { n: 5, b: 5, s: 1, t: 60 } }, diario: { [pasado]: { mision: 1, fs: 20 }, [dia(-8)]: { fs: 99 }, [este]: { fs: 7 } }, ...x });
  const L = S.learnState(p); L.hist[pasado] = 2; L.hist[este] = 1;
  const t = S.TEMARIO.maths[0].temas; L.dom.maths[`1:${t[0][2]}`] = { r: [1, 1, 1], n: 1, a: dia(-5), dia: este, v: 3 }; L.dom.maths[`1:${t[1][2]}`] = { r: [1, 1, 1], n: 1, a: este, dia: este, v: 3 };
  p.learn = L; return p;
};
test('el informe cuenta solo de lunes a domingo, y no cambia si se repite', () => {
  const p = uno(); assert.ok(B.apunta(p)); const r = B.informes(p)[pasado];
  assert.deepEqual({ ...r, a: r.a.length }, { d: '1010000', l: 3, f: 20, t: 15, b: 9, n: 12, a: 1, x: [] }); assert.equal(B.informes(p)[este].f, 7); assert.equal(B.apunta(p), false);
});
test('lo que se olvida del diario no estropea un informe ya guardado', () => {
  const p = uno(); B.apunta(p); p.diario = {}; p.dias = [este]; p.learn.hist = {}; B.apunta(p); assert.equal(B.informes(p)[pasado].l, 3);
});
test('la semana en curso no se enseña; al acabar aparece como nueva y se marca leída', () => {
  mem.clear(); P.save(uno()); B.apuntaTodos(); const c = B.cartas(); assert.deepEqual(c.map(x => [x.lunes, x.nueva]), [[pasado, true]]); assert.equal(B.sinLeer(), 1);
  B.leida(pasado); assert.equal(B.sinLeer(), 0); B.apuntaTodos(); assert.equal(B.sinLeer(), 0); assert.equal(B.punto(), '');
});
test('quien no practicó sale en la carta, y quien aún no estaba no', () => {
  mem.clear(); P.save(uno()); P.saveDe('perfil-2', P.sanitize({ nombre: 'Leo', listo: true, dias: [este] })); P.saveDe('perfil-3', P.sanitize({ nombre: 'Eva', listo: true, buzon: { s: { [dia(-14)]: { d: '1000000', l: 1 } } } }));
  B.apuntaTodos(); assert.deepEqual(B.cartas()[0].l.map(x => [x.nombre, !!x.r]), [['Lola', true], ['Eva', false]]); assert.match(B.buzonHtml(false), /No practicó esta semana/);
});
test('dos dispositivos: queda el informe que sabe más, y leído en uno es leído en los dos', () => {
  const a = uno(), b = uno({ dias: [pasado] }); B.apunta(a); B.apunta(b); b.buzon.v[pasado] = 1;
  for (const o of [fusion(undefined, { p: a }, { p: b }), fusion(undefined, { p: b }, { p: a }), fusion({ p: uno() }, { p: a }, { p: b })]) { const r = B.informes(o.p)[pasado]; assert.equal(r.d, '1010000'); assert.equal(r.visto, 1); }
});
test('una copia con datos raros no rompe ni cuela HTML', () => {
  for (const buzon of [1, [], { s: 3 }, { s: { [pasado]: null, x: {}, [dia(-14)]: { d: '1111111', l: 'x', a: ['<img>', 'maths:<b>', '__proto__:x', 3], x: {} } }, v: [] }]) { mem.clear(); P.save(uno({ buzon })); B.apuntaTodos(); assert.ok(!/<img>|<b>:|undefined|NaN/.test(B.buzonHtml(true))); }
});
test('se guardan seis meses', () => {
  const s = {}; for (let i = 1; i < 60; i++) s[dia(-7 * i)] = { d: '1000000', l: 1 }; const p = uno({ buzon: { s, v: {} } }); B.apunta(p); assert.equal(Object.keys(p.buzon.s).length, 26); assert.ok(JSON.stringify(p.buzon).length < 12000);
});
test('Familia: la pestaña lleva el aviso y se pinta también sin jugadores', () => {
  mem.clear(); const h = () => { const jugadores = P.perfiles(); return F.familiaHtml({ p: P.load(), nombre: 'Lola', themes: [], jugadores, yo: jugadores[0] }); };
  F.alEntrar('buzon'); assert.match(h(), /Aún no hay nada/); P.save(uno()); B.apuntaTodos(); assert.match(h(), /class="punto"/); assert.match(h(), /Semana del/); assert.ok(!/undefined|NaN|\[object/.test(h()));
});
test('mensajes: llegan al sincronizar, se marcan, se borran, salen como texto y no se ven sin la cuenta', async () => {
  mem.clear(); let filas = [], falta = false, m = [{ id: 'a1', titulo: 'Hola <b>', texto: '<script>x</script>\nadiós', creado: new Date().toISOString(), leido: null }]; const hechos = [];
  const tabla = t => { let op = 's', d; const q = { select: () => q, eq: () => q, order: () => q, limit: () => q, insert(x) { op = 'i'; d = x; return q; }, update(x) { op = 'u'; d = x; return q; }, delete() { op = 'd'; return q; }, then: (si, no) => Promise.resolve().then(() => {
    if (t === 'lp_buzon') { if (falta) return { data: null, error: { code: 'PGRST205', message: 'no' } }; if (op !== 's') hechos.push([op, d]); if (op === 'd') m = []; return { data: structuredClone(m), error: null }; }
    if (op === 'i') filas.push(structuredClone(d)); if (op === 'u') Object.assign(filas[0], structuredClone(d)); return { data: structuredClone(filas), error: null }; }).then(si, no) }; return q; };
  N.usaCliente({ from: tabla, auth: { signOut: async () => ({}) } }); mem.set('fs_auth', JSON.stringify({ user: { id: 'u1', email: 'a@b.c' } })); P.save(P.sanitize({ nombre: 'Lola', listo: true })); N.junta({ '': '' });
  falta = true; let r = await N.sincroniza(); assert.equal(r.error, undefined); assert.equal(r.buzon, false); falta = false;
  r = await N.sincroniza(); assert.equal(r.buzon, true); assert.equal((await N.sincroniza()).buzon, false); assert.equal(B.sinLeer(), 1);
  const h = B.buzonHtml(true); assert.ok(h.includes('&#60;script&#62;') && !h.includes('<script>') && !h.includes('Hola <b>'));
  await N.mensajeLeido('a1'); assert.equal(B.sinLeer(), 0); assert.deepEqual(Object.keys(hechos[0][1]), ['leido']); await N.borraMensaje('a1'); assert.deepEqual(N.mensajes(), []);
  m = [{ id: 'a2', titulo: 'x', texto: 'y', creado: new Date().toISOString() }]; await N.traeMensajes(); assert.equal(N.mensajes().length, 1); mem.set('fs_auth', JSON.stringify({ user: { id: 'u2', email: 'c@b.c' } })); assert.equal(N.mensajes().length, 0); await N.cierra(); assert.equal(mem.has('lp-nube-buzon'), false);
});
test('ya no queda nada del correo, y la app no puede escribir mensajes', () => {
  const s = leer('supabase/buzon-familia.sql'), da = [...s.matchAll(/^grant.*$/gm)].join('\n'); assert.match(s, /enable row level security/); assert.doesNotMatch(da, /insert|anon|escribe/); assert.match(s, /revoke all on function public\.lp_buzon_escribe/);
  for (const f of ['js/nube.js', 'js/cuenta.js', 'privacidad.html', 'sw.js']) assert.doesNotMatch(leer(f), /Brevo|lp_avisos|lp_informe|informe\.js/, f);
});
