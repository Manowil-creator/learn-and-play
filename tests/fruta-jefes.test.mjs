// v4.74: los jefes de Corta la fruta se pueden vencer, se entienden y perdonan; los filos se ganan y no se pierden
import test from 'node:test';
import assert from 'node:assert/strict';
import { creaJefe, avanzaJefe, cuentaFruta, pega, esJefe, bombaDe, RONDAS } from '../js/fruta-jefes.js';
import { PANTALLAS, MUNDOS, POR_MUNDO, JEFES, clave, titulo, marcador, FILOS, filos, filoDe, ponFilo, vencidos, medallas, apuntaMedallas, apuntaRecord, record, suma } from '../js/frutas.js';
import { fusion } from '../js/fusion.js';
import { sanitize } from '../js/progress.js';

const semilla = s => () => (s = (s * 16807) % 2147483647) / 2147483647, ULTIMAS = [5, 10, 15, 20];
// Un niño simulado: corta cada fruta con probabilidad p, cada bomba con probabilidad b, y pega al jefe unas v veces por segundo
function juega(n, { p = .6, b = .05, v = 3, fallos = 0, s = 1, max = 180 } = {}) {
  const q = semilla(s * 7919 + n), j = creaJefe(n, fallos), vuelo = []; let t = 0, vidas = 3, pego = 0, mareos = 0;
  while (t < max && vidas > 0) {
    t += 1 / 60; for (const l of avanzaJefe(j, 1 / 60, q)) vuelo.push({ ...l, t: t + .5 + q() * .7 + l.duro * .35 });
    for (let i = vuelo.length - 1; i >= 0; i--) if (vuelo[i].t <= t) { const [l] = vuelo.splice(i, 1); if (l.e === 'bomba') { if (q() < b) vidas--; } else if (q() < p && cuentaFruta(j)) { mareos++; vuelo.length = 0; break; } }
    if (j.fase === 'mareado' && (pego += v / 60) >= 1) { pego = 0; if (bombaDe(j) && q() < b * 2) { j.orbita = false; vidas--; } const r = pega(j); if (r === 'vence') return { gana: true, t, vidas, mareos }; }
  }
  return { gana: false, t, vidas, mareos };
}
test('cada mercado acaba en un jefe distinto, y la meta lo dice', () => {
  assert.deepEqual(PANTALLAS.map((_, i) => i + 1).filter(esJefe), ULTIMAS); assert.equal(ULTIMAS.length, MUNDOS.length); assert.ok(ULTIMAS.every(n => n % POR_MUNDO === 0));
  assert.equal(new Set(ULTIMAS.map(n => clave(PANTALLAS[n - 1]))).size, Object.keys(JEFES).length);
  assert.equal(titulo(PANTALLAS[4]), 'Vence a Don Sandión'); assert.equal(marcador(PANTALLAS[4], {}), 'Don Sandión'); assert.equal(titulo(PANTALLAS[19]), 'Vence a la Reina Pitaya');
});
test('un niño de seis años los vence casi siempre, en menos de dos minutos, y cada uno cuesta más', () => {
  const tiempos = ULTIMAS.map((n, k) => { let gana = 0, t = 0; for (let s = 1; s <= 120; s++) { const r = juega(n, { s }); if (r.gana) { gana++; t += r.t; } } assert.ok(gana >= (k < 2 ? 90 : 70), `${n}: ${gana} de 120`); t /= gana; assert.ok(t > 15 && t < 100, `${n}: ${t.toFixed(0)} s`); return t; });
  assert.ok(tiempos[3] > tiempos[0]);
});
test('si se falla, se pone más fácil', () => {
  for (const n of ULTIMAS) { const de = fallos => { let g = 0; for (let s = 1; s <= 150; s++) g += juega(n, { s, fallos, b: .12 }).gana; return g; }; assert.ok(de(6) >= de(0), `${n}`); assert.ok(creaJefe(n, 6).pide < creaJefe(n).pide); }
});
test('solo se le puede cortar mareado, cada pasada cuenta una vez y hacen falta tres mareos', () => {
  const j = creaJefe(5), q = semilla(3); assert.equal(pega(j), null); while (j.fase === 'llega') avanzaJefe(j, 1 / 60, q); assert.equal(pega(j), 'escudo'); assert.equal(pega(j), null); assert.equal(j.vida, j.max);
  let vueltas = 0, fin = ''; while (fin !== 'vence' && vueltas++ < 9) { while (!cuentaFruta(j)); assert.equal(j.fase, 'mareado'); do { fin = pega(j) || fin; assert.equal(pega(j), null); avanzaJefe(j, .2, q); } while (j.fase === 'mareado'); }
  assert.equal(vueltas, RONDAS); assert.equal(j.vida, 0);
  const k = creaJefe(10); while (k.fase === 'llega') avanzaJefe(k, 1 / 60, q); while (!cuentaFruta(k)); for (let i = 0; i < 300; i++) avanzaJefe(k, 1 / 60, q); assert.equal(k.fase, 'ataca'); assert.equal(k.ronda, 0); // se le pasa el mareo
});
test('la bomba de la reina sale desde el segundo mareo, y no si se ha fallado mucho', () => {
  const con = (fallos, ronda) => { const j = creaJefe(20, fallos); j.fase = 'ataca'; j.ronda = ronda; while (!cuentaFruta(j)); return !!bombaDe(j); };
  assert.deepEqual([con(0, 0), con(0, 1), con(2, 1)], [false, true, false]);
});
test('lo que lanza cae dentro de la pantalla y nunca empieza con una bomba ni tira solo bombas', () => {
  for (const n of ULTIMAS) for (let s = 1; s < 30; s++) { const j = creaJefe(n), q = semilla(s * 31); j.ronda = s % 3; let primero = true;
    for (let i = 0; i < 1800; i++) { const l = avanzaJefe(j, 1 / 60, q); assert.ok(j.x > .15 && j.x < .85 && j.y < .6); if (!l.length) continue; if (primero) assert.ok(l.every(x => x.e !== 'bomba')); primero = false; assert.ok(l.filter(x => x.e === 'bomba').length <= 1 && l.length >= 2); for (const x of l) { const fin = x.x + x.vx * 1.5; assert.ok(fin > .05 && fin < .95, `${fin}`); } } }
});
test('los filos: por medallas o por jefe, se eligen, y el récord, las medallas y la unión los respetan', () => {
  assert.equal(new Set(FILOS.map(f => f.id)).size, 11); assert.equal(Math.max(...FILOS.map(f => f.m || 0)), PANTALLAS.length * 3);
  const p = {}; assert.equal(filoDe(p), ''); assert.equal(ponFilo(p, 'fuego'), false); assert.equal(apuntaMedallas(p, 1, 3), null); assert.equal(apuntaMedallas(p, 2, 3).id, 'fuego'); assert.equal(filoDe(p), 'fuego');
  assert.equal(apuntaMedallas(p, 5, 2).id, 'sandia'); assert.deepEqual(vencidos(p), { 5: 1 }); assert.ok(ponFilo(p, '')); assert.equal(apuntaMedallas(p, 5, 3), null); apuntaRecord(p, 90, 6); assert.equal(filoDe(p), ''); assert.deepEqual(vencidos(p), { 5: 1 }); assert.equal(suma(p), 9); assert.equal(record(p).max, 90);
  // Quien pasó la pantalla 5 antes de que hubiera jefe conserva sus medallas, pero el filo del jefe hay que ganárselo
  const v = { fruta: { max: 9, ola: 1, med: { 1: 3, 2: 3, 3: 3, 4: 3, 5: 3 } } }; assert.ok(!filos(v).some(f => f.id === 'sandia')); assert.equal(filoDe(v), 'agua'); assert.equal(apuntaMedallas(v, 5, 1).id, 'sandia'); assert.equal(medallas(v)[5], 3);
  assert.equal(filoDe(sanitize(v)), 'sandia'); assert.deepEqual(vencidos(fusion(null, { p: v }, { p: { fruta: { max: 1, ola: 1, med: { 10: 1 }, jef: { 10: 1 } } } }).p), { 5: 1, 10: 1 });
  for (const f of [null, 'x', { jef: 4, filo: 7 }, { jef: { 5: 'x', 4: 1, 99: 1 }, filo: '<x>' }]) { assert.deepEqual(vencidos({ fruta: f }), {}); assert.equal(filoDe({ fruta: f }), ''); }
});
