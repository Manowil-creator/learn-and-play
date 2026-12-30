import test from 'node:test';
import assert from 'node:assert/strict';
import * as P from '../js/trayectoria.js';
import { posePortero, tocaCuerpo } from '../js/escenarios.js';
const { buildShot, routePos, classify } = P;
const line = (x0, y0, x1, y1, n = 12) => Array.from({ length: n }, (_, i) => ({ x: x0 + (x1 - x0) * i / (n - 1), y: y0 + (y1 - y0) * i / (n - 1) }));
const G = { gx: 100, gy: 100, gw: 600, gh: 300, d: 1 }; // línea de gol en y = 400
const S = p => buildShot(p, 400, 700, 400, 30, 800);
const azar = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
// Lo que se separa el recorrido de la línea recta, en proporción a su largo
const abomba = R => { const a = R.r[0], b = R.T, L = Math.hypot(b.x - a.x, b.y - a.y); return Math.max(...R.r.map(q => Math.abs((q.x - a.x) * (b.y - a.y) - (q.y - a.y) * (b.x - a.x)) / L)) / L; };

test('tiro alto: el balón va donde acaba el dedo si está dentro de la portería', () => {
  const R = S(line(400, 650, 620, 150)); assert.equal(Math.round(R.T.y), 150); assert.equal(Math.round(R.T.x), 620);
  assert.equal(classify(R.T.x, R.T.y, G.gx, G.gy, G.gw, G.gh, 1), 'gol');
});
test('tiro raso: si acaba por debajo de la línea de gol, llega al suelo de la portería', () => {
  const R = S(line(400, 700, 300, 560)); assert.equal(Math.round(R.T.y), 400); assert.ok(R.T.x < 300);
});
test('por encima del larguero, fuera por un lado y al poste', () => {
  const c = (x, y) => classify(x, y, G.gx, G.gy, G.gw, G.gh, 1);
  assert.equal(c(400, 60), 'alto'); assert.equal(c(50, 250), 'ancho'); assert.equal(c(102, 250), 'poste');
});
test('el efecto es suave y con tope; ni eses ni bucles', () => {
  const trazo = f => S(Array.from({ length: 40 }, (_, i) => ({ x: 400 + f(i / 39), y: 650 - i * 12 })));
  const suave = trazo(u => 40 * Math.sin(u * Math.PI)), loco = trazo(u => 390 * Math.sin(u * Math.PI)), ese = trazo(u => 200 * Math.sin(u * 2 * Math.PI)), bucle = trazo(u => 200 * Math.sin(u * 6 * Math.PI));
  assert.ok(abomba(suave) > .02 && routePos(suave, suave.len / 2).x > 400, 'curva hacia el lado del trazo');
  assert.ok(abomba(loco) <= .0901, `tope del efecto: ${abomba(loco)}`);
  for (const R of [ese, bucle]) { assert.ok(abomba(R) < .03, `casi recto: ${abomba(R)}`); for (let i = 1; i < R.r.length; i++) assert.ok(R.r[i].y < R.r[i - 1].y, 'siempre avanza hacia la portería'); }
});
test('chutar más fuerte llega antes', () => {
  const lento = P.potencia(line(400, 700, 400, 300), .8, 300), rapido = P.potencia(line(400, 700, 400, 300), .08, 300);
  assert.ok(lento < .1 && rapido > .9); assert.ok(P.vuelo(rapido) < P.vuelo(lento));
});
test('el portero llega arriba y atrapa; un tiro fuerte se le escapa y uno lejano no lo toca', () => {
  const alto = { X: .4, Y: .9 }, t = P.vuelo(.3) - .1, m = P.manos(0, alto, P.salto(t, P.lejos({ X: 0, Y: P.REPOSO }, alto)));
  assert.equal(P.parada(alto, m, .3), 'atrapa'); assert.equal(P.parada(alto, m, 1), 'despeja');
  assert.equal(P.parada({ X: -.8, Y: .1 }, m, .3), null);
});
test('ningún tiro es seguro, y repetir sitio sale peor que cambiar', () => {
  const rnd = azar(7), goles = (sitio, previas, pot = .5) => { let g = 0; for (let i = 0; i < 4000; i++) { const b = sitio(i), k = P.planPortero(b, { tiros: 2, previas, rnd }), m = P.manos(0, k, P.salto(P.vuelo(pot) - k.espera, P.lejos({ X: 0, Y: P.REPOSO }, k))); if (!P.parada(b, m, pot)) g++; } return g / 4000; };
  const esquina = () => ({ X: .8, Y: .8 }), z = P.zonaDe(esquina());
  assert.ok(goles(esquina, []) > .45 && goles(esquina, []) < .75, `escuadra: ${goles(esquina, [])}`);
  assert.ok(goles(esquina, [z, z, z]) < goles(esquina, []) - .1);
  assert.ok(goles(() => ({ X: .45, Y: .4 }), []) < goles(esquina, [], 1), 'ajustar y chutar fuerte tiene premio');
});
test('con retos: la respuesta correcta engaña al portero', () => {
  const rnd = azar(3); for (let i = 0; i < 200; i++) { const X = i % 2 ? .6 : -.6; assert.ok(P.planPortero({ X, Y: .4 }, { reto: true, rnd }).X * X < 0); }
});
test('el cuerpo del portero también para, y sus pies no se hunden en el césped', () => {
  for (const [x, y, e] of [[400, 350, 0], [650, 130, 1], [150, 390, 1], [400, 110, 1], [400, 390, 1]]) { const p = posePortero(x, y, 400, 400, 150, e); assert.ok(p.py <= 400.01); assert.ok(tocaCuerpo(p, p.cx, p.py + p.uy * 60, 5)); assert.ok(!tocaCuerpo(p, p.cx + 300, p.py, 5)); }
});
test('dos jugadores: turnos, victoria, muerte súbita y empate', () => {
  const M = P.marcador, si = n => Array(n).fill(true), no = n => Array(n).fill(false);
  assert.deepEqual([M([[], []]).turno, M([[true], []]).turno, M([[true], [false]]).turno], [0, 1, 0]);
  assert.equal(M([si(5), no(4)]).fin, false); assert.deepEqual([M([si(5), no(5)]).fin, M([si(5), no(5)]).gana], [true, 0]); assert.equal(M([no(5), si(5)]).gana, 1);
  assert.deepEqual([M([si(5), si(5)]).fin, M([si(5), si(5)]).subita], [false, true]);
  assert.equal(M([si(6), si(5)]).fin, false); assert.equal(M([si(6), [...si(5), false]]).gana, 0);
  assert.deepEqual([M([si(10), si(10)]).fin, M([si(10), si(10)]).gana], [true, null]);
});
test('dos jugadores: cinco zonas que cubren toda la portería sin pisarse', () => {
  P.CINCO.forEach((c, i) => assert.equal(P.cincoDe(c), i, c.n));
  for (let X = -.985; X < 1; X += .07) for (let Y = .015; Y < 1; Y += .07) {
    const en = P.CINCO.flatMap((c, i) => X > c.x0 && X < c.x1 && Y > c.y0 && Y < c.y1 ? [i] : []); assert.deepEqual(en, [P.cincoDe({ X, Y })]);
  }
  assert.equal(P.cincoDe({ X: -.9, Y: 0 }), 2, 'raso y pegado al palo'); assert.equal(P.cincoDe({ X: 0, Y: .95 }), 4, 'el centro llega arriba');
});
