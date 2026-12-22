import test from 'node:test';
import assert from 'node:assert/strict';
import { buildRoute, routePos, landingX } from '../js/trayectoria.js';
const arc = sign => Array.from({ length: 20 }, (_, i) => ({ x: 500 + sign * 90 * Math.sin(i / 19 * Math.PI), y: 700 - i * 14, t: i * 10 })); // sube curvando

test('el balón sigue la curva del trazo (no una recta)', () => {
  const R = buildRoute(arc(1), 400, 600), mid = routePos(R, R.len / 2), a = routePos(R, 0), b = routePos(R, R.len);
  const recta = a.x + (b.x - a.x) * .5;
  assert.ok(Math.abs(mid.x - recta) > 30, `debería desviarse de la recta: ${mid.x} vs ${recta}`);
});
test('tras acabar el trazo sigue hacia arriba y llega a la portería', () => {
  for (const s of [1, -1]) { const R = buildRoute(arc(s), 400, 600); assert.ok(R.dy < 0); assert.ok(landingX(R, 100) !== undefined); assert.ok(routePos(R, R.len + 500).y < routePos(R, R.len).y); }
});
test('un trazo que acaba plano se corrige hacia arriba', () => {
  const R = buildRoute([{ x: 0, y: 300, t: 0 }, { x: 100, y: 200, t: 1 }, { x: 200, y: 200, t: 2 }, { x: 300, y: 200, t: 3 }, { x: 400, y: 200, t: 4 }], 400, 600);
  assert.ok(R.dy < -.9);
});
test('curva a la izquierda y a la derecha acaban a lados distintos', () => {
  const L = landingX(buildRoute([{ x: 500, y: 700, t: 0 }, { x: 440, y: 640, t: 1 }, { x: 380, y: 560, t: 2 }, { x: 330, y: 470, t: 3 }], 400, 600), 200);
  const Rr = landingX(buildRoute([{ x: 500, y: 700, t: 0 }, { x: 560, y: 640, t: 1 }, { x: 620, y: 560, t: 2 }, { x: 670, y: 470, t: 3 }], 400, 600), 200);
  assert.ok(L < 400 && Rr > 400);
});
