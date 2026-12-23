// Damas: reglas españolas, fin de partida, rival y lecciones
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { nuevo, leer, jugadas, mover, partida, jugar, fin, pensar, jugadaRival, riesgo, pista, corona, jugable, NIVELES, LECCIONES, MAX_SIN_AVANCE } from '../js/damas.js';

const T = (...f) => leer(f), rutas = l => l.map(m => m.ruta.join('-')).sort();
const semilla = s => () => (s = (s * 16807) % 2147483647) / 2147483647;

test('tablero inicial: 12 fichas por bando (6 en el pequeño) y 7 salidas', () => {
  for (const [n, k] of [[8, 12], [6, 6]]) { const b = nuevo(n); assert.equal(b.filter(v => v === 1).length, k); assert.equal(b.filter(v => v === -1).length, k); assert.ok(jugable(n, n * n - 1)); }
  assert.equal(jugadas(nuevo(8), 8, 1).length, 7);
});
test('el peón no come hacia atrás y comer es obligatorio', () => {
  assert.deepEqual(rutas(jugadas(T('......', '......', '..o...', '...x..', '......', '......'), 6, 1)), ['14-7', '14-9']);
  const l = jugadas(T('......', '......', '..x...', '...o..', '......', 'o.....'), 6, 1);
  assert.deepEqual(rutas(l), ['21-7']); assert.deepEqual(l[0].comidas, [14]);
});
test('ley de la cantidad y, a igualdad, de la calidad', () => {
  const l = jugadas(leer(LECCIONES[3].b), 8, 1);
  assert.equal(l.length, 1); assert.equal(l[0].comidas.length, 2);
  assert.deepEqual(rutas(jugadas(T('......', '.x.X..', '..o...', '......', '......', '......'), 6, 1)), ['14-4']);
});
test('la dama vuela, come desde lejos y no salta dos veces la misma ficha ni dos juntas', () => {
  assert.equal(jugadas(T('......', '......', '......', '......', '......', 'O.....').map((v, i) => i === 30 ? 0 : i === 35 ? 2 : 0), 6, 1).length, 5);
  assert.deepEqual(rutas(jugadas(T('......', '......', '..x...', '......', '......', '.....O'), 6, 1)), ['35-0', '35-7']);
  assert.ok(jugadas(T('......', '.x....', '..x...', '......', '......', '.....O'), 6, 1).every(m => !m.comidas.length));
  for (const m of jugadas(T('........', '..x.x...', '........', '..x.x...', '.....O..', '........', '........', '........').map((v, i) => i === 37 ? 0 : i === 36 ? 2 : v), 8, 1)) assert.equal(new Set(m.comidas).size, m.comidas.length);
});
test('coronar: el peón se hace dama al llegar y ahí acaba el turno', () => {
  const b = T('......', '..x...', '...o..', '......', '......', '......'), m = jugadas(b, 6, 1)[0];
  assert.ok(corona(b, 6, m)); assert.equal(mover(b, 6, m)[1], 2); assert.equal(m.ruta.length, 2);
});
test('fin: sin fichas o sin movimientos se pierde; repetir tres veces o no avanzar son tablas', () => {
  assert.equal(fin(partida(6, T('......', '......', 'o.....', '......', '......', '......'), -1)), 1);
  assert.equal(fin(partida(6, T('x.....', '.o....', '..o...', '......', '......', '......'), -1)), 1);
  const ida = (p, a, b) => jugar(p, { ruta: [a, b], comidas: [] });
  let p = partida(6, T('X.....', '......', '......', '......', '......', '....O.').map((v, i) => i === 34 ? 0 : i === 33 ? 2 : v));
  for (let i = 0; i < 2; i++) { assert.equal(fin(p), null); p = ida(ida(ida(ida(p, 33, 28), 0, 7), 28, 33), 7, 0); }
  assert.equal(fin(p), 0);
  assert.equal(fin({ ...partida(6), quietas: MAX_SIN_AVANCE }), 0);
});
test('partidas completas: solo jugadas legales, siempre terminan y nadie pierde fichas sin que se las coman', () => {
  const r = semilla(7);
  for (let g = 0; g < 30; g++) {
    let p = partida(g % 2 ? 6 : 8), k = 0;
    while (fin(p) === null) {
      const m = jugadaRival(p, { prof: 1, ms: 1000, despiste: .7 }, r), a = p.b.filter(Boolean).length;
      assert.ok(rutas(jugadas(p.b, p.n, p.turno)).includes(m.ruta.join('-')));
      p = jugar(p, m); assert.equal(p.b.filter(Boolean).length, a - m.comidas.length); assert.ok(++k < 600);
      p.b.forEach((v, i) => assert.ok(!v || jugable(p.n, i)));
    }
  }
});
test('rival: cada nivel gana con claridad al anterior', () => {
  const r = semilla(11);
  for (let i = 1; i < 4; i++) {
    let pts = 0; const G = 16;
    for (let g = 0; g < G; g++) { let p = partida(8), f; const yo = g % 2 ? 1 : -1; while ((f = fin(p)) === null) p = jugar(p, jugadaRival(p, { ...NIVELES[p.turno === yo ? i : i - 1], ms: 1000 }, r)); pts += f === yo ? 1 : f ? 0 : .5; }
    assert.ok(pts > G / 2, `${NIVELES[i].nombre}: ${pts} de ${G}`);
  }
});
test('riesgo y pista: avisa de la ficha regalada y encuentra el truco', () => {
  const p = partida(6, T('......', '...x..', '......', '.o....', '......', '......')), m = l => jugadas(p.b, 6, 1).find(x => x.ruta.at(-1) === l);
  assert.ok(riesgo(p, m(14)) > 0); assert.ok(riesgo(p, m(12)) <= 0);
  const q = pista(partida(8, leer(LECCIONES[6].b))); assert.deepEqual(q.m.ruta, [34, 27]); assert.match(q.por, /truco/);
});
test('lecciones: posiciones legales y con solución', () => {
  LECCIONES.forEach((L, i) => {
    const n = L.b.length, b = leer(L.b); assert.equal(b.length, n * n, L.titulo); b.forEach((v, j) => assert.ok(!v || jugable(n, j), `${L.titulo}: casilla ${j}`));
    const l = jugadas(b, n, 1);
    if (i === 6) return; // la del truco se comprueba con la pista
    assert.ok(l.length && l.every(m => L.meta === 'mueve' || (L.meta === 'dama' ? corona(b, n, m) : m.comidas.length === L.meta)), L.titulo);
  });
});
test('damas-juego.js usa la misma copia de fun.js que el resto', () => {
  const v = f => readFileSync(new URL(`../js/${f}`, import.meta.url), 'utf8').match(/fun\.js\?v=[\d.]+/)[0];
  assert.equal(v('damas-juego.js'), v('app.js')); assert.equal(v('copa.js'), v('app.js'));
});
