import test from 'node:test';
import assert from 'node:assert/strict';
import { FRUTAS, LLUVIA, REGALO, PUNTOS_ESTRELLA, oleada, especial, premioCombo, record, apuntaRecord, final } from '../js/frutas.js';
import { meta } from '../js/campeonatos.js';
import { fusion } from '../js/fusion.js';
import { sanitize } from '../js/progress.js';

const semilla = s => () => (s = (s * 16807) % 2147483647) / 2147483647;

test('oleadas: caben en la pantalla, salen en orden y siempre traen fruta', () => {
  for (let n = 1; n <= 40; n++) for (let s = 1; s <= 25; s++) {
    const o = oleada(n, semilla(s * 97 + n));
    assert.ok(o.salidas.filter(x => FRUTAS.includes(x.e)).length >= 3);
    o.salidas.forEach((x, i) => {
      assert.ok(FRUTAS.includes(x.e) || REGALO.has(x.e) || x.e === 'bomba', x.e);
      assert.ok(x.c >= .1 && x.c <= .9 && x.t >= 0 && x.alto >= 1 && x.alto <= 1.32);
      if (i) assert.ok(x.t >= o.salidas[i - 1].t);
    });
  }
});
test('la primera oleada no tiene bombas y enseña a cortar varias; la lluvia nunca lleva bombas', () => {
  for (let s = 1; s < 50; s++) {
    assert.deepEqual(oleada(1, semilla(s)).salidas.filter(x => !FRUTAS.includes(x.e)), []);
    const l = oleada(LLUVIA * (1 + s % 5), semilla(s)); assert.ok(l.lluvia && l.salidas.every(x => FRUTAS.includes(x.e)));
  }
  assert.equal(Math.max(...oleada(1).salidas.map(x => x.k)), 1); // hay una fila de tres
});
test('cada fruta especial se presenta sola y después salen todas', () => {
  assert.deepEqual([2, 3, 5, 6].map(n => especial(n)), ['hielo', 'gigante', 'racimo', 'dorada']);
  const r = semilla(5); assert.equal(new Set(Array.from({ length: 200 }, () => especial(9, r))).size, 4);
});
test('cada vez es más difícil: más fruta y más bombas', () => {
  const media = (n, f) => { let t = 0; for (let s = 1; s <= 200; s++) t += oleada(n, semilla(s * 31)).salidas.filter(f).length; return t / 200; };
  const fruta = x => FRUTAS.includes(x.e), bomba = x => x.e === 'bomba';
  assert.ok(media(9, fruta) > media(2, fruta) * 1.5); assert.ok(media(9, bomba) > media(2, bomba) * 1.5);
});
test('combo: una fruta no da nada; varias, más cuantas más', () => { assert.deepEqual([0, 1, 2, 3, 5].map(premioCombo), [0, 0, 1, 2, 4]); });
test('récord: se guarda el mejor, aguanta datos rotos y se une entre dos dispositivos', () => {
  const p = {}; assert.equal(apuntaRecord(p, 40, 3), false); assert.equal(apuntaRecord(p, 40, 2), false); assert.equal(apuntaRecord(p, 41, 2), true);
  assert.deepEqual(record(p), { max: 41, ola: 3 });
  for (const f of [null, 'x', { max: -1, ola: NaN }, { max: '9' }]) assert.deepEqual(record({ fruta: f }), { max: 0, ola: 0 });
  assert.deepEqual(record(sanitize({ fruta: { max: 12, ola: 2 } })), { max: 12, ola: 2 });
  assert.deepEqual(fusion({ p: { fruta: { max: 10, ola: 2 } } }, { p: { fruta: { max: 30, ola: 2 } } }, { p: { fruta: { max: 20, ola: 4 } } }).p.fruta, { max: 30, ola: 4 });
});
test('final honesto y metas de campeonato según las estrellas', () => {
  assert.equal(final(0, false), '¡Casi! Prueba otra vez'); assert.equal(final(50, true), '¡Nuevo récord!');
  assert.equal(meta('fruit', 3), `Haz ${3 * PUNTOS_ESTRELLA} puntos cortando fruta`);
});
