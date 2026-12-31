// v4.66.0: la mesa de cuentas. Las piezas se abren, se juntan y se mueven sin que cambie nunca lo que hay
import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
const M = await import('../js/mesa.js'), S = await import('../js/subjects.js');
const hay = (B, z = 0) => M.TIPOS.map(k => B.z[z][k].length).join(' ');

test('mesa: 32 − 15 como en el cuento: se abre una bolsa y se aparta', () => {
  const B = M.mesaNueva([32, 15]); assert.ok(M.pon(B, 32)); assert.equal(hay(B), '0 3 2');
  assert.ok(M.abre(B, 0, 'd', 0)); assert.equal(hay(B), '0 2 12'); assert.equal(M.consejo(B, []), 'sueltas'); assert.equal(M.valor(B), 32);
  M.mueve(B, 0, 'd', 0, 1); for (let i = 0; i < 5; i++) assert.ok(M.mueve(B, 0, 'u', 0, 1));
  assert.equal(hay(B), '0 1 7'); assert.equal(hay(B, 1), '0 1 5');
});
test('mesa: 78 + 45 se junta de diez en diez, y aparece el carro', () => {
  const B = M.mesaNueva([78, 45]); M.pon(B, 78); M.pon(B, 45); assert.equal(hay(B), '0 11 13'); assert.equal(M.consejo(B, [78, 45]), 'diez');
  assert.ok(M.junta(B, 0, 'u')); assert.equal(M.consejo(B, []), 'diezB'); assert.ok(M.junta(B, 0, 'd')); assert.equal(hay(B), '1 2 3'); assert.ok(!M.junta(B, 0, 'u'));
});
test('mesa: repartir 12 entre 3 tocando: una a cada plato, y quitar un plato devuelve lo suyo', () => {
  const B = M.mesaNueva([12, 3]); M.platos(B, true); M.platos(B, true); M.pon(B, 12); M.abre(B, 0, 'd', 0);
  for (let i = 0; i < 12; i++) M.mueve(B, 0, 'u', 0, M.platoQueToca(B)); assert.deepEqual([1, 2, 3].map(z => hay(B, z)), ['0 0 4', '0 0 4', '0 0 4']);
  assert.ok(M.platos(B, false)); assert.equal(hay(B), '0 0 4'); while (M.platos(B, false)); assert.equal(B.z.length, 2); while (M.platos(B, true)); assert.equal(B.z.length, M.PLATOS + 1);
});
test('mesa: nada se pierde ni se inventa, y deshacer vuelve atrás paso a paso', () => {
  for (let v = 0; v < 300; v++) {
    const B = M.mesaNueva([]), z = () => Math.floor(Math.random() * 3), k = () => M.TIPOS[Math.floor(Math.random() * 3)], fotos = []; M.pon(B, 100 + v); M.platos(B, true);
    for (let i = 0; i < 40; i++) { const f = JSON.stringify(B.z); if ([() => M.abre(B, z(), k(), 0), () => M.junta(B, z(), k()), () => M.mueve(B, z(), k(), 0, z())][i % 3]()) fotos.push(f); else assert.equal(JSON.stringify(B.z), f); assert.equal(M.valor(B), 100 + v); B.z.forEach(Z => M.TIPOS.forEach(q => assert.ok(Z[q].length <= M.TOPE[q]))); }
    while (fotos.length) { assert.ok(M.deshaz(B)); assert.equal(JSON.stringify(B.z), fotos.pop()); }
  }
});
test('mesa: los números salen de la pregunta; con decimales, fracciones, horas o miles, solo la hoja', () => {
  const n = (prompt, lee) => M.numerosDe({ prompt, lee });
  assert.deepEqual(n('37 + 45 = ?'), [37, 45]); assert.deepEqual(n('Ana tiene 8 cromos y gana 8. ¿Cuántos tiene?'), [8, 8]); assert.deepEqual(n('¿Quién va el 3.º de 12?'), [12]); assert.deepEqual(n('2, 4, 6, 8, 10… ¿Qué número sigue?'), []); assert.deepEqual(n('¿Cuánto falta?', 'Hay 20.'), [20]);
  for (const t of ['2,5 + 1,3 = ?', '1/2 de 8', '¿Qué hora es? 3:30', '1\u00a0250 + 30 = ?', 'El 20 % de 50', '4500 + 2']) assert.equal(n(t), null, t);
  S.TEMARIO.maths.forEach((x, i) => x.temas.forEach(t => { for (let j = 0; j < 15; j++) { const l = n(S.preguntaDeGuia('maths', i + 1, t[2], []).prompt); if (l) assert.ok(l.length <= 4 && l.every(v => v > 0 && v < 1000)); } }));
});
test('mesa: la goma quita los trazos que toca, también entre dos puntos, y la hoja se encoge al girar', () => {
  const T = [{ c: 0, p: [[0, 0], [100, 0]] }, { c: 1, p: [[50, 80]] }]; assert.equal(M.borraTrazos(T, [50, 5]).length, 1); assert.equal(M.borraTrazos(T, [50, 40]).length, 2); assert.equal(M.borraTrazos(T, [52, 82])[0].c, 0);
  assert.equal(M.escalaDe(T, 300, 300), 1); assert.ok(M.escalaDe(T, 53, 300) <= .5);
});
