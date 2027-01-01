// v4.77 Memoria: más animales y tableros que crecen. Un niño simulado, con mejor o peor memoria, juega todos los tableros
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { MUNDOS, PANTALLAS, ESPECIALES, AYUDA, mundoDe, titulo, topes, medallasCon, premio, crea, toca, tapa, acabado, ayuda, reparte, medallas, abiertas, apuntaMedallas } from '../js/memoria.js';
import { PRADOS } from '../js/moto-mapa.js';
import { meta } from '../js/campeonatos.js';
import { huellaVoz, partir } from '../js/habla.js';
import { leeIndice } from '../js/speech.js';
import { fusion } from '../js/fusion.js';
import { sanitize } from '../js/progress.js';

const semilla = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
// m: si se acuerda de una carta al verla; d: lo que olvida en cada toque
function juega(n, m, d, k) {
  const q = semilla(k * 7919 + n * 31 + 1), S = crea(n, { azar: q }), mem = new Map(), ve = c => { if (q() < m) mem.set(c.sitio, c.id); }; let v = 0;
  while (!acabado(S)) {
    assert.ok(v++ < 2000, `tablero ${n} sin fin`); for (const s of [...mem.keys()]) if (q() < d) mem.delete(s);
    const libre = S.cartas.filter(c => !c.hecha && !c.vista), sabe = id => libre.filter(c => mem.get(c.sitio) === id); let c;
    if (S.abiertas.length) c = sabe(S.abiertas[0].id)[0]; else { const id = [...new Set(mem.values())].find(id => sabe(id).length >= S.P.k); c = id && sabe(id)[0]; }
    if (!c) { const nuevas = libre.filter(c => !mem.has(c.sitio)), l = nuevas.length ? nuevas : libre; c = l[Math.floor(q() * l.length)]; }
    const r = toca(S, c); assert.ok(r); if (r === 'lupa') { S.cartas.forEach(x => { if (!x.hecha && q() < .45) ve(x); }); continue; } ve(c);
    if (r === 'falla') { tapa(S, q); if (ayuda(S)) S.cartas.forEach(x => { if (!x.hecha && q() < .45) ve(x); }); }
  }
  return S.intentos;
}
const mediana = (n, m, d) => Array.from({ length: 41 }, (_, k) => juega(n, m, d, k + 1)).sort((a, b) => a - b)[20];

test('veinte tableros en cuatro mundos: crecen dentro de cada mundo y cada cosa nueva tiene su aviso', () => {
  const cartas = PANTALLAS.map(P => P.g * P.k); assert.equal(cartas.length, 20); assert.equal(cartas[0], 6); assert.equal(Math.max(...cartas), 24);
  for (let m = 0; m < 4; m++) assert.ok(cartas[m * 5 + 4] > cartas[m * 5], MUNDOS[m].n); assert.deepEqual([1, 5, 6, 20].map(mundoDe), [0, 0, 1, 3]); assert.equal(PRADOS.length, 4);
  for (const [k, n] of Object.entries(ESPECIALES)) { assert.ok(AYUDA[n], k); assert.equal(PANTALLAS.findIndex(P => k === 'trio' ? P.k === 3 : P[k]) + 1, n, k); }
  assert.equal(titulo(1), '3 parejas'); assert.equal(titulo(11), '6 parejas con sombras'); assert.equal(titulo(20), '8 tríos');
});
test('más de treinta animales, con su dibujo; los que se dicen en voz alta están grabados y hay de sobra en cada mundo', () => {
  const todos = MUNDOS.flatMap(m => m.l), voces = leeIndice(JSON.parse(readFileSync(new URL('../voces/indice.json', import.meta.url), 'utf8'))); assert.ok(new Set(todos.map(a => a.id)).size >= 30);
  for (const a of todos) { assert.ok(existsSync(new URL(`../assets/fluent/${a.art}.svg`, import.meta.url)), a.art); assert.equal(partir(a.id, true).every(p => voces.has(huellaVoz('emma', p.entera))), a.voz, a.id); }
  MUNDOS.forEach((m, i) => { assert.equal(new Set(m.l.map(a => a.id)).size, m.l.length); assert.ok(m.l.length >= Math.max(...PANTALLAS.slice(i * 5, i * 5 + 5).map(P => P.g)), m.n); });
});
test('cada tablero reparte grupos completos, con una sombra por pareja cuando toca, y no repite animales si puede', () => {
  for (let n = 1; n <= 20; n++) { const s = crea(n), P = s.P, g = {}; s.cartas.forEach(c => { if (!c.lupa) (g[c.id] = g[c.id] || []).push(c); }); assert.equal(Object.keys(g).length, P.g); for (const l of Object.values(g)) { assert.equal(l.length, P.k); assert.equal(l.filter(c => c.sombra).length, P.sombra ? 1 : 0); }
    assert.equal(s.cartas.filter(c => c.lupa).length, P.lupa || 0); assert.deepEqual(s.cartas.map(c => c.sitio), s.cartas.map((_, i) => i)); }
  const a = crea(1).cartas.map(c => c.id), b = crea(1, { antes: a }).cartas.map(c => c.id); assert.ok(!b.some(x => a.includes(x)));
});
test('con buena memoria se consiguen las tres medallas; con poca se acaba igual, y nadie se eterniza', () => {
  for (let n = 1; n <= 20; n++) { const [tres, dos] = topes(n); assert.ok(mediana(n, .95, .02) <= tres, `tablero ${n}, buena`); assert.ok(mediana(n, .75, .08) <= dos, `tablero ${n}, normal: ${mediana(n, .75, .08)}`); assert.ok(mediana(n, .5, .2) <= dos * 2.6, `tablero ${n}, floja: ${mediana(n, .5, .2)}`); assert.ok(tres > PANTALLAS[n - 1].g && dos > tres); }
  assert.deepEqual([1, 6, 7, 8, 9, 99].map(i => medallasCon(1, i)), [3, 3, 2, 2, 1, 1]); assert.equal(premio(1, 3), 3); assert.equal(premio(5, 9), 5); assert.equal(premio(5, 99), 3);
});
test('tocar: dos distintas se tapan, los tríos piden tres y la lupa no cuenta como intento', () => {
  const s = crea(4), l = s.cartas.filter(c => !c.lupa), a = l[0], b = l.find(c => c.id === a.id && c !== a), x = l.find(c => c.id !== a.id), lupa = s.cartas.find(c => c.lupa);
  assert.equal(toca(s, a), 'abre'); assert.equal(toca(s, a), ''); assert.equal(toca(s, lupa), 'lupa'); assert.equal(s.intentos, 0); assert.equal(toca(s, x), 'falla'); assert.equal(toca(s, b), ''); tapa(s); assert.ok(!a.vista && !x.vista); toca(s, a); assert.equal(toca(s, b), 'grupo'); assert.equal(s.intentos, 2);
  const t = crea(16), [p, q, r] = t.cartas.filter(c => c.id === t.cartas[0].id); assert.equal(toca(t, p), 'abre'); assert.equal(toca(t, q), 'abre'); assert.equal(toca(t, r), 'grupo'); assert.equal(t.intentos, 1);
});
test('el mapache cambia dos cartas tapadas y distintas cada cuatro fallos, y cada sitio sigue teniendo una', () => {
  const s = crea(6); for (let f = 1; f <= 8; f++) { const a = s.cartas[0], x = s.cartas.find(c => c.id !== a.id); toca(s, a); toca(s, x); const antes = s.cartas.map(c => c.sitio), r = tapa(s); assert.equal(!!r, f % 4 === 0, `fallo ${f}`); if (r) { assert.notEqual(r[0].id, r[1].id); assert.equal(s.cartas.filter((c, i) => c.sitio !== antes[i]).length, 2); } assert.equal(new Set(s.cartas.map(c => c.sitio)).size, s.cartas.length); }
});
test('las cartas caben, no se pisan y se pueden tocar, de pie y tumbado', () => {
  for (const [w, h] of [[568, 254], [844, 324], [390, 778], [360, 574], [1024, 700]]) for (let n = 1; n <= 20; n++) { const k = crea(n).cartas.length, r = reparte(k, w, h, k > 16 ? 8 : 12); assert.equal(r.sitios.length, k); assert.ok(r.w >= 44, `${w}x${h}, tablero ${n}: ${r.w}`);
    r.sitios.forEach(([x, y], i) => { assert.ok(x >= 0 && y >= 0 && x + r.w <= w && y + r.h <= h); r.sitios.slice(0, i).forEach(([a, b]) => assert.ok(Math.abs(a - x) >= r.w || Math.abs(b - y) >= r.h)); }); }
});
test('los campeonatos mantienen sus metas y las medallas se guardan por niño y se juntan entre aparatos', () => {
  assert.match(meta('memory', 5), /6 parejas en 10 movimientos/); const p = {}; assert.equal(abiertas(p), 1); apuntaMedallas(p, 1, 1); assert.equal(abiertas(p), 2); apuntaMedallas(p, 1, 3); apuntaMedallas(p, 1, 2); assert.deepEqual(medallas(p), { 1: 3 });
  assert.deepEqual(medallas(sanitize({ memoria: { med: { 1: 99, 2: 2, 50: 3, 3: 'x' } } })), { 1: 3, 2: 2 });
  assert.deepEqual(medallas(fusion(null, { p: { memoria: { med: { 1: 3 } } } }, { p: { memoria: { med: { 1: 1, 2: 2 } } } }).p), { 1: 3, 2: 2 });
});
