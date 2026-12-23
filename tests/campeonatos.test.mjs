// Campeonatos: datos de las copas, objetivos, ayuda tras perder, Liga y Copa Relámpago
import test from 'node:test';
import assert from 'node:assert/strict';
import * as C from '../js/campeonatos.js';

test('copas: rivales únicos, cada ronda con juego, objetivo explicado y textos', () => {
  const todas = C.COPAS.flatMap(c => c.rondas);
  assert.equal(new Set(todas.map(r => r.id)).size, todas.length);
  for (const r of todas) {
    assert.ok(C.JUEGOS[r.g] && r.n && r.intro && r.win && r.en, r.id);
    assert.equal(C.paso(r.g, r.t, 0), r.t, `${r.id}: el juego no puede dar ${r.t} estrellas`);
    assert.ok(C.meta(r.g, r.t), r.id);
  }
});

test('ayuda: cada dos derrotas baja un escalón que de verdad es más fácil, sin llegar a cero', () => {
  const orca = C.rival('orca'), medusa = C.rival('medusa');
  assert.deepEqual([0, 1, 2, 4, 6, 40].map(f => C.objetivo(orca, f)), [6, 6, 4, 3, 2, 2]);
  assert.deepEqual([1, 2, 4, 40].map(f => C.objetivo(medusa, f)), [4, 3, 2, 1]);
});

test('progreso: conserva la Copa del Valle ya empezada y aguanta datos rotos', () => {
  const p = { copa: { w: [5, 4, 4] } };
  assert.equal(C.avance(p, 'valle').cur, 3);
  C.apuntar(p, 'valle', 3, 1); assert.equal(C.avance(p, 'valle').f[3], 1);
  assert.equal(C.apuntar(p, 'valle', 3, 4).gana, true); assert.equal(C.avance(p, 'valle').cur, 4);
  C.apuntar(p, 'valle', 0, 3); assert.equal(C.avance(p, 'valle').w[0], 5, 'no se pierde la mejor marca');
  for (const malo of [null, 7, [], { w: 'x' }, { w: [NaN, -3, '9'] }]) assert.equal(C.avance({ copas: { mar: malo } }, 'mar').cur, 0);
  for (const malo of [null, 'x', { r: ['orca', 'orca', 1, 2, 3] }, { r: ['leon', 'orca', 'medusa', 'erizo', 'ballena'] }]) { assert.equal(C.leerLiga({ liga: malo }).empezada, false); assert.equal(C.leerRayo({ rayo: malo }).empezada, false); }
});

test('copa: el estreno solo se celebra una vez', () => {
  const p = {}, c = C.copaDe('mar'); let estrenos = 0;
  c.rondas.forEach((r, i) => { estrenos += C.apuntar(p, 'mar', i, r.t).estreno; });
  assert.equal(estrenos, 1); assert.ok(C.avance(p, 'mar').campeon);
  assert.equal(C.apuntar(p, 'mar', 7, 6).estreno, false);
});

test('liga: calendario completo, siempre se puede ganar y ganar todo da el título', () => {
  const vistos = new Set();
  for (let j = 0; j < C.JORNADAS; j++) { assert.deepEqual(C.partidos(j).flat().sort(), [0, 1, 2, 3, 4, 5]); C.partidos(j).forEach(x => vistos.add([...x].sort().join())); }
  assert.equal(vistos.size, 15);
  for (const [g, l] of Object.entries(C.MARCAS)) for (const m of l) assert.ok(C.paso(g, m + 1, 0) > m, `${g}: nadie supera ${m}`);
  for (let k = 0; k < 50; k++) {
    const l = C.ligaNueva(k % 4); assert.equal(new Set(l.r.map(id => C.rival(id).g)).size, 5);
    for (let j = 0; j < 5; j++) assert.equal(C.jugarJornada(l, 10), 'gana');
    assert.equal(C.clasificacion(l)[0].i, 0);
    assert.deepEqual(C.leerLiga(JSON.parse(JSON.stringify({ liga: l }))).pts, l.pts);
  }
});

test('relámpago: tres victorias dan la copa, una repesca y a la segunda derrota fuera', () => {
  for (let k = 0; k < 30; k++) {
    const t = C.rayoNuevo(); assert.ok(C.leerRayo(JSON.parse(JSON.stringify({ rayo: t }))).empezada);
    assert.deepEqual([C.jugarRayo(t, 10), C.jugarRayo(t, 0), C.jugarRayo(t, 10), C.jugarRayo(t, 10)], ['pasa', 'repesca', 'pasa', 'campeon']);
    assert.equal(t.oros, 1);
    const u = C.rayoNuevo(); assert.deepEqual([C.jugarRayo(u, 0), C.jugarRayo(u, 0)], ['repesca', 'fuera']); assert.equal(u.fin, 'fuera');
  }
});
