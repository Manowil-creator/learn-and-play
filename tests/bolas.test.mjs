// v4.78 Ordena las bolas: más colores y mapa de niveles. Un niño simulado, que a veces se equivoca, juega todos los niveles
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MUNDOS, PANTALLAS, ESPECIALES, AYUDA, PISTA, mundoDe, titulo, crea, pasan, mueve, deshaz, lleno, tapada, faltan, cerrado, acabado, atascado, resuelve, pista, topes, medallasCon, premio, reparte, medallas, abiertas, apuntaMedallas } from '../js/bolas.js';
import { REPARTOS } from '../js/bolas-niveles.js';
import { COLORES, sitios } from '../js/bolas-dibujo.js';
import { SALAS } from '../js/moto-mapa.js';
import { meta } from '../js/campeonatos.js';
import { fusion } from '../js/fusion.js';
import { sanitize } from '../js/progress.js';

const semilla = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
// Mira un solo paso: junta iguales si puede. Si se queda sin movimientos, deshace unos cuantos; a la tercera, pide pistas
function juega(n, k, torpe) {
  const q = semilla(n * 7919 + k * 31 + 1), s = crea(n, q); let v = 0, atascos = 0;
  while (!acabado(s)) {
    assert.ok(v++ < 2000, `nivel ${n} sin fin`); const l = [], un = t => t.every(b => b >> 2 === t[0] >> 2);
    s.tubos.forEach((t, a) => s.tubos.forEach((u, b) => { const m = pasan(s, a, b), ult = s.hist.at(-1); if (!m || !u.length && un(t) && s.cabe[b] <= s.cabe[a] || ult && ult.a === b && ult.b === a) return; l.push([(u.length ? un(u) ? 5 : 3 : 0) + (m === t.length ? 2 : 0) + q() * 1.5, a, b]); }));
    if (!l.length || s.hist.length > s.par * 3) { if (++atascos < 3) for (let i = 3 + Math.floor(q() * 6); i--;) deshaz(s); else for (let i = 0; i < 3 && !acabado(s); i++) { const p = pista(s); s.mov += PISTA; for (let j = p.atras; j--;) deshaz(s); assert.ok(p.va && pasan(s, ...p.va), `nivel ${n}: la pista vale`); mueve(s, ...p.va); } continue; }
    l.sort((a, b) => b[0] - a[0]); const m = q() < torpe ? l[Math.floor(q() * l.length)] : l[0]; mueve(s, m[1], m[2]);
  }
  return s;
}

test('veinte niveles en cuatro mundos, de dos a ocho colores, y cada cosa nueva tiene su aviso', () => {
  assert.equal(PANTALLAS.length, 20); assert.equal(MUNDOS.length, 4); assert.equal(SALAS.length, 4); assert.equal(PANTALLAS[0].c, 2); assert.equal(Math.max(...PANTALLAS.map(P => P.c)), 8); assert.equal(new Set(COLORES).size, 8);
  for (let m = 0; m < 4; m++) assert.ok(PANTALLAS[m * 5 + 4].c > PANTALLAS[m * 5].c, MUNDOS[m].n); assert.deepEqual([1, 5, 6, 20].map(mundoDe), [0, 0, 1, 3]);
  for (const [k, n] of Object.entries(ESPECIALES)) { assert.ok(AYUDA[n], k); assert.equal(PANTALLAS.findIndex(P => P[k]) + 1, n, k); } assert.equal(titulo(20), '8 colores');
});
test('todos los repartos guardados tienen cuatro bolas de cada color, ninguno viene hecho y todos se pueden ordenar', () => {
  REPARTOS.forEach((l, i) => { assert.equal(l.length, 12, `nivel ${i + 1}`); l.forEach(([t, par], k) => {
    const s = crea(i + 1, () => (k + .5) / 12), n = {}; assert.equal(s.par, par); s.tubos.flat().forEach(b => n[b >> 2] = (n[b >> 2] || 0) + 1); assert.deepEqual(Object.values(n), Array(PANTALLAS[i].c).fill(4)); assert.equal(new Set(s.tubos.flat()).size, PANTALLAS[i].c * 4); assert.ok(!s.tubos.some(lleno), t);
    const r = resuelve(s); assert.ok(r, t); for (const [a, b] of r) while (pasan(s, a, b)) mueve(s, a, b); assert.ok(acabado(s), t); assert.ok(r.length >= par - 1 && r.length <= par * 1.4 + 2, `${t}: ${r.length} de ${par}`); }); });
});
test('el niño simulado los acaba todos; la mayoría de las veces con dos medallas o más', () => {
  for (let n = 1; n <= 20; n++) { const l = Array.from({ length: 30 }, (_, k) => { const s = juega(n, k, .15); return medallasCon(s, s.mov); }); assert.ok(l.filter(m => m >= 2).length >= 18, `nivel ${n}: ${l}`); assert.ok(l.filter(m => m === 3).length >= 5, `nivel ${n}: ${l}`); }
  const s = crea(4), [tres, dos] = topes(s); assert.ok(s.par < tres && tres < dos); assert.deepEqual([tres, tres + 1, dos, dos + 1, 999].map(m => medallasCon(s, m)), [3, 2, 2, 1, 1]); assert.equal(premio(s, 1), 5); assert.equal(premio(s, 999), 3);
});
test('reglas: pasan todas las iguales que caben, el tubo corto admite dos, el candado se abre al completar y deshacer lo devuelve', () => {
  const s = crea(1); s.tubos = [[0, 4, 5], [6, 7], [1, 2, 3], []]; s.cabe = [4, 4, 4, 2]; s.cierre = null; assert.equal(pasan(s, 0, 1), 2); assert.equal(pasan(s, 0, 2), 0); assert.equal(pasan(s, 2, 3), 2); assert.equal(pasan(s, 3, 0), 0);
  s.cierre = { i: 3, k: 1 }; assert.ok(cerrado(s, 3)); assert.equal(pasan(s, 2, 3), 0); const antes = JSON.stringify(s.tubos); mueve(s, 0, 1); assert.ok(lleno(s.tubos[1])); assert.equal(faltan(s), 0); assert.ok(!cerrado(s, 3)); assert.equal(pasan(s, 1, 3), 0); assert.equal(s.mov, 1); deshaz(s); assert.equal(s.mov, 0); assert.ok(cerrado(s, 3)); assert.deepEqual(s.tubos.map(t => t.map(b => b >> 2)), JSON.parse(antes).map(t => t.map(b => b >> 2))); assert.equal(deshaz(s), null);
});
test('bolas tapadas: se ve la de arriba, se descubre la siguiente y lo visto no se vuelve a tapar', () => {
  const s = crea(6), t = s.tubos[0], v = s.tubos.findIndex(x => !x.length), sub = t.at(-2); assert.ok(!tapada(s, t.at(-1))); assert.ok(t.slice(0, -1).every(b => tapada(s, b))); mueve(s, 0, v); assert.ok(!tapada(s, sub)); deshaz(s); assert.ok(!tapada(s, sub));
});
test('sin salida se avisa, y la pista vuelve atrás hasta donde se puede', () => {
  let vistos = 0; for (let k = 0; k < 400 && vistos < 5; k++) { const q = semilla(k * 97 + 5), s = crea(12, q); while (!atascado(s) && !acabado(s) && s.hist.length < 200) { const l = []; s.tubos.forEach((_, a) => s.tubos.forEach((_, b) => pasan(s, a, b) && l.push([a, b]))); mueve(s, ...l[Math.floor(q() * l.length)]); } if (!atascado(s)) continue; vistos++; const p = pista(s); assert.ok(p.atras > 0 && p.va); for (let i = p.atras; i--;) deshaz(s); assert.ok(pasan(s, ...p.va)); } assert.equal(vistos, 5);
});
test('los tubos caben, no se pisan, dejan sitio a los botones y se pueden tocar, de pie y tumbado', () => {
  for (const [w, h] of [[568, 320], [844, 390], [390, 844], [360, 640], [1024, 768]]) for (let n = 1; n <= 20; n++) { const s = crea(n), g = sitios(w, h, 1, s.cabe, true), D = `${w}x${h}, nivel ${n}`; assert.equal(g.T.length, s.cabe.length); assert.ok(g.tw + g.gap >= 40, `${D}: ${g.tw + g.gap}`);
    g.T.forEach((t, i) => { assert.ok(t.x - g.tw / 2 >= (w > h ? 130 : 0) && t.x + g.tw / 2 <= w, D); assert.ok(t.y0 - g.b * .9 >= 40 && t.base <= h - (w > h ? 8 : 76), `${D}: ${t.y0} ${t.base}`); g.T.slice(0, i).forEach(o => assert.ok(Math.abs(o.x - t.x) >= g.tw + g.gap - .01 || Math.abs(o.base - t.base) > g.b * 5, D)); }); }
  assert.equal(reparte(3, 700, 300, 60).f, 1); assert.equal(reparte(10, 380, 700, 60).f, 2);
});
test('los campeonatos mantienen sus metas y las medallas se guardan por niño y se juntan entre aparatos', () => {
  assert.match(meta('sort', 6), /14 movimientos/); const p = {}; assert.equal(abiertas(p), 1); apuntaMedallas(p, 1, 1); assert.equal(abiertas(p), 2); apuntaMedallas(p, 1, 3); apuntaMedallas(p, 1, 2); assert.deepEqual(medallas(p), { 1: 3 });
  assert.deepEqual(medallas(sanitize({ bolas: { med: { 1: 99, 2: 2, 50: 3, 3: 'x' } } })), { 1: 3, 2: 2 });
  assert.deepEqual(medallas(fusion(null, { p: { bolas: { med: { 1: 3 } } } }, { p: { bolas: { med: { 1: 1, 2: 2 } } } }).p), { 1: 3, 2: 2 });
});
