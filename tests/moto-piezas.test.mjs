// Motos distintas (v4.87): cada una buena para algo, mejoras que no caben todas y piezas que solo cambian el aspecto
import test from 'node:test'; import assert from 'node:assert/strict';
import { newMoto, stepMoto, tramoEn, barras, CARACTER, PIDE, MUNDOS, MEJORADO, HUECOS } from '../js/moto.js';
import { mandos } from '../js/moto-rivales.js';
import { lee, compra, pon, saldo, monta, usados, mejoras, montada, vestida, deMoto, compraMejora, nivelMejora, MODELOS, MEJORAS, PIEZAS, TIENDAS } from '../js/moto-prendas.js';
import { limpiaPiel, motoDe } from '../js/moto-linea.js';
import { DETRAS, DELANTE, LLANTA, NUEVAS } from '../js/moto-piezas.js';
import { fusion } from '../js/fusion.js';

const TODAS = MEJORAS.flatMap(m => [1, 2, 3].map(k => `mejora:${m.id}${k}`)), rico = (o = {}) => lee({ gan: 1e5, tiene: [...TODAS, 'modelo:tiburon', 'modelo:canguro'], ...o });
// turbo: lo gasta en cuanto tiene, lejos de las rampas
const corre = (n, mej, turbo = true) => { const s = newMoto(n, mej), r = { s, ritmo: turbo ? 2 : 1, malo: false, pinta: -1 }; for (let t = 0; t < 150 && !s.over; t += 1 / 60) { const I = mandos(r, s.x), k = tramoEn(s.x); if (turbo && !s.air && s.turbo > 25 && !s.zona && k.r - s.x > 500 && s.rel < .3) I.turbo = true; stepMoto(s, I, 1 / 60); } return s; };

test('en cada mundo gana una moto distinta, y con todas se puede pasar sin caerse', () => {
  const P = { valle: [5, 9, 13], nieve: [6, 10, 14], desierto: [3, 7, 11], noche: [4, 8, 12] }, mejor = {};
  for (const [w, l] of Object.entries(P)) { const t = Object.keys(CARACTER).map(modelo => [l.reduce((s, n) => s + corre(n, { modelo }).t, 0) / l.length, modelo]).sort((a, b) => a[0] - b[0]); mejor[w] = t[0][1]; assert.ok(t.at(-1)[0] < t[0][0] * 1.12, `${w}: ${t.map(x => x[1] + ' ' + x[0].toFixed(1))}`); }
  assert.equal(mejor.nieve, 'tiburon'); assert.equal(mejor.desierto, 'canguro'); assert.ok(new Set(Object.values(mejor)).size >= 3, JSON.stringify(mejor));
  for (const modelo of Object.keys(CARACTER)) for (const n of [1, 2, 3, 4, 7, 16, 19]) for (const m of [{}, { tam: 'gra', muelles: 3, turbo: 3 }, { tam: 'peq', ruedas: 3, iman: 3 }]) { const s = corre(n, { modelo, ...m }, false); assert.ok(s.ganada && !s.hits, `${modelo} ${JSON.stringify(m)} en ${n}: ${s.reason}`); }
});
test('nada es todo positivo: cada moto, cada rueda y cada mejora baja alguna barra', () => {
  const base = barras({}), baja = o => Object.entries(barras(o)).some(([k, v]) => v < base[k] - .01), sube = o => Object.entries(barras(o)).some(([k, v]) => v > base[k] + .01);
  for (const m of Object.keys(CARACTER)) if (m !== 'cross') { assert.ok(baja({ modelo: m }), m); assert.ok(sube({ modelo: m }), m); }
  for (const t of ['peq', 'gra']) assert.ok(baja({ tam: t }) && sube({ tam: t }), t); for (const k of ['motor', 'turbo', 'ruedas', 'iman']) assert.ok(baja({ [k]: 3 }), k);
  for (const m of MUNDOS) assert.ok(PIDE[m.id][0] in base); assert.deepEqual(Object.keys(CARACTER).sort(), MODELOS.map(m => m.id).sort()); assert.ok(MODELOS.every(m => m.que));
});
test('en una moto caben seis niveles: se ponen, se quitan y lo comprado no se pierde', () => {
  const g = rico(); assert.equal(usados(mejoras(g)), HUECOS); assert.equal(monta(g, 'iman', 1), false); const d = saldo(g);
  for (const m of MEJORAS) while (monta(g, m.id, -1)); assert.equal(usados(mejoras(g)), 0); for (let i = 0; i < 3; i++) assert.ok(monta(g, 'iman', 1)); assert.equal(monta(g, 'iman', 1), false); assert.equal(monta(g, '__proto__', 1), false);
  assert.equal(nivelMejora(g, 'motor'), 3); assert.equal(saldo(g), d); assert.deepEqual(lee(JSON.parse(JSON.stringify(g))), g);
  const p = lee({ gan: 1000 }); assert.equal(monta(p, 'motor', 1), false); compraMejora(p, 'motor'); assert.equal(mejoras(p).motor, 1); // recién comprada, puesta
  const malo = lee({ tiene: TODAS, puesto: { mej: { motor: 99, turbo: 99, ruedas: -4, iman: 'x' } } }); assert.deepEqual(mejoras(malo), { ...MEJORADO, motor: 3, turbo: 3 });
});
test('cada moto se queda como la dejas, y el casco es del piloto', () => {
  const g = rico(); assert.ok(compra(g, 'rueda', 'gra') && compra(g, 'estela', 'barro') && compra(g, 'atras', 'alas')); while (monta(g, 'turbo', -1)); const cross = JSON.parse(JSON.stringify(deMoto(g, 'cross')));
  assert.ok(pon(g, 'modelo', 'tiburon')); assert.equal(g.puesto.estela, 'fuego'); assert.equal(g.puesto.rueda, 'nor'); assert.equal(mejoras(g).ruedas, 2, 'sale con lo suyo puesto'); assert.ok(compra(g, 'casco', 'gato')); pon(g, 'color', 'rojo');
  assert.equal(pon(g, 'modelo', 'cohete'), false); assert.ok(pon(g, 'modelo', 'cross')); assert.deepEqual(deMoto(g, 'cross'), cross); assert.equal(g.puesto.casco, 'gato'); assert.ok(!('cross' in g.motos) && 'tiburon' in g.motos);
  assert.deepEqual(lee(JSON.parse(JSON.stringify(g))), g); assert.deepEqual(montada(g), { ...mejoras(g), tam: 'gra', modelo: 'cross' });
  const a = JSON.parse(JSON.stringify(g)), b = JSON.parse(JSON.stringify(g)); a.motos.tiburon.mej = { ...MEJORADO, iman: 3 }; b.motos.tiburon.mej = { ...MEJORADO, motor: 3, turbo: 3 }; const u = lee(fusion({ p: {}, moto: g }, { p: {}, moto: a }, { p: {}, moto: b }).moto); assert.ok(usados(u.motos.tiburon.mej) <= HUECOS && [3, 6].includes(usados(u.motos.tiburon.mej)));
  assert.deepEqual(lee({ motos: { __proto__: 1, cohete: {}, x: 3 } }).motos, {});
});
test('las piezas solo cambian el aspecto, tienen su dibujo y viajan limpias a los demás', () => {
  const g = rico(), antes = montada(g); for (const [t, l] of Object.entries(PIEZAS)) { assert.equal(l[0].precio, 0); assert.ok(compra(g, t, l.at(-1).id)); assert.equal(vestida(g)[t], l.at(-1).id); } assert.deepEqual(montada(g), antes);
  for (const [l, D] of [[PIEZAS.atras, DETRAS], [PIEZAS.frente, DELANTE], [PIEZAS.llanta, LLANTA]]) assert.deepEqual(l.slice(1).map(x => x.id).sort(), Object.keys(D).sort()); assert.ok(NUEVAS.canguro && NUEVAS.bufalo);
  for (const l of Object.values(TIENDAS)) assert.equal(new Set(l.map(x => x.id)).size, l.length);
  const p = limpiaPiel({ ...g.puesto, atras: '__proto__', mej: { motor: 3, turbo: 3, ruedas: 3, muelles: 9, iman: 3 } }); assert.equal(p.atras, 'nada'); assert.equal(p.estela, 'arcoiris'); assert.equal(usados(p.mej), HUECOS);
  assert.deepEqual(motoDe({ ...p, modelo: 'tiburon' }, false), { tam: 'nor', modelo: 'tiburon' });
});
