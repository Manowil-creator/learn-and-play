// El robot Tuerca: lenguaje, ejecución y los 48 niveles
import test from 'node:test';
import assert from 'node:assert/strict';
import * as R from '../js/robot.js';
import { MUNDOS, NIVELES } from '../js/robot-niveles.js';
const corre = (p, m) => R.ejecuta(R.lee(p), m);
const usadas = p => R.ordenes(p).map(b => b.k === 'si' ? '?' + b.q : b.k);

test('texto ↔ programa: ida y vuelta, y rechaza lo que no entiende', () => {
  for (const s of ['E E S', '3(A I) U(A)', '{A J} M D M', 'U(?r(?a(I|D)|A))', '?n(|A)', '']) assert.equal(R.escribe(R.lee(s)), s);
  for (const s of ['X', '3(A', '1(A)', '?z(A|)', '?r(A)', 'A)', '{A']) assert.throws(() => R.lee(s), undefined, s);
  assert.equal(R.cuenta(R.lee('{A J} 3(M D) ?r(J|A)')), 8);
});

test('ejecución: chocar, saltar, quedarse lejos, dejarse pilas y no acabar nunca', () => {
  assert.equal(corre('E E', '>.F').por, 'bien'); assert.equal(corre('', '>.F').por, 'vacio');
  assert.equal(corre('E', '>.F').por, 'lejos'); assert.equal(corre('E E O', '>.F').paso, true);
  const c = corre('E N', '>.F'); assert.equal(c.por, 'choca'); assert.equal(c.ev.length, 2); assert.equal(c.b.k, 'N');
  assert.equal(corre('A J', '>.#F').por, 'bien'); assert.equal(corre('J', '>F#').por, 'choca');
  assert.equal(corre('S E N', '>F/*.').por, 'bien'); assert.equal(corre('E', '>F/*.').por, 'pilas');
  assert.equal(corre('J A', '>*.F').faltan, 1); // al saltar por encima no se coge
  for (const s of ['U(I)', 'U()', '9(9(9(I)))']) assert.equal(corre(s, '>.F').por, 'bucle', s);
  assert.equal(corre('{M} M', '>.F').por, 'bucle'); // una orden que se llama a sí misma no cuelga la app
});

test('48 niveles: se resuelven con sus órdenes, caben y tienen textos', () => {
  assert.equal(MUNDOS.length, 6); assert.equal(NIVELES.length, 48); assert.equal(new Set(NIVELES.map(n => n.id)).size, 48);
  for (const n of NIVELES) {
    const p = R.lee(n.sol);
    for (const m of n.m) {
      const M = R.mapa(m), r = R.ejecuta(p, m); assert.ok(r.ok, `${n.id}: ${r.por}`);
      assert.equal((m.match(/[><^v]/g) || []).length, 1, n.id); assert.ok(M.fin >= 0 && M.w <= 8 && M.h <= 7, n.id);
      assert.ok(m.split('/').every(f => f.length === M.w), `${n.id}: filas desiguales`);
    }
    assert.ok(R.cuenta(p) <= n.max, `${n.id}: no cabe`); assert.ok(usadas(p).every(k => n.b.includes(k)), `${n.id}: orden no disponible`);
    assert.ok(n.t && n.p && n.h && n.p.length < 130, n.id);
    if (n.ini) { const i = R.lee(n.ini); assert.ok(!R.supera(i, n.m), `${n.id}: ya empieza resuelto`); assert.ok(R.cuenta(i) <= n.max && usadas(i).every(k => n.b.includes(k)), n.id); }
  }
});

test('las soluciones guardadas de flechas y giros sueltos son las más cortas', () => {
  for (const n of NIVELES) if (!usadas(R.lee(n.sol)).some(k => k.length > 1 || 'MU'.includes(k))) assert.equal(R.camino(n.m[0], !n.b.includes('N'), n.b.includes('J')), R.cuenta(R.lee(n.sol)), n.id);
});

test('la idea nueva hace falta: a mano no cabe, o no vale para todos los mapas', () => {
  for (const n of NIVELES) {
    const letra = n.id[0];
    if (letra === 'r' || (letra === 'g' && n.b.includes('rep')) || (letra === 'f' && n.id !== 'f1' && n.m.length === 1)) assert.ok(R.camino(n.m[0], !n.b.includes('N'), n.b.includes('J')) > n.max, `${n.id}: cabe sin repetir (${R.camino(n.m[0], !n.b.includes('N'), n.b.includes('J'))})`);
    if (letra === 'd') assert.ok(n.m.length > 1, n.id);
  }
});

test('Python: sangrado, función y «if not» cuando solo hay «si no»', () => {
  assert.equal(R.python(R.lee('{J A} 2(M) ?r(D|)')), 'def mi_orden():\n    salta()\n    avanza()\n\nfor i in range(2):\n    mi_orden()\nif hay_obstaculo():\n    gira_derecha()');
  assert.match(R.python(R.lee('U(?a(|A))')), /while not en_la_bandera\(\):\n {4}if not baldosa_azul\(\):\n {8}avanza\(\)/);
});

const mem = new Map();
globalThis.localStorage = { getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
const J = await import('../js/robot-juego.js'), P = await import('../js/progress.js'), { medallas } = await import('../js/logros.js');

test('estrellas: una por superarlo, otra por el programa corto, cinco por el mundo y nunca dos veces', () => {
  mem.clear(); const [a] = NIVELES, da = (n, c, y = false) => J.apuntaNivel(n, c, y).estrellas;
  assert.equal(da(a, false), 1); assert.equal(da(a, false), 0); assert.equal(da(a, true), 1); assert.equal(da(a, true), 0); assert.equal(da(a, false), 0);
  assert.equal(J.datos(P.load()).n.p1, 2);
  assert.equal(da(NIVELES[1], true, true), 0); assert.equal(da(NIVELES[1], true), 1); // con la solución a la vista no hay estrellas
  for (const n of NIVELES.slice(2, 7)) da(n, false);
  assert.deepEqual(J.apuntaNivel(NIVELES[7], false, false), { estrellas: 6, mundo: true, pista: false, min: 3 }); assert.equal(da(NIVELES[7], false), 0);
  const p = P.load(); assert.equal(p.stars, 14); assert.equal(p.played.programar, 8); assert.equal(P.diario(p)[P.localDay()].programar, 8); assert.equal(P.planHoy(p).leccion, false);
  assert.equal(medallas(p).find(m => m.id === 'programar').rango, 1); assert.equal(medallas(p).find(m => m.id === 'partidas').valor, 0);
});

test('mundos: se abren por curso o con cinco niveles del anterior, y se puede dejar un nivel atrás', () => {
  const [p, e, r, g] = MUNDOS, d = n => ({ n: Object.fromEntries(n.map(x => [x, 1])) });
  assert.ok(J.abierto(d([]), p, '1') && J.abierto(d([]), e, '1') && !J.abierto(d([]), r, '1') && J.abierto(d([]), g, '3'));
  assert.ok(J.abierto(d(['e1', 'e2', 'e3', 'e4', 'e5']), r, '1'));
  assert.ok(J.nivelAbierto(d([]), p, 1) && !J.nivelAbierto(d([]), p, 2) && J.nivelAbierto(d(['p1']), p, 2));
  assert.equal(J.siguiente(d([]), '1').id, 'p1'); assert.equal(J.siguiente(d(['p1', 'p3']), '1', 2).id, 'p4');
  assert.equal(J.siguiente({ n: Object.fromEntries(NIVELES.map(n => [n.id, 1])) }, '6'), null);
});

test('datos raros de un archivo importado: no rompen nada', () => {
  for (const robot of [null, 'x', { n: 7, mios: 'z' }, { n: { p1: 9, zz: 1, p2: '<b>' }, mios: ['<img>', 3, '>....F'], giros: 'si' }]) assert.deepEqual(J.datos(P.sanitize({ robot })), { n: {}, mios: ['', '', ''], giros: false });
  const bueno = '>.#.../...*../....../....../.....F'; assert.equal(J.datos(P.sanitize({ robot: { mios: [bueno] } })).mios[0], bueno);
});
