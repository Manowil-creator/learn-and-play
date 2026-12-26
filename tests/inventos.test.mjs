import test from 'node:test';
import assert from 'node:assert/strict';
import * as I from '../js/inventos.js';
import { existsSync } from 'node:fs';
import { hasArt, artPath } from '../js/art.js';
import { ESCENAS, escena, metaDe } from '../js/inventos-escenas.js';

const banco = id => I.BANCOS.find(b => b.id === id);
test('hay ocho bancos de ocho máquinas con identificadores únicos', () => {
  assert.equal(I.BANCOS.length, 8); assert.ok(I.BANCOS.every(b => b.niveles.length === 8 && hasArt(b.ic))); assert.equal(new Set(I.NIVELES.map(x => x.id)).size, 64);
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

const hay = s => existsSync(new URL('../' + artPath(s), import.meta.url));
test('cada máquina tiene una meta propia, lo que pasa al lograrla y su dibujo', () => {
  const l = I.NIVELES.filter(v => v.banco !== 'linea'); assert.equal(l.length, 56);
  for (const v of l) { assert.ok(v.meta && v.si && hay(v.ic), v.id); assert.ok(v.meta.length <= 40, v.meta); }
  assert.equal(new Set(l.map(v => v.meta)).size, 56);
  for (const v of l) if (['giro', 'palanca', 'circuito'].includes(v.banco)) { assert.notEqual(escena(v.id), escena(v.id, true)); for (const [d] of ESCENAS[v.id][1]) if (d[0] !== '<') assert.ok(hay(d), d); }
  for (const v of banco('loca').niveles) assert.match(metaDe(v.id), /class="no".*class="si"/s);
});
test('los circuitos de siempre no cambian al añadir bancos', () => { assert.deepEqual(banco('circuito').niveles.map(v => v.s), [201, 202, 203, 204, 205, 206, 207, 208]); });
test('grúas: toda carga se puede subir, y con una sola polea y un metro no basta', () => {
  for (const v of banco('grua').niveles) for (const c of v.cargas) { const s = I.solGrua(v, c); assert.ok(s && hay(c.c), c.n); assert.equal(I.sube(c, ...s), c.h); assert.ok(s[1] <= v.cuerda && s[0] <= v.poleas); assert.notEqual(I.sube(c, 1, 1), c.h); }
  assert.equal(I.sube({ w: 6, f: 2 }, 2, 4), -1); assert.equal(I.sube({ w: 6, f: 2 }, 3, 6), 2);
});
test('averías: todas tienen arreglo, ninguna empieza arreglada y el cable pelado hace cortocircuito', () => {
  for (const v of banco('averia').niveles) { const l = I.arreglos(v), inter = I.interDe(v); assert.ok(l.length, v.id); assert.ok(l.every(s => I.arreglada(v, s.pu, s.inter))); assert.ok(!I.arreglada(v, {}, inter), v.id); assert.ok(v.obj.every(o => I.OBJETOS[o] && hay(o))); assert.ok(v.filas.every(f => !I.aparato(f) || hay(I.aparato(f).c))); }
  const v = banco('averia').niveles[2]; assert.ok(I.enciende(v, { '1-0': 'own:cuerda' }, {}).corto); assert.match(I.AVISO, /avisa a un adulto/); assert.ok(I.enciende(v, { '0-0': 'own:cable' }, {}).corto); assert.ok(I.enciende(v, { '0-0': 'own:cable', '1-0': 'own:cable' }, {}).corto); assert.ok(!I.enciende(v, { '0-0': 'own:cable', '1-0': 'own:cinta' }, {}).corto); assert.ok(!I.arreglada(v, { '0-0': 'own:cuerda', '1-0': 'own:cinta' }, {}));
});
test('electrónica: todos los chips tienen solución y se comprueban todos los casos', () => {
  for (const v of banco('cerebro').niveles) { const l = I.chips(v); assert.ok(l.length, v.id); assert.equal(I.casos(v).length, 2 ** v.sens.length); assert.ok(l.every(q => I.entero(v, q))); assert.ok(v.sens.every(s => hay(I.SENSORES[s][1])) && hay(v.sal[0])); }
  const v = banco('cerebro').niveles[2]; assert.deepEqual(I.falla(v, { a: 'noche', y: 'O', b: 'gente' }), { noche: true, gente: false }); assert.equal(I.falla(v, { a: 'gente', y: 'Y', b: 'noche' }), null);
});
