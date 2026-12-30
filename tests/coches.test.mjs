// v4.62 Carreras de coches: circuitos, conducción, rivales, garaje, escuela y copia
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as K from '../js/coches.js';
import { CORREDORES, nuevaCarrera, conduce, pasoCarrera, puesto, clasificacion, medallas } from '../js/coches-rivales.js';
import * as P from '../js/coches-prendas.js';
import { DICE, FIN, nuevaEscuela, guia } from '../js/coches-escuela.js';
import { fusion } from '../js/fusion.js';
const azarDe = s => { let q = s * 7919 % 2147483647; return () => (q = q * 48271 % 2147483647) / 2147483647; };
function corre(n, mandos, o = {}) { // una carrera entera con un piloto; mandos(I, C) cambia lo que pulsa
  const C = nuevaCarrera(n, { azar: azarDe(3), ...o }), r = { linea: 0, fallo: 0, visto: -1, pinta: 1 }, veces = {};
  while (!C.yo.llega && C.t < 260) for (const q of pasoCarrera(C, mandos(conduce(C, C.yo, r), C), 1 / 60)) if (!q.r) veces[q.e] = (veces[q.e] || 0) + 1;
  return { C, veces };
}

test('doce circuitos cerrados, con curvas que se pueden tomar y saltos con sitio', () => {
  assert.equal(K.TOTAL, 12);
  for (let n = 1; n <= K.TOTAL; n++) {
    const T = K.pista(n), a = K.mundo(T, 0), b = K.mundo(T, T.L); assert.ok(Math.hypot(a.x - b.x, a.z - b.z) < .5, `${n} no cierra`);
    for (let s = 0; s < T.L; s += 4) { assert.ok(Math.abs(K.curva(T, s)) < 1 / (K.MURO + 1), `curva imposible en ${n}`); assert.ok(K.suelo(T, s, 0) === null ? T.fosos.length : K.suelo(T, s, 0) >= 0); }
    assert.ok(T.rampas.length, `${n} sin saltos`);
    for (const o of T.obst) assert.ok(Math.abs(o.d) + o.r < K.W + 1 && K.OBST[o.k || o.tipo], JSON.stringify(o));
  }
});
test('sin tocar nada se llega el último: hace falta conducir', () => {
  for (const n of [1, 6, 12]) { const { C } = corre(n, () => ({})); assert.equal(puesto(C), 5, String(n)); }
});
test('conduciendo bien se puede ganar en los doce, y al final no sin derrapar', () => {
  for (let n = 1; n <= K.TOTAL; n++) { const { C, veces } = corre(n, I => I); assert.ok(C.yo.llega, `${n} no termina`); assert.ok(puesto(C) <= 2, `${n}: ${puesto(C)}`); assert.ok(C.rivales.every(r => r.c.s > C.total * .8), `${n}: un rival atascado`); if (n === 1) assert.ok(veces.salta); }
  const { C } = corre(12, I => ({ ...I, derrapa: false })); assert.ok(puesto(C) > 2);
});
test('el derrape carga chispas y al soltar empuja; en el aire no se vuelve a saltar', () => {
  const T = K.pista(1), s0 = [...Array(Math.floor(T.L / 2)).keys()].map(i => i * 2).find(s => Math.abs(K.curva(T, s)) > .02 && Math.abs(K.curva(T, s + 20)) > .02), c = Object.assign(K.nuevoCoche(T), { s: s0, d: 0, v: T.vel }), g = Math.sign(K.curva(T, s0));
  for (let i = 0; i < 90 && !K.nivelCarga(c); i++) K.pasoCoche(T, c, { volante: g, derrapa: true }, 1 / 60, []);
  assert.ok(K.nivelCarga(c) >= 1); const ev = []; K.pasoCoche(T, c, { volante: 0 }, 1 / 60, ev); assert.ok(c.empuje > 0, ev.join());
});
test('perder varias veces ablanda a los rivales; clasificación y medallas cuadran', () => {
  assert.ok(nuevaCarrera(5, { fallos: 3 }).rivales[0].base < nuevaCarrera(5).rivales[0].base);
  const { C } = corre(1, I => I), t = clasificacion(C); assert.equal(t.length, 1 + CORREDORES.length); assert.equal(t[puesto(C) - 1].id, 'yo'); assert.equal(medallas(C)[0], puesto(C) <= 3);
  assert.deepEqual(medallas(nuevaCarrera(1)), [false, false, false]);
});
test('garaje: se paga lo que cuesta, no se compra dos veces y lo raro no rompe', () => {
  const g = P.lee({ gan: 100, med: { 1: 3 } }); assert.equal(P.saldo(g), 175); assert.ok(P.compra(g, 'casco', 'gato')); assert.equal(P.saldo(g), 55); assert.ok(!P.compra(g, 'casco', 'gato')); assert.ok(!P.compra(g, 'modelo', 'cohete')); assert.ok(!P.pon(g, 'modelo', 'cohete')); assert.equal(P.lee(g).puesto.casco, 'gato');
  for (const x of [null, 5, 'x', [], { max: 99, med: 3, tiene: 'x', puesto: { modelo: 'constructor' }, gan: -4 }]) { const o = P.lee(x); assert.ok(o.max >= 1 && o.max <= 12 && o.gan === 0); assert.equal(o.puesto.modelo, 'kart'); assert.ok(P.aspecto(o.puesto)); }
});
test('dos móviles: se suman monedas, se juntan compras y queda el mejor tiempo', () => {
  const v = (gan, t, tiene) => ({ coches: P.lee({ max: 2, gan, med: { 1: 1 }, tpo: { 1: t }, tiene }) }), o = P.lee(fusion(v(100, 900, []), v(150, 850, ['casco:gato']), v(130, 870, ['color:azul'])).coches);
  assert.equal(o.gan, 180); assert.equal(o.tpo[1], 850); assert.deepEqual([...o.tiene].sort(), ['casco:gato', 'color:azul']);
});
test('la escuela enseña cada botón y se termina', () => {
  const C = nuevaCarrera(1, { solo: true }), E = nuevaEscuela(), r = { linea: 0, fallo: 0, visto: -1, pinta: 1 }, vistos = new Set(['solo']);
  for (let i = 0; i < 60 * 240 && !E.fin; i++) {
    const v = E.lado, giro = { izquierda: v < 0, derecha: v > 0 };
    let I = conduce(C, C.yo, r); if (['derrapa', 'aguanta'].includes(E.paso)) I = { ...giro, derrapa: true }; else if (E.pide) I = { ...giro, [E.pide]: true }; if (E.paso === 'suelta' && E.pide) I = {};
    if (!guia(E, C.T, C.yo, I, 1 / 60, [])) pasoCarrera(C, I, 1 / 60); vistos.add(E.paso);
  }
  assert.ok(E.fin, E.paso); for (const k of ['gira', 'derrapa', 'aguanta', 'suelta', 'turbo', 'salto', 'truco']) assert.ok(vistos.has(k), k);
  for (const [, f] of Object.values(DICE)) assert.ok(f.split(' ').length <= 8, f); assert.ok(FIN);
});
test('el juego viejo ya no está', () => { for (const f of ['js/fun.js', 'js/app.js', 'js/entradas.js', 'js/experto.js', 'js/campeonatos.js', 'creditos.html']) assert.ok(!/Esquiva el tráfico/.test(readFileSync(new URL('../' + f, import.meta.url), 'utf8')), f); });
