import test from 'node:test';
import assert from 'node:assert/strict';
import { FRUTAS, LLUVIA, REGALO, PUNTOS_ESTRELLA, oleada, especial, premioCombo, record, apuntaRecord, final, TODAS, MUNDOS, PANTALLAS, POR_MUNDO, mundoDe, titulo, marcador, cumplida, oleadaDe, medallas, abiertas, apuntaMedallas, DUELO, salidasDuelo, ganadas, acabado, campeon } from '../js/frutas.js';
import { campo, cual, dentro } from '../js/fruta-duelo.js';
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
test('pantallas: cinco por mercado, con metas que se pueden cumplir y se leen bien', () => {
  assert.equal(PANTALLAS.length, MUNDOS.length * POR_MUNDO);
  PANTALLAS.forEach((m, i) => {
    const n = i + 1, h = {}; assert.doesNotMatch(titulo(m) + marcador(m, {}), /undefined|NaN/); assert.ok(titulo(m).length <= 44, titulo(m));
    for (let o = 1; o <= 40; o++) for (const x of oleadaDe(n, o, semilla(o * 13 + n)).salidas) { assert.ok(TODAS.includes(x.e) || REGALO.has(x.e) || x.e === 'bomba', x.e); h[x.e] = (h[x.e] || 0) + 1; }
    for (const k of Object.keys(m)) if (TODAS.includes(k) || k === 'gigante') assert.ok(h[k] >= m[k] * 2, `${n}: ${k}`);
    const propia = MUNDOS[mundoDe(n)].e; if (propia) assert.ok(h[propia] > 0);
  });
  assert.deepEqual(oleadaDe(1, 1).salidas.filter(x => x.e === 'bomba'), []);
  assert.equal(titulo({ kiwi: 6, pina: 1 }), 'Corta 6 kiwis y 1 piña'); assert.equal(marcador({ fresa: 8 }, { fresa: 9 }), '8/8 fresas');
  assert.ok(cumplida({ fresa: 2, kiwi: 1 }, { fresa: 2, kiwi: 3 })); assert.ok(!cumplida({ fresa: 2, kiwi: 1 }, { fresa: 5 }));
});
test('medallas: abren la siguiente, no bajan, conviven con el récord y se unen entre dispositivos', () => {
  const p = {}; assert.equal(abiertas(p), 1); apuntaMedallas(p, 1, 3); apuntaMedallas(p, 1, 1); assert.deepEqual(medallas(p), { 1: 3 }); assert.equal(abiertas(p), 2);
  apuntaRecord(p, 50, 4); assert.deepEqual(medallas(p), { 1: 3 }); apuntaMedallas(p, 2, 2); assert.deepEqual(record(p), { max: 50, ola: 4 });
  assert.deepEqual(medallas({ fruta: { med: { 1: 9, 2: 'x', 99: 3, 3: -1 } } }), { 1: 3 }); assert.deepEqual(medallas(sanitize({ fruta: p.fruta })), { 1: 3, 2: 2 });
  for (let i = 1; i <= PANTALLAS.length; i++) apuntaMedallas(p, i, 1); assert.equal(abiertas(p), PANTALLAS.length);
  assert.deepEqual(medallas(fusion(null, { p: { fruta: { max: 1, ola: 1, med: { 1: 1, 2: 3 } } } }, { p: { fruta: { max: 1, ola: 1, med: { 1: 2 } } } }).p), { 1: 2, 2: 3 });
});
test('duelo: la ronda cabe en su tiempo, tiene fruta de sobra y acaba al mejor de tres', () => {
  for (let r = 1; r <= 3; r++) for (let s = 1; s < 60; s++) {
    const l = salidasDuelo(r, semilla(s * 7 + r)); assert.ok(l.every(x => x.t >= 0 && x.t < DUELO.seg - 2)); assert.ok(l.filter(x => FRUTAS.includes(x.e)).length >= 20);
    l.forEach((x, i) => i && assert.ok(x.t >= l[i - 1].t, 'en orden'));
  }
  assert.deepEqual(ganadas([[5, 3], [2, 2], [1, 4]]), [1, 1]); assert.equal(campeon([[5, 3], [2, 2], [1, 4]]), -1); assert.equal(campeon([[1, 3]]), 1);
  assert.ok(!acabado([[5, 3]])); assert.ok(acabado([[5, 3], [6, 1]])); assert.ok(!acabado([[5, 3], [1, 6]])); assert.ok(acabado([[1, 1], [1, 1], [1, 1]]));
});
test('duelo: cada punto cae en el campo de su niño y el de arriba está girado', () => {
  assert.equal(cual(10, 10, 390, 844), 0); assert.equal(cual(10, 800, 390, 844), 1); assert.equal(cual(10, 10, 844, 390), 0); assert.equal(cual(800, 10, 844, 390), 1);
  assert.deepEqual(dentro(campo(0, 390, 844), 0, 0), [390, 422]); assert.deepEqual(dentro(campo(1, 390, 844), 10, 432), [10, 10]); assert.deepEqual(dentro(campo(1, 844, 390), 432, 5), [10, 5]);
});
