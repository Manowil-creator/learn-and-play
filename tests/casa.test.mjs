// v4.6 La casa del héroe: objetos que se ganan aprendiendo, vitrina y primera pantalla corta
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
const ls = {};
globalThis.localStorage = { getItem: k => ls[k] ?? null, setItem: (k, v) => { ls[k] = String(v); }, removeItem: k => { delete ls[k]; } };
const P = await import('../js/progress.js'), D = await import('../js/dominio.js'), C = await import('../js/casa.js'), { panelHtml, PESTANAS } = await import('../js/panel.js');
const { artPath } = await import('../js/art.js');
const con = n => P.sanitize({ learn: { dom: { natura: Object.fromEntries(D.temasDeNivel('natura', 3).concat(D.temasDeNivel('natura', 4)).slice(0, n).map(x => [x.clave, { n: 1, dia: '2026-01-01', v: 9, r: [] }])) } } });
const tiene = p => C.cosasDe(p).filter(c => c.ganada).map(c => c.id);

test('los objetos salen de lo aprendido, no de jugar ni de estrellas', () => {
  assert.deepEqual(tiene(P.sanitize({ stars: 9999, played: { fruit: 500 }, sessions: 90 })), []);
  assert.deepEqual(tiene(con(1)), ['girasol']); assert.deepEqual(tiene(con(5)), ['girasol', 'tortuga']);
  assert.equal(C.cosasDe(con(3)).find(c => c.id === 'tortuga').faltan, 2);
  assert.deepEqual(tiene(P.sanitize({ tienda: { est: 1 } })), ['tienda']);
});
test('cada materia y cada taller da algo, con dibujo, y dentro del cuarto', () => {
  assert.equal(new Set(C.COSAS.map(c => c.id)).size, C.COSAS.length);
  for (const m of ['ingles', 'maths', 'lengua', 'natura', 'sociales']) assert.equal(C.COSAS.filter(c => c.m === m).length, 2, m);
  for (const c of C.COSAS) {
    assert.ok(existsSync(new URL('../' + artPath(c.d).replace(/^\.\//, ''), import.meta.url)), c.d);
    const [x, y, t] = c.en; assert.ok(x - t / 2 >= 0 && x + t / 2 <= 400 && y - t / 2 >= 0 && y + t / 2 <= 320, c.id);
  }
});
test('guardar y volver a poner un objeto; los datos raros no rompen el cuarto', () => {
  const p = con(1); C.cambiaCosa(p, 'girasol'); assert.deepEqual(p.casa, ['girasol']);
  const dibujo = `href="${artPath('sunflower')}"`; assert.ok(!C.cuartoSVG(p, 'captain').includes(dibujo));
  C.cambiaCosa(p, 'girasol'); assert.deepEqual(p.casa, []); assert.ok(C.cuartoSVG(p, 'captain').includes(dibujo));
  for (const casa of ['<x>', 4, { a: 1 }, ['<x>', null]]) { const q = P.sanitize({ casa }); assert.ok(!/<x>|NaN|undefined/.test(C.cuartoSVG(q, 'fox'))); C.cambiaCosa(q, 'mapa'); assert.deepEqual(q.casa, ['mapa']); }
});
test('lo nuevo se avisa una vez', () => {
  assert.deepEqual(C.cosasNuevas(con(1)), []); // quien ya venía jugando no ve quince avisos
  C.cosasVistas(con(1)); assert.deepEqual(C.cosasNuevas(con(5)).map(c => c.id), ['tortuga']);
  C.cosasVistas(con(5)); assert.deepEqual(C.cosasNuevas(con(5)), []);
});
test('la casa es la primera y tiene pocas palabras; lo demás vuelve a ella', () => {
  assert.equal(PESTANAS[0][0], 'casa');
  const h = panelHtml(con(5), 'Ana', 'casa'), palabras = h.replace(/<[^>]*>/g, ' ').trim().split(/\s+/);
  assert.ok(palabras.length <= 40, palabras.length); assert.ok(!/<details/.test(h));
  for (const [id] of PESTANAS.slice(1)) { assert.ok(h.includes(`<button data-pestana="${id}"`), id); assert.match(panelHtml(con(5), 'Ana', id), /data-pestana="casa"/); }
  assert.match(panelHtml(con(5), 'Ana', 'medallas'), /<details class="mas-v">/);
});
test('entre dispositivos, los objetos guardados se juntan', () => { assert.match(readFileSync(new URL('../js/fusion.js', import.meta.url), 'utf8'), /dias\|badges\|casa/); });
