import test from 'node:test';
import assert from 'node:assert/strict';
import * as I from '../js/inventos.js';
import { hasArt } from '../js/art.js';

const banco = id => I.BANCOS.find(b => b.id === id);
test('hay cinco bancos de ocho máquinas con identificadores únicos', () => {
  assert.equal(I.BANCOS.length, 5); assert.ok(I.BANCOS.every(b => b.niveles.length === 8 && hasArt(b.ic))); assert.equal(new Set(I.NIVELES.map(x => x.id)).size, 40);
});
test('engranajes: el primer nivel se resuelve con una rueda, todos tienen solución y ninguno está ya resuelto', () => {
  for (const v of banco('giro').niveles) { const s = I.solucionesGiro(v); assert.ok(s.length, v.id); assert.ok(!I.funciona(v, {}), v.id); }
  const g = I.gira(banco('giro').niveles[0], { 1: 2 }); assert.deepEqual(g.dir, [1, -1, 1]);
});
test('engranajes: tres ruedas en corro se bloquean y dos demasiado juntas chocan', () => {
  assert.equal(I.gira({ ejes: [[0, 0, 2], [4, 0, 2], [2, Math.sqrt(12), 2]] }).traba, true);
  assert.deepEqual(I.gira({ ejes: [[0, 0, 3], [4, 0, 3]] }).choca, [0, 1]);
});
test('balancín: peso por distancia, y todos los niveles se equilibran usando todas las cajas', () => {
  assert.equal(I.fuerza({ '-2': 6, 4: 3 }), 0);
  for (const v of banco('palanca').niveles) { const s = I.solPalanca(v); assert.ok(s, v.id); assert.equal(I.fuerza(v.fijos) + I.fuerza(s), 0); assert.deepEqual(Object.values(s).sort(), [...v.pesos].sort()); if (!v.dos) assert.ok(Object.keys(s).every(p => p > 0)); }
});
test('circuitos: la solución enciende todo, el principio no, y el interruptor abierto corta la corriente', () => {
  for (const v of banco('circuito').niveles) { const P = I.hazCircuito(v); assert.ok(I.luce(P, P.sol), v.id); assert.ok(!I.luce(P, P.g), v.id); assert.equal(P.t.filter(x => x?.q === 'l').length, v.luces); assert.equal(I.luce(P, P.sol, false), !v.llave); assert.equal(I.malPuesta(P, P.sol), -1); assert.deepEqual(P, I.hazCircuito(v)); }
});
test('máquina loca: hacen falta todas las piezas', () => {
  for (const v of banco('loca').niveles) { const M = I.lee(v.m); assert.equal(M.c.length, 48); const s = I.resuelve(M, v.q, {}, 4000); assert.ok(s, v.id); assert.equal(I.suelta(M, s).fin, 'cesta'); assert.equal(Object.keys(s).length, Object.values(v.q).reduce((a, b) => a + b), v.id); }
});
test('máquina loca: la bola siempre termina, también dando vueltas o al caerse', () => {
  assert.equal(I.suelta(I.lee('P./../C.')).fin, 'cesta'); assert.equal(I.suelta(I.lee('P./.C')).fin, 'fuera'); assert.equal(I.suelta(I.lee('P./#C')).fin, 'parada'); assert.equal(I.suelta(I.lee('P./../T./.C')).fin, 'bucle');
  const r = I.azar(3); for (let k = 0; k < 3000; k++) { const c = Array.from({ length: 48 }, () => '...#RL<>T'[Math.floor(r() * 9)]); c[0] = 'P'; c[47] = 'C'; assert.ok(['cesta', 'fuera', 'parada', 'bucle'].includes(I.suelta({ w: 6, h: 8, c }).fin)); }
});
test('línea del tiempo: años distintos, dibujos que existen y cosas sin repetir en cada nivel', () => {
  const l = Object.values(I.COSAS); assert.equal(new Set(l.map(x => x[2])).size, l.length); for (const x of l) assert.ok(hasArt(x[1]), x[1]);
  for (const v of banco('linea').niveles) { const t = [...v.pon, ...v.van]; assert.equal(new Set(t).size, t.length); assert.ok(t.every(x => I.COSAS[x])); }
  assert.equal(I.sitio(['tren', 'web'], 'coche'), 1);
  const usadas = new Set(banco('linea').niveles.flatMap(v => [...v.pon, ...v.van])); assert.equal(usadas.size, l.length);
});
test('las máquinas inventadas se validan', () => { assert.equal(I.mia('<img>'), I.VACIA); assert.equal(I.mia(I.VACIA.replace('C', 'P')), I.VACIA); const m = I.VACIA.replace('..', '#T'); assert.equal(I.mia(m), m); });
