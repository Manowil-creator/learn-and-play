// v4.17.0: cuentas en columna, cifra a cifra, y en qué paso está el fallo
import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
const C = await import('../js/columna.js'), S = await import('../js/subjects.js');
const cuenta = (t, extra = {}) => C.cuentaDe({ prompt: `${t} = ?`, guia: 'sumar100', ...extra });
const con = (t, v) => { const c = cuenta(t), s = C.estadoNuevo(c); v.forEach((x, i) => { s.v[i] = x; }); return [c, s]; };
const dice = (t, v, re, falta = false) => { const [c, s] = con(t, v), d = C.diagnostico(c, s); assert.match(d.t, re, t); assert.equal(!!d.falta, falta, t); return d.k; };

test('columna: todas las cuentas de sus temas se resuelven rellenando las celdas en orden, y dan lo mismo que la respuesta', () => {
  const vistos = new Set();
  S.TEMARIO.maths.forEach((n, i) => n.temas.forEach(t => { for (let j = 0; j < 80; j++) {
    const q = S.preguntaDeGuia('maths', i + 1, t[2], []), c = C.cuentaDe(q); if (!c) continue;
    vistos.add(c.op + (c.dec ? ',' : '') + (c.p ? '2' : '')); const s = C.estadoNuevo(c); c.celdas.forEach(x => C.escribe(c, s, x.x));
    assert.ok(C.lista(c, s) && C.acertada(c, s) && !C.diagnostico(c, s), q.prompt);
    const r = c.celdas.filter(x => x.res).map(x => x.x); if (c.op !== '÷') r.reverse();
    assert.equal(+r.join('') / 10 ** c.dec, +q.correct.replace(/\u00a0/g, '').replace(',', '.'), q.prompt);
    const fin = C.resuelta(c); assert.ok(C.acertada(c, fin), q.prompt);
    assert.ok(!/undefined|NaN/.test(C.columnaHtml(c, s) + C.columnaHtml(c, fin, { cerrada: true })), q.prompt); assert.ok(c.ancho <= 6);
    for (let z = 0; z < 5; z++) { const e = C.estadoNuevo(c); c.celdas.forEach((x, k) => { e.v[k] = Math.random() < .3 ? Math.floor(Math.random() * 10) : x.x; }); const d = C.diagnostico(c, e); if (d) assert.ok(d.t.length > 10 && !/undefined|NaN|null/.test(d.t), q.prompt); }
  } }));
  assert.deepEqual([...vistos].sort(), ['+', '+,', '×', '×2', '÷', '−', '−,'].sort());
});
test('columna: lo mental, las tablas, el reto y lo que no es una cuenta se quedan como estaban', () => {
  assert.equal(cuenta('30 + 40', { guia: 'mental' }), null); assert.equal(cuenta('7 × 8', { guia: 'tablas' }), null); assert.equal(cuenta('37 + 45', { extra: true }), null);
  assert.equal(cuenta('97 × 20'), null); assert.equal(C.cuentaDe({ prompt: '¿Cuántas quedan?', guia: 'restar100' }), null); assert.equal(C.cuentaDe(null), null);
});
test('columna: dice en qué paso ha fallado', () => {
  assert.equal(dice('37 + 45', [2, 7], /olvidado de la llevada/), 1); assert.equal(dice('78 + 45', [3, 2], /Te falta escribir la que te llevabas/), 2); dice('32 + 15', [7, 5], /no te llevabas nada/);
  assert.equal(dice('32 − 15', [3, 2], /restado al revés.*abre una decena/), 0); assert.equal(dice('32 − 15', [7, 2], /olvidado de quitarla/), 1);
  dice('67 × 4', [8, 4, 2], /olvidado de la llevada/); dice('97 × 16', [2, 8, 5, 7, 9, 0, 2, 5, 5, 1], /empieza con un 0/); dice('97 × 16', [null, null, null, null, null, null, 2, 5, 4, 1], /las dos filas/);
  dice('96 ÷ 4', [3, null, 4], /se pasa de 9/); dice('96 ÷ 4', [2, 1, 3], /Prueba con más/); dice('96 ÷ 4', [2, 3, 4], /./);
});
test('columna: pararse antes de acabar no es un fallo, y tras la pista se conserva lo que estaba bien', () => {
  dice('345 + 584', [9, 2], /Te faltan las centenas/, true); dice('304 − 156', [8, 4], /Te faltan las centenas/, true); assert.ok(C.acertada(...con('104 − 98', [6])));
  const [c, s] = con('345 + 584', [9, 1, 9]), d = C.diagnostico(c, s); C.corrige(c, s, d.k); assert.deepEqual(s.v, [9, null, null, null]); assert.equal(s.i, 1);
});
test('columna: abrir una decena, también pasando por un cero, y deshacerlo', () => {
  const c = cuenta('304 − 156'), s = C.estadoNuevo(c); C.abre(c, s); assert.deepEqual(C.arriba(c, s.ab), [14, 9, 2]); C.abre(c, s); assert.deepEqual(C.arriba(c, s.ab), [4, 0, 3]);
  assert.equal(C.puedeAbrir(c, [], 2), false); assert.deepEqual(C.resuelta(cuenta('32 − 15')).ab, [0]);
});
test('columna: las llevadas se apuntan arriba y se borran al cambiar de fila', () => {
  const c = cuenta('97 × 16'), s = C.estadoNuevo(c); C.lleva(c, s, 1); C.escribe(c, s, 4); assert.deepEqual(s.ll, { 1: 4 }); assert.equal(s.v[0], null);
  [2, 8, 5].forEach(x => C.escribe(c, s, x)); assert.deepEqual(s.ll, {}); const a = cuenta('37 + 45'), z = C.estadoNuevo(a); C.lleva(a, z, 1); assert.deepEqual(z.ll, { 1: 1 }); C.lleva(a, z, 1); assert.deepEqual(z.ll, {});
});
