// v4.75: el mapa de Burbujas se puede pasar, se entiende y perdona; los campeonatos siguen igual y el récord no se pierde
import test from 'node:test';
import assert from 'node:assert/strict';
import { PANTALLAS, MUNDOS, POR_MUNDO, ESPECIALES, AYUDA, SEG, MAS, RAYO, mundoDe, titulo, marcador, cumplida, crea, avanza, toca, acierto, premio, esBomba, avisa, record, medallas, abiertas, apuntaMedallas, apuntaRecord } from '../js/burbujas.js';
import { MARES } from '../js/moto-mapa.js';
import { meta } from '../js/campeonatos.js';
import { fusion } from '../js/fusion.js';
import { sanitize } from '../js/progress.js';

const semilla = s => () => (s = (s * 16807) % 2147483647) / 2147483647, TAM = [[844, 390], [390, 844]];
// Un niño simulado: v toques por segundo, falla (toca agua) y bomba (toca una bomba) son probabilidades por toque
function juega(modo, n, { v = 1.05, falla = .07, bomba = .07, s = 1, fallos = 0, W = 844, H = 390 } = {}) {
  const q = semilla(s * 7919 + n * 31), p = crea(modo, n, fallos); let gana = 0;
  while (!p.fin) {
    assert.ok(p.t < 400, 'no se acaba'); avanza(p, 1 / 60, W, H, q); if ((gana += v / 60) < 1) continue;
    const l = p.items.filter(i => i.t > .45 && i.y < H - 10 && i.y > 20), b = l.filter(esBomba), g = l.filter(i => !esBomba(i)), m = p.P ? Object.keys(p.P.m) : []; let o = null;
    if (b.length && q() < bomba) o = b[0]; else if (g.length) o = g.find(i => i.rota) || (q() < .7 && g.find(i => m.includes(i.e) || i.e === 'reloj')) || g[Math.floor(q() * g.length)];
    if (!o) continue; gana = .17 - .35 * q(); q() < falla ? toca(p, -500, -500, W, q) : toca(p, o.x, o.y, W, q);
  }
  return p;
}
const pasa = (n, o = {}) => { let g = 0; for (let s = 1; s <= 60; s++) { const [W, H] = TAM[s % 2]; g += juega('mapa', n, { s, W, H, ...o }).fin === 'gana'; } return g / 60; };

test('veinte pantallas en cuatro mares, con metas que se leen y especiales que se presentan antes de pedirlas', () => {
  assert.equal(PANTALLAS.length, MUNDOS.length * POR_MUNDO); assert.equal(MARES.length, MUNDOS.length); assert.equal(mundoDe(20), 3);
  PANTALLAS.forEach(({ m }, i) => { assert.ok(titulo(m).length <= 48, titulo(m)); assert.doesNotMatch(titulo(m) + marcador(m, {}), /undefined|NaN/); for (const k of Object.keys(m)) if (ESPECIALES[k]) assert.ok(ESPECIALES[k] <= i + 1, `${i + 1}: ${k}`); });
  for (const n of Object.values(ESPECIALES)) assert.ok(AYUDA[n], `${n}`);
  assert.equal(titulo({ pez: 5, hielo: 1 }), 'Libera 5 peces y rompe 1 burbuja helada'); assert.equal(marcador({ grande: 4 }, { grande: 9 }), '4/4 gigantes'); assert.ok(!cumplida({ pez: 2, rayo: 1 }, { pez: 3 }));
});
test('un niño de seis años las pasa; cuesta más al final y, si se falla, se pone más fácil', () => {
  const r = PANTALLAS.map((_, i) => pasa(i + 1)); r.forEach((x, i) => assert.ok(x >= (i < 5 ? .85 : i < 12 ? .7 : .2), `${i + 1}: ${x}`));
  const media = l => l.reduce((a, b) => a + b) / l.length; assert.ok(media(r.slice(0, 5)) > media(r.slice(15)));
  for (const n of [13, 18, 20]) assert.ok(pasa(n, { fallos: 6 }) > r[n - 1] + .1, `${n}: ${pasa(n, { fallos: 6 })} y ${r[n - 1]}`);
});
test('sin tocar nada se acaba el tiempo; tocar a lo loco gasta los corazones', () => {
  const s = crea('mapa', 1), q = semilla(4); while (!s.fin) avanza(s, 1 / 30, 844, 390, q); assert.equal(s.fin, 'tiempo'); assert.ok(s.t <= PANTALLAS[0].s + .1);
  let v = 0; for (let k = 1; k <= 20; k++) v += juega('mapa', 20, { s: k, bomba: .9, v: 2 }).fin === 'vidas'; assert.ok(v >= 18);
});
test('nada sale fuera de la pantalla, de pie ni tumbado', () => {
  for (const [W, H] of TAM) for (const [modo, n] of [['mapa', 3], ['mapa', 20], ['reloj', 1]]) { const s = crea(modo, n), q = semilla(9); while (!s.fin) { avanza(s, 1 / 60, W, H, q); for (const i of s.items) assert.ok(i.x > i.r * .5 && i.x < W - i.r * .5 && i.y < H + i.r + 1); if (q() < .02 && s.items[0]) toca(s, s.items[0].x, s.items[0].y, W, q); } }
});
test('cada burbuja hace lo suyo', () => {
  const con = (n, ...l) => { const s = crea('mapa', n); s.items = l.map(([e, x, y, o]) => ({ e, x, y, r: 40, t: 1, v: 0, vx: 0, ph: 0, ...o })); return s; }, T = (s, x, y) => toca(s, x, y, 844, semilla(5));
  let s = con(3, ['grande', 400, 200]); assert.equal(T(s, 400, 200).que, 'bien'); assert.equal(s.items.length, 4); assert.ok(s.items.every(i => i.e === 'estrella')); assert.equal(T(s, 400, 200), null); // las que suelta no se tocan sin querer
  s = con(6, ['hielo', 400, 200]); assert.equal(T(s, 400, 200).que, 'grieta'); assert.equal(s.hecho.hielo, undefined); assert.equal(T(s, 400, 200).que, 'bien'); assert.equal(s.hecho.hielo, 1);
  s = con(11, ['rayo', 400, 200], ['estrella', 400 + RAYO, 200], ['bomba', 300, 200], ['pez', 380, 90], ['estrella', 800, 200]); const r = T(s, 400, 200); assert.equal(r.otras.length, 3); assert.equal(s.vidas, 3); assert.equal(s.hecho.pez, 1); assert.equal(s.items.length, 1);
  s = con(16, ['cambia', 400, 200, { t: .2 }], ['cambia', 100, 200, { t: 1.6 }], ['cambia', 600, 200, { t: 1.2 }]); assert.deepEqual(s.items.map(esBomba), [false, true, false]); assert.deepEqual(s.items.map(avisa), [false, false, true]); T(s, 400, 200); assert.equal(s.hecho.cambia, 1); assert.equal(T(s, 100, 200).que, 'bomba'); assert.equal(s.vidas, 2);
  s = con(7, ['reloj', 400, 200]); s.queda = 10; T(s, 400, 200); assert.equal(s.queda, 10 + MAS);
  s = con(4, ['estrella', 100, 100], ['estrella', 300, 100]); T(s, 100, 100); T(s, 600, 300); assert.equal(s.racha, 0); T(s, 300, 100); assert.equal(s.hecho.seguidas, 1);
  s = con(1); acierto(s, true); assert.equal(s.hecho.estrella, 3); acierto(s, false); assert.equal(s.vidas, 3); assert.equal(s.puntos, 2);
});
test('los campeonatos juegan la partida de siempre: 30 segundos, sin especiales ni corazones, y una estrella cada 5 puntos', () => {
  const s = crea('clasica'), q = semilla(2); while (!s.fin) { avanza(s, 1 / 60, 844, 390, q); assert.ok(s.items.every(i => ['estrella', 'dorada', 'bomba'].includes(i.e))); const b = s.items.find(esBomba); if (b) toca(s, b.x, b.y, 844, q); } assert.equal(s.fin, 'tiempo'); assert.ok(Math.abs(s.t - SEG) < .1); assert.equal(s.vidas, 3);
  let t = 0; for (let k = 1; k <= 60; k++) t += juega('clasica', 1, { s: k }).puntos; assert.ok(t / 60 > 30 && t / 60 < 60, `${t / 60}`);
  assert.equal(premio({ modo: 'clasica', puntos: 64 }), 12); assert.equal(premio({ modo: 'reloj', puntos: 200 }), 10); assert.equal(premio({ modo: 'mapa', puntos: 0 }), 1); assert.equal(meta('bubbles', 4), 'Haz 20 puntos explotando burbujas');
});
test('la contrarreloj dura más cuanto mejor se juega, pero siempre se acaba', () => {
  const de = o => { let t = 0, p = 0; for (let k = 1; k <= 40; k++) { const r = juega('reloj', 1, { s: k, ...o }); t += r.t; p += r.puntos; assert.ok(r.t < 180); } return [t / 40, p / 40]; };
  const [t1, p1] = de({}), [t2, p2] = de({ v: 2, falla: .02, bomba: .01 }); assert.ok(t1 > SEG && t2 >= t1 && p2 > p1 * 1.4, `${[t1, p1, t2, p2]}`);
});
test('medallas y récord: se guarda lo mejor, aguantan datos rotos y se unen entre dos dispositivos', () => {
  const p = {}; assert.equal(abiertas(p), 1); apuntaMedallas(p, 1, 2); apuntaMedallas(p, 1, 1); assert.deepEqual(medallas(p), { 1: 2 }); assert.equal(abiertas(p), 2);
  assert.equal(apuntaRecord(p, 50), false); assert.equal(apuntaRecord(p, 40), false); assert.equal(apuntaRecord(p, 51), true); assert.equal(record(p), 51); assert.deepEqual(medallas(p), { 1: 2 });
  for (const b of [null, 'x', [], { max: -1, med: 3 }, { max: '9', med: { 1: 'x', 99: 2 } }]) { assert.equal(record({ burbujas: b }), 0); assert.deepEqual(medallas({ burbujas: b }), {}); }
  assert.deepEqual(sanitize(p).burbujas, p.burbujas);
  assert.deepEqual(fusion(null, { p: { burbujas: { max: 60, med: { 1: 3 } } } }, { p: { burbujas: { max: 40, med: { 1: 1, 2: 2 } } } }).p.burbujas, { max: 60, med: { 1: 3, 2: 2 } });
});
