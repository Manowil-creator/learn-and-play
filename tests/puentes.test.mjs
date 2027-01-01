// v4.76 Carrera de puentes: las islas, las trampas, los rivales y los dos jugadores. Un niño simulado corre todas las carreras
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PANTALLAS, TRAMPAS, AYUDA, GEISER, MAX, terreno, crea, avanza, geiser, puestoDe, medallasDe, estrellasDe, pistaDuelo, ganaDuelo, medallas, abiertas, apuntaMedallas, mundoDe, titulo } from '../js/puentes.js';
import { fusion } from '../js/fusion.js';
import { sanitize } from '../js/progress.js';

const semilla = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
// Va a la ficha más cercana y luego al puente más hecho, a v de velocidad y con despistes; no esquiva nada
function juega(n, { v = .8, des = .3, s = 1, ...o } = {}) {
  const q = semilla(s * 7919 + n * 31 + 1), S = crea(n, { ...o, azar: q }), M = S.actores.filter(a => a.yo).map(() => ({ pausa: 0, rio: -1 })); let golpes = 0;
  const mano = (y, c) => {
    if (c.pausa > 0) { c.pausa -= 1 / 60; return [0, 0]; } if (q() < des / 60) c.pausa = .5 + q() * .8;
    const m = S.m, k = m.rios.findIndex(r => y.x < r.x1); if (k < 0) return [1, 0]; const r = m.rios[k], faltan = l => S.puentes[k][l].filter(z => z < 0).length;
    if (c.rio !== k) { c.rio = k; c.cruza = false; c.l = m.carriles.map((_, l) => l).sort((a, b) => faltan(a) - faltan(b) || Math.abs(m.carriles[a] - y.y) - Math.abs(m.carriles[b] - y.y))[0]; }
    if (!c.cruza && y.lleva >= Math.min(faltan(c.l), MAX)) c.cruza = true; if (c.cruza && !y.lleva && faltan(c.l)) c.cruza = false;
    const C = m.carriles[c.l]; let X, Y;
    if (c.cruza) { X = r.x1 + 90; Y = C; if (Math.abs(y.y - C) > 8 && y.x < r.x0 - 60) X = y.x; } else if (y.x >= r.x0) { X = r.x0 - 90; Y = C; }
    else { const f = S.fichas.filter(t => t.color === y.i && t.isla === k && t.vuelve <= 0).sort((a, b) => Math.hypot(a.x - y.x, a.y - y.y) - Math.hypot(b.x - y.x, b.y - y.y))[0]; if (!f) return [0, 0]; X = f.x; Y = f.y; }
    const dx = X - y.x, dy = Y - y.y, d = Math.hypot(dx, dy) || 1; return [dx / d * v, dy / d * v];
  };
  while (!S.fin) { avanza(S, 1 / 60, M.map((c, i) => mano(S.actores[i], c)), q); golpes += S.ev.filter(e => e.k === 'golpe' && e.a.yo).length;
    for (const a of S.actores) assert.ok(a.lleva >= 0 && a.lleva <= MAX && a.x >= 42 && a.x <= S.m.ancho - 44 && a.y >= 64 && a.y <= 548); }
  return { S, puesto: puestoDe(S), t: S.t, golpes };
}
const media = (n, o, k = 10) => { const l = Array.from({ length: k }, (_, i) => juega(n, { ...o, s: i + 1 })); return { gana: l.filter(r => r.puesto === 1).length / k, medalla: l.filter(r => medallasDe(r.puesto)).length / k, tarde: l.filter(r => r.S.fin === 'tiempo').length, t: l.reduce((s, r) => s + r.t, 0) / k }; };

test('veinte carreras en cuatro mundos; cada trampa se presenta sola, con su aviso y en su carrera', () => {
  assert.equal(PANTALLAS.length, 20); assert.deepEqual([1, 5, 6, 11, 20].map(mundoDe), [0, 0, 1, 2, 3]); assert.equal(titulo(15), 'Cuatro ríos · 3 puentes');
  for (const [k, n] of Object.entries(TRAMPAS)) { assert.equal(PANTALLAS.findIndex(P => P[k]) + 1, n, k); assert.ok(AYUDA[n], k); }
  const dia = Object.values(TRAMPAS); assert.equal(new Set(dia).size, dia.length);
});
test('el terreno es siempre el mismo y deja sitio: ninguna trampa en la salida, en la boca de un puente ni encima de otra', () => {
  for (let n = 1; n <= 20; n++) { const m = terreno(n), P = PANTALLAS[n - 1]; assert.deepEqual(m, terreno(n)); assert.equal(m.trampas.length, m.rios.length * ['barro', 'hielo', 'cangrejo', 'bola', 'geiser'].reduce((s, k) => s + (P[k] || 0), 0), `carrera ${n}`);
    for (const t of m.trampas) { const [a, b] = m.islas[t.isla]; assert.ok(t.x - a > (t.isla ? 80 : 180) && b - t.x > 80, `${n}: ${t.k}`); }
    for (const t of m.trampas) for (const o of m.trampas) if (o !== t && o.isla === t.isla && t.k !== 'bola' && o.k !== 'bola') assert.ok(Math.hypot(o.x - t.x, o.y - t.y) > Math.max(o.r, t.r), `${n}: ${t.k} y ${o.k}`); }
});
test('un niño normal consigue medalla en todas casi siempre y nadie se queda atascado', () => {
  for (let n = 1; n <= 20; n++) { const r = media(n, {}); assert.ok(r.medalla >= .7, `carrera ${n}: ${r.medalla}`); assert.equal(r.tarde, 0, `carrera ${n}`); assert.ok(r.t > 5 && r.t < 70, `carrera ${n}: ${r.t}s`); }
});
test('ganar cuesta más al final, y fallar dos veces seguidas afloja a los rivales', () => {
  const g = l => l.reduce((s, n) => s + media(n, {}).gana, 0) / l.length; assert.ok(g([1, 2, 3, 4]) > g([17, 18, 19, 20]) + .15);
  const lento = { v: .6, des: .6 }, suma = f => [13, 15, 18, 20].reduce((s, n) => s + media(n, { ...lento, fallos: f }).medalla, 0) / 4; assert.ok(suma(6) > suma(0)); assert.ok(suma(6) >= .8, String(suma(6)));
});
test('una trampa marea un momento y tira como mucho tres fichas, que se pueden recoger; luego da un respiro', () => {
  const s = crea(6, { azar: semilla(5) }), t = s.m.trampas.find(t => t.k === 'cangrejo'), a = s.actores[0]; a.lleva = 5; let n = 0, antes = s.fichas.length;
  for (let i = 0; i < 90; i++) { a.x = t.x; a.y = t.y; a.lleva = Math.max(a.lleva, 0); avanza(s, 1 / 60, [[0, 0]], () => .5); n += s.ev.filter(e => e.k === 'golpe' && e.a === a).length; if (i === 0) { assert.equal(a.lleva, 2); assert.ok(s.fichas.length >= antes + 3); } } assert.equal(n, 1);
  const P = terreno(16).trampas[0]; let humo = 0, chorro = 0; for (let T = 0; T < GEISER.cada; T += .01) { const g = geiser(P, T); humo += g === 'humo'; chorro += g === 'chorro'; } assert.ok(humo > chorro && humo >= 120); // avisa más de un segundo antes
});
test('el pulpo nunca rompe un puente con alguien encima', () => {
  for (const n of [8, 14, 20]) for (let k = 1; k < 4; k++) { const q = semilla(k * 50 + n), s = crea(n, { azar: q }); let rotos = 0; for (let i = 0; i < 60 * 40 && !s.fin; i++) { const antes = JSON.stringify(s.puentes); avanza(s, 1 / 60, [[0, 0]], q); for (const e of s.ev) if (e.k === 'pulpo') { rotos++; const r = s.m.rios.find(r => e.x > r.x0 && e.x < r.x1); assert.ok(antes !== JSON.stringify(s.puentes)); assert.ok(!s.actores.some(a => a.x > r.x0 && a.x < r.x1 && Math.abs(a.y - e.y) < 30)); } } assert.ok(rotos > 0, `carrera ${n}`); }
});
test('a dos gana quien llega antes, las dos personas corren igual y se juega al mejor de tres', () => {
  const s = crea(2, { dos: true }); assert.deepEqual(s.actores.map(a => a.yo), [true, true, false, false]); assert.equal(s.actores[0].vel, s.actores[1].vel);
  let g = 0; for (let k = 1; k <= 24; k++) { const r = juega(pistaDuelo(0), { dos: true, s: k }); assert.equal(r.S.fin, 'meta'); const [a, b] = [0, 1].map(i => puestoDe(r.S, i)); assert.ok(a !== b); assert.ok(r.S.actores[a < b ? 0 : 1].hecho); g += a < b; } assert.ok(g >= 5 && g <= 19, `el azul gana ${g} de 24`);
  const P = [0, 1, 2].map(pistaDuelo); assert.equal(new Set(P).size, 3); assert.notEqual(mundoDe(P[0]), mundoDe(P[1]));
  assert.equal(ganaDuelo([0, 1]), -1); assert.equal(ganaDuelo([0, 1, 1]), 1); assert.equal(ganaDuelo([0, 0]), 0);
});
test('la carrera de los campeonatos sigue igual: un río, tres puentes, diez tablones, sin trampas y con las mismas estrellas', () => {
  const s = crea(0, { vel: 1.1 }); assert.deepEqual(s.m.carriles, [168, 300, 432]); assert.deepEqual([s.m.rios.length, s.m.rios[0].c, s.m.rios[0].x0, s.m.meta, s.m.ancho, s.m.trampas.length, s.limite], [1, 10, 392, 768, 1000, 0, 150]);
  assert.deepEqual(s.actores.map(a => a.vel), [232, 138, 146, 132]); assert.equal(s.pulpos.length + s.botas.length, 0); assert.deepEqual([1, 2, 3, 4].map(estrellasDe), [6, 4, 3, 2]); assert.ok(media(0, {}).gana >= .6);
});
test('las medallas se guardan por niño, abren la siguiente y se juntan entre aparatos', () => {
  const p = {}; assert.equal(abiertas(p), 1); apuntaMedallas(p, 1, 1); assert.equal(abiertas(p), 2); apuntaMedallas(p, 1, 3); apuntaMedallas(p, 1, 2); assert.deepEqual(medallas(p), { 1: 3 });
  assert.deepEqual(medallas({ puentes: { med: { 1: 99, 2: 'x', 50: 3, '<b>': 1 } } }), { 1: 3 }); assert.deepEqual([1, 2, 3, 4].map(medallasDe), [3, 2, 1, 0]);
  assert.deepEqual(medallas(sanitize({ puentes: { med: { 1: 2, 2: 3 } } })), { 1: 2, 2: 3 });
  assert.deepEqual(medallas(fusion(null, { p: { puentes: { med: { 1: 3 } } } }, { p: { puentes: { med: { 1: 1, 2: 2 } } } }).p), { 1: 3, 2: 2 });
});
