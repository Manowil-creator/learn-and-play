// v4.79 Simón dice y 2048: un mapa de veinte metas y un récord para cada niño. Niños simulados, mejores y peores, los juegan enteros
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import * as Si from '../js/simon.js';
import * as Fi from '../js/fichas.js';
import { ESCENARIOS, CUARTOS } from '../js/moto-mapa.js';
import { meta } from '../js/campeonatos.js';
import { fusion } from '../js/fusion.js';
import { sanitize } from '../js/progress.js';

const semilla = s => () => (s = (s * 16807) % 2147483647) / 2147483647, DIR = ['left', 'down', 'right', 'up'];

test('veinte canciones y veinte tableros en cuatro mundos, y cada cosa nueva tiene su aviso', () => {
  for (const [J, A] of [[Si, ESCENARIOS], [Fi, CUARTOS]]) { assert.equal(J.PANTALLAS.length, 20); assert.equal(J.MUNDOS.length, 4); assert.equal(A.length, 4); assert.deepEqual([1, 5, 6, 20].map(J.mundoDe), [0, 0, 1, 3]); assert.ok(J.AYUDA[1]);
    for (const [k, n] of Object.entries(J.ESPECIALES)) { assert.ok(J.AYUDA[n], k); assert.equal(J.PANTALLAS.findIndex(P => P[k]) + 1, n, k); } }
  assert.equal(Si.titulo(1), 'Repite 3 colores'); assert.equal(Si.titulo(12), 'Repite 4 colores al revés'); assert.equal(Fi.titulo(5), 'Fabrica la ficha 128');
  for (const a of ['star', 'red-heart', 'musical-note', 'balloon', 'crown', 'bell']) assert.ok(existsSync(new URL(`../assets/fluent/${a}.svg`, import.meta.url)), a);
});
test('Simón: crece de uno en uno, los fallos quitan un corazón y repiten la misma, y al revés se toca del último al primero', () => {
  const s = Si.crea(2, { azar: semilla(5) }); assert.equal(s.seq.length, 1); const mal = (Si.espera(s) + 1) % 4; assert.equal(Si.toca(s, mal), 'falla'); assert.equal(s.seq.length, 1); assert.equal(s.vidas, 2);
  let r; for (let t = 1; t <= 4; t++) { assert.equal(s.seq.length, t); for (let i = 0; i < t; i++) { r = Si.toca(s, s.seq[i]); assert.equal(r, i < t - 1 ? 'bien' : t < 4 ? 'ronda' : 'gana'); } } assert.equal(s.vidas, 2);
  const v = Si.crea(13); assert.equal(v.seq.length, 2); const [a, b] = v.seq; assert.equal(Si.espera(v), b); Si.toca(v, b); assert.equal(Si.espera(v), a); const m = (a + 1) % 4; assert.deepEqual([0, 1, 2].map(() => Si.toca(v, (Si.espera(v) + 1) % 4)), ['falla', 'falla', 'pierde']); assert.ok(m >= 0);
});
test('Simón: nunca tres iguales seguidos, con seis botones salen los seis y el ritmo baja al que falla', () => {
  const vistos = new Set(); for (let k = 1; k < 60; k++) { const q = semilla(k * 77), s = Si.crea(20, { azar: q }); while (Si.toca(s, Si.espera(s), q) !== 'gana'); s.seq.forEach((c, i) => { vistos.add(c); assert.ok(c < 6 && !(i > 1 && c === s.seq[i - 1] && c === s.seq[i - 2])); }); } assert.equal(vistos.size, 6);
  const a = Si.crea(5), b = Si.crea(5, { fallos: 2 }), c = Si.crea(1, { fallos: 9 }); assert.ok(Si.ritmo(b).paso > Si.ritmo(a).paso); assert.equal(b.meta, a.meta - 2); assert.equal(c.meta, 2); for (let n = 1; n <= 20; n++) { const r = Si.ritmo(Si.crea(n)); assert.ok(r.luz < r.paso && r.paso >= 300); }
});
test('Simón: un niño bueno gana casi todo a la primera y el que más se equivoca acaba pasando', () => {
  for (const [e, media, tope] of [[.006, 1.4, 4], [.035, 3.6, 8]]) for (let n = 1; n <= 20; n++) { let t = 0; for (let k = 0; k < 60; k++) { const q = semilla(n * 97 + k * 131 + 7); let f = 0, r; do { const s = Si.crea(n, { azar: q, fallos: f++ }); do r = Si.toca(s, q() < e * s.seq.length / s.lento * (1 + .5 * !!s.P.giro + .6 * !!s.P.reves + .3 * !!s.P.seis) ? -1 : Si.espera(s), q); while (r !== 'gana' && r !== 'pierde'); } while (r !== 'gana'); assert.ok(f <= tope, `canción ${n}: ${f}`); t += f; } assert.ok(t / 60 <= media, `canción ${n}: ${t / 60}`); }
  const s = Si.crea(1); assert.equal(Si.premio(s), 4); s.vidas = 0; assert.equal(Si.premio(s), 1);
});
test('2048: se junta una vez por gesto, las piedras no se mueven y se rompen juntando al lado, y el comodín dobla', () => {
  const s = Fi.crea(1), pon = (g, l = 4) => { s.l = l; s.g = g; }, fila = (...f) => [...f, ...Array(12).fill(0)], q = () => .999;
  pon(fila(2, 2, 2, 2)); let r = Fi.mueve(s, 'left', q); assert.deepEqual(s.g.slice(0, 4), [4, 4, 0, 0]); assert.equal(r.sumas.length, 2); assert.equal(r.movs.length, 4); assert.equal(s.puntos, 8);
  pon(fila(4, 2, 2, 0)); Fi.mueve(s, 'right', q); assert.deepEqual(s.g.slice(0, 4), [0, 0, 4, 4]); pon(fila(2, 0, 0, 2)); Fi.mueve(s, 'down', q); assert.deepEqual(s.g.slice(12), [2, 0, 0, 2].map((v, i) => s.g[12 + i] && !v ? s.g[12 + i] : v));
  const P = Fi.PIEDRA; pon(fila(2, P, 2, 2)); r = Fi.mueve(s, 'left', q); assert.deepEqual(s.g.slice(0, 3), [2, Fi.ROTA, 4]); assert.deepEqual(r.rotas, [1]); pon(fila(0, Fi.ROTA, 2, 2)); Fi.mueve(s, 'left', q); assert.deepEqual(s.g.slice(1, 3), [0, 4]);
  pon(fila(Fi.COMODIN, 64, 0, 0)); Fi.mueve(s, 'left', q); assert.equal(s.g[0], 128); pon(fila(2, 4, 8, 16)); s.g.fill(0, 4); assert.equal(Fi.mueve(s, 'left', q), null); assert.equal(Fi.mueve(s, 'up', q), null);
});
test('2048: todos los tableros se acaban, hasta moviendo al azar; quien mira un poco saca dos medallas o más', () => {
  for (let n = 1; n <= 20; n++) for (const torpe of [true, false]) { let bien = 0; for (let k = 0; k < 12; k++) { const q = semilla(n * 7919 + k * 31 + 1), s = Fi.crea(n, q); let v = 0;
    while (!Fi.acabado(s)) { assert.ok(v++ < 1500, `tablero ${n} sin fin`); if (!Fi.puede(s)) { const antes = s.g.filter(x => x).length, M = Fi.mayor(s); assert.ok(Fi.barre(s).length); assert.ok(s.g.filter(x => x).length < antes); assert.equal(Fi.mayor(s), M); continue; }
      const l = DIR.map((d, i) => { const c = { ...s }, r = Fi.mueve(c, d, () => .5); return [r ? torpe ? q() : r.sumas.reduce((t, x) => t + Math.log2(x.v), 0) + [1, .9, .3, 0][i] : -1, d]; }).sort((a, b) => b[0] - a[0]); assert.ok(Fi.mueve(s, l[0][1], q)); }
    if (Fi.medallasCon(s) >= 2) bien++; assert.equal(s.g.filter(x => x === Fi.COMODIN).length <= 1, true); } if (!torpe) assert.ok(bien >= 5, `tablero ${n}: ${bien}`); }
  const s = Fi.crea(5); assert.deepEqual([0, 1, 2, 9].map(b => Fi.medallasCon({ ...s, barridas: b })), [3, 2, 1, 1]); assert.equal(Fi.premio(s), 6);
});
test('los campeonatos mantienen sus metas; récord y medallas se guardan por niño y se juntan entre aparatos', () => {
  assert.match(meta('simon', 4), /4 colores seguidos/); assert.match(meta('g2048', 2), /600 puntos/);
  for (const [J, k] of [[Si, 'simon'], [Fi, 'g2048']]) { const p = {}; assert.equal(J.record(p), 0); assert.equal(J.apuntaRecord(p, 7), false); assert.equal(J.apuntaRecord(p, 5), false); assert.equal(J.record(p), 7); assert.equal(J.apuntaRecord(p, 9), true); J.apuntaMedallas(p, 1, 2); J.apuntaMedallas(p, 1, 1); assert.deepEqual(p[k], { max: 9, med: { 1: 2 } }); assert.equal(J.abiertas(p), 2);
    const q = sanitize({ [k]: { max: 12, med: { 1: 99, 50: 3, 3: 'x' } } }); assert.equal(J.record(q), 12); assert.deepEqual(J.medallas(q), { 1: 3 });
    const f = fusion(null, { p: { [k]: { max: 9, med: { 1: 3 } } } }, { p: { [k]: { max: 20, med: { 1: 1, 2: 2 } } } }).p; assert.equal(J.record(f), 20); assert.deepEqual(J.medallas(f), { 1: 3, 2: 2 }); }
});
