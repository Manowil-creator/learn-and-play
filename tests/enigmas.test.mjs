import test from 'node:test';
import assert from 'node:assert/strict';
const mem = new Map();
globalThis.localStorage = { getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
const E = await import('../js/enigmas.js'), J = await import('../js/enigmas-juego.js'), P = await import('../js/progress.js'), { medallas } = await import('../js/logros.js');
const de = id => E.SALAS.find(s => s.id === id).niveles;

// Un enigma tiene una sola solución (los de deducir) o al menos un camino (los de probar)
function comprueba(v) {
  const p = E.hazNivel(v), n = JSON.stringify(v.x);
  if (v.sala === 'quien') { assert.deepEqual(p.l.filter(m => E.encaja(p, m)).map(m => m.i), [p.malo], n); assert.equal(p.pistas.length, v.x.k); }
  if (v.sala === 'sillas') { const s = E.permuta(p.sol.map((_, i) => i)).filter(c => p.pistas.every(x => x.v(c))); assert.deepEqual(s, [p.sol], n); }
  if (v.sala === 'cuadro') { assert.deepEqual(E.soluciones(p.n, p.g), [p.sol], n); p.sol.forEach((x, i) => p.sol.forEach((y, j) => assert.ok(!E.chocan(p.n, i, j) || x !== y))); }
  if (v.sala === 'luces') { const s = E.solLuces(p.n, p.l); assert.equal(s.length, v.x.k); assert.ok(s.reduce((l, i) => E.toca(p.n, l, i), p.l).every(Boolean)); }
  if (v.sala === 'rio') { let e = E.inicioRio(p); for (const g of E.solRio(p, e)) { assert.ok(E.cabe(p, g) && g.every(i => e.o[i] === e.b)); e = E.cruza(e, g); assert.equal(E.riesgo(p, e), ''); } assert.ok(E.finRio(e)); }
  if (v.sala === 'jarras') { const s = E.solJarras(p, p.ini); assert.ok(s?.length > 1, n); assert.ok(E.finJarras(p, s.reduce((e, j) => E.vierte(p, e, j), p.ini))); }
}
test('hay seis salas de ocho enigmas, con ids distintos, y todos se resuelven', () => { assert.deepEqual(E.SALAS.map(s => s.niveles.length), Array(6).fill(8)); assert.equal(new Set(E.NIVELES.map(v => v.id)).size, 48); E.NIVELES.forEach(comprueba); });
test('un nivel sale siempre igual', () => { for (const v of E.NIVELES) assert.equal(JSON.stringify(E.hazNivel(v)), JSON.stringify(E.hazNivel(v))); });
test('el río y las jarras van a más', () => {
  assert.deepEqual(de('rio').map(v => { const p = E.hazNivel(v); return E.solRio(p, E.inicioRio(p)).length; }), [3, 5, 3, 7, 5, 9, 5, 11]);
  assert.deepEqual(de('jarras').map(v => E.solJarras(v.x, v.x.ini).length), [2, 4, 4, 4, 6, 6, 6, 8]);
});
test('las luces y las jarras se pueden resolver desde donde se quede el niño', () => {
  for (const v of de('luces')) { const p = E.hazNivel(v), r = E.azar(5); let l = p.l; for (let i = 0; i < 30; i++) { l = E.toca(p.n, l, Math.floor(r() * p.n ** 2)); assert.ok(E.solLuces(p.n, l)); } }
  for (const v of de('jarras')) { const r = E.azar(9), n = v.x.c.length; let e = v.x.ini; for (let i = 0; i < 30; i++) { const a = Math.floor(r() * n), b = (a + 1) % n; e = E.vierte(v.x, e, v.x.grifo && r() < .5 ? [r() < .5 ? 'llena' : 'vacia', a] : ['echa', a, b]); assert.ok(E.solJarras(v.x, e)); } }
});
test('el enigma del día se resuelve un año entero en todos los cursos', () => {
  const salas = new Set(); for (let d = 0; d < 366; d += 1) { const f = new Date(Date.UTC(2027, 0, 1 + d)).toISOString().slice(0, 10), v = E.delDia(f, 1 + d % 6); salas.add(v.sala); comprueba(v); } assert.equal(salas.size, 5);
});
test('estrellas: una por resolver, otra sin pistas, cinco por la sala y nunca dos veces', () => {
  mem.clear(); const [a, ...resto] = de('quien');
  assert.deepEqual(J.apunta(a, true), { estrellas: 1, sala: false, pista: false, min: 1 }); assert.equal(J.apunta(a, true).estrellas, 0); assert.equal(J.apunta(a, false).estrellas, 1); assert.equal(J.apunta(a, true).estrellas, 0);
  const l = resto.map(v => J.apunta(v, false)); assert.deepEqual(l.at(-1), { estrellas: 7, sala: true, pista: false, min: 1 }); assert.equal(J.apunta(a, false).sala, false);
  const hoy = E.delDia(P.localDay(), 3); assert.equal(J.apunta(hoy, true).estrellas, 2); assert.equal(J.apunta(hoy, false).estrellas, 0);
  const p = P.load(); assert.equal(p.stars, 23); assert.equal(P.diario(p)[P.localDay()].enigmas, 9); assert.equal(P.planHoy(p).leccion, false);
  assert.equal(medallas(p).find(m => m.id === 'enigmas').valor, 8); assert.equal(medallas(p).find(m => m.id === 'partidas').valor, 0);
});
test('datos importados raros no rompen nada, y se propone siempre un enigma abierto', () => {
  for (const x of [null, 3, [], { n: 4 }, { n: { q1: 'x', zz: 2, q2: 9 }, dia: 7 }]) assert.deepEqual(J.datos({ enigmas: x }), { n: {}, dia: '' });
  for (const c of '123456') { const d = { n: {}, dia: '' }; for (let i = 0; i < 48; i++) { const v = J.siguiente(d, c), s = E.SALAS.find(x => x.id === v.sala); assert.ok(!d.n[v.id] && J.abierto(d, s, s.niveles.indexOf(v), c)); d.n[v.id] = 1; } assert.equal(J.siguiente(d, c), null); }
});
test('los dibujos salen enteros', () => { for (const color of Object.keys(E.COLORES)) for (const ojos of [1, 2, 3]) assert.ok(!/undefined|NaN/.test(J.monstruo({ color, ojos, cuernos: true, gorro: true }))); assert.ok(!/undefined|NaN/.test(J.mansionSVG([0, .5, 1, 0, 0, 1]))); });
