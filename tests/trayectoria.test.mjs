import test from 'node:test';
import assert from 'node:assert/strict';
import { buildShot, routePos, classify, keeperSaves } from '../js/trayectoria.js';
const line = (x0, y0, x1, y1, n = 12) => Array.from({ length: n }, (_, i) => ({ x: x0 + (x1 - x0) * i / (n - 1), y: y0 + (y1 - y0) * i / (n - 1), t: i * 10 }));
const G = { gx: 100, gy: 100, gw: 600, gh: 300, d: 1 }; // línea de gol en y = 400
const S = p => buildShot(p, 400, 700, 400, 30, 800);

test('tiro alto: el balón va donde levantas el dedo si está dentro de la portería', () => {
  const R = S(line(400, 650, 620, 150)); assert.equal(Math.round(R.T.y), 150); assert.equal(Math.round(R.T.x), 620);
  assert.equal(classify(R.T.x, R.T.y, G.gx, G.gy, G.gw, G.gh, 1), 'gol');
});
test('tiro raso: si levantas el dedo por debajo de la línea de gol, llega al suelo de la portería', () => {
  const R = S(line(400, 700, 300, 560)); assert.equal(Math.round(R.T.y), 400); assert.ok(R.T.x < 300);
});
test('por encima del larguero y fuera por un lado', () => {
  assert.equal(classify(400, 60, G.gx, G.gy, G.gw, G.gh, 1), 'alto');
  assert.equal(classify(50, 250, G.gx, G.gy, G.gw, G.gh, 1), 'ancho');
  assert.equal(classify(102, 250, G.gx, G.gy, G.gw, G.gh, 1), 'poste');
});
test('la curva dibujada se conserva y empieza/acaba en balón y objetivo', () => {
  const p = Array.from({ length: 20 }, (_, i) => ({ x: 400 + 120 * Math.sin(i / 19 * Math.PI), y: 650 - i * 25, t: i * 10 }));
  const R = S(p), a = routePos(R, 0), b = routePos(R, R.len), mid = routePos(R, R.len / 2), chordX = a.x + (b.x - a.x) / 2;
  assert.equal(Math.round(a.x), 400); assert.equal(Math.round(a.y), 700); assert.equal(Math.round(b.x), Math.round(R.T.x));
  assert.ok(mid.x - chordX > 25, `debería abombar a la derecha (${mid.x} vs ${chordX})`);
});
test('el portero no llega a las esquinas altas ni a los lados lejanos, pero sí al centro raso', () => {
  assert.equal(keeperSaves(110, 110, 400, 400, 1, true), false);   // escuadra
  assert.equal(keeperSaves(690, 395, 400, 400, 1, true), false);   // lejos
  assert.equal(keeperSaves(430, 380, 400, 400, 1, false), true);   // casi a sus pies
  assert.equal(keeperSaves(480, 330, 400, 400, 1, true), true);    // estirado
});
