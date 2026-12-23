// Alimenta a la rana: todos los niveles tienen solución en cualquier pantalla, con margen para un niño, y con las tres estrellas
import test from 'node:test';
import assert from 'node:assert/strict';
import { newRana, stepRana, cruza } from '../js/rana.js';

const PANTALLAS = [[1688, 780], [780, 1688], [2048, 1536], [1536, 2048], [1334, 750], [750, 1334]];
test('cada nivel se resuelve cortando en el momento previsto y recoge las 3 estrellas', () => {
  for (const [w, h] of PANTALLAS) for (let n = 1; n <= 24; n++) {
    const s = newRana(n, w, h), id = `nivel ${n} en ${w}x${h}`, { queda, T, margen } = s.sol;
    assert.equal(s.nivel, n, id); assert.ok(margen >= .2, `${id}: margen ${margen}`);
    s.cuerdas.forEach((r, i) => { r.cut = i !== queda; });
    let t = 0, fin = null; const got = new Set();
    while (!fin && t < 8) { if (t >= T) s.cuerdas[queda].cut = true; fin = stepRana(s, 1 / 60); t += 1 / 60; s.estrellas.forEach((e, i) => { if (Math.hypot(e.x - s.c.x, e.y - s.c.y) < 40 * Math.min(w, h) / 390) got.add(i); }); }
    assert.equal(fin, 'come', id); assert.equal(got.size, 3, `${id}: estrellas ${got.size}`);
  }
});
test('sin cortar nada, el caramelo no llega solo a la rana', () => {
  for (let n = 1; n <= 12; n++) { const s = newRana(n, 1688, 780); for (let i = 0; i < 600; i++) assert.equal(stepRana(s, 1 / 60), null, `nivel ${n}`); }
});
test('un trazo rápido corta la cuerda aunque salte por encima de ella', () => {
  assert.ok(cruza(0, 50, 200, 50, 100, 0, 100, 100, 5));
  assert.ok(!cruza(0, 150, 200, 150, 100, 0, 100, 100, 5));
});
