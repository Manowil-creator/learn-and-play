// v4.72.0 «Construye tu pista»: todo lo que se puede montar se puede pasar, y lo guardado roto no rompe nada
import test from 'node:test';
import assert from 'node:assert/strict';
import { newMoto, stepMoto, tramo, tramoEn, saltosDe, metaX, cabe, mundoDe, RAMPAS, OBSTACULOS, ZONAS, MUNDOS } from '../js/moto.js';
import { mandos, nuevosRivales, correnRivales } from '../js/moto-rivales.js';
import { nuevaGrabacion, graba, repite, avanza } from '../js/moto-dos.js';
import * as P from '../js/moto-pistas.js';
import { lee, saldo } from '../js/moto-prendas.js';
import { fusion } from '../js/fusion.js';

const corre = (pista, I = null) => { const s = newMoto(pista), yo = { s, ritmo: 1, malo: false }; for (let t = 0; t < 240 && !s.over; t += 1 / 60) stepMoto(s, I || mandos(yo, s.x), 1 / 60); return s; };
const hecha = (t, m = 0) => P.paraCorrer({ n: 0, m, t }, 'x');

test('cualquier rampa con cualquier obstáculo que quepa, y con cualquier camino, se pasa sin caerse ni usar turbo', () => {
  const todos = []; for (const r of Object.keys(RAMPAS)) for (const o of Object.keys(OBSTACULOS)) if (cabe(r, o)) for (const z of ['', ...Object.keys(ZONAS)]) todos.push([r, o, z]);
  assert.ok(todos.length > 850, `${todos.length}`);
  for (let k = 0; k < todos.length; k += 8) { // de ocho en ocho y mezcladas: cada una llega detrás de otra distinta
    const t = Array.from({ length: 8 }, (_, j) => todos[(k + j * 113) % todos.length]), s = corre(hecha(t, k / 8 % 4));
    assert.ok(s.ganada && !s.hits, `${JSON.stringify(t)}: ${s.hits} caídas, ${s.reason}`);
  }
  for (const c of todos) { const s = corre(hecha([c, c, c])); assert.ok(s.ganada && !s.hits, `${c}: ${s.hits}`); }
});
test('se corre lo que se ha montado, sin cambiar piezas, y cada rampa tiene donde elegir', () => {
  for (const r of Object.keys(RAMPAS)) { const o = Object.keys(OBSTACULOS).filter(k => cabe(r, k)); assert.ok(o.length >= 14, `${r}: ${o.length}`);
    for (const k of o) { const q = hecha([[r, k, 'baches'], ['madera', 'conos', ''], [r, k, '']], 2); newMoto(q); const s = tramo(0); assert.equal(saltosDe(q), 3); assert.equal(s.tipo, r); assert.equal(s.obst, k); assert.equal(s.zona.tipo, 'baches'); assert.equal(tramo(1).zona, null); assert.ok(!s.turbo && s.vReq < 480);
      for (const x of s.items) assert.ok(x.x - x.w / 2 > s.lip && x.x + x.w / 2 <= s.zoneEnd, `${r} ${k}`); assert.ok(metaX() > tramo(2).end); assert.equal(mundoDe(q).id, 'desierto'); } }
});
test('solo con el gas no se gana casi nunca: sigue haciendo falta equilibrio', () => {
  let gana = 0; for (let k = 0; k < 12; k++) { const p = { t: [['madera', 'conos', 'cuesta'], ['gigante', 'coche', ''], ['pared', 'lava', 'dunas']], r: 0 }; for (let j = 0; j < 3 + k % 4; j++) P.anade(p, 2 + j); if (corre(hecha(p.t, k % 4), { gas: true }).ganada) gana++; } assert.ok(gana <= 2, `${gana}`);
});
test('los rivales la acaban y el turno de dos repite la carrera exacta', () => {
  const q = hecha([['camello', 'lava', 'dunas'], ['muelle', 'autobus', 'hielo'], ['pared', 'agua', 'barro'], ['plataforma', 'conos', 'cuesta']], 3);
  const rs = nuevosRivales(q, { azar: () => .5 }); assert.ok(rs.every(r => Number.isFinite(r.ritmo) && Number.isFinite(r.fallo))); for (let t = 0; t < 200 && rs.some(r => !r.llega); t += 1 / 60) correnRivales(rs, 0, 1 / 60, t); assert.ok(rs.every(r => r.llega));
  const s = newMoto(q), g = nuevaGrabacion(q), yo = { s, ritmo: 1, malo: false }; while (!s.over) { const I = mandos(yo, s.x); graba(g, I, 1 / 50); stepMoto(s, I, 1 / 50); } newMoto(5);
  const r = repite(g, 0); for (let t = 0; r.i < g.pasos.length; t += 1 / 60) avanza(r, t); assert.equal(r.s.x, s.x); assert.equal(r.llega, s.t);
});
test('las pantallas de siempre no cambian después de correr una pista propia', () => {
  const foto = n => { newMoto(n); return JSON.stringify([...Array(saltosDe(n)).keys()].map(tramo)); }, a = [1, 2, 7].map(foto); newMoto(hecha([['madera', 'conos', ''], ['pared', 'coche', ''], ['tierra', 'agua', '']])); assert.deepEqual([1, 2, 7].map(foto), a);
});
test('montar: añadir, quitar, mover y cambiar, con sus límites; cambiar borra el récord', () => {
  const o = {}, id = P.nueva(o, 1000), p = o[id]; assert.equal(p.t.length, 3); assert.equal(P.quita(p, 0), 0); assert.equal(p.t.length, 3);
  for (let k = 0; k < 20; k++) P.anade(p, 0); assert.equal(p.t.length, P.MAX_SALTOS); for (const s of p.t) assert.ok(cabe(s[0], s[1]), s.join());
  assert.equal(P.mueve(p, 0, -1), 0); const a = p.t[0]; assert.equal(P.mueve(p, 0, 1), 1); assert.equal(p.t[1], a);
  assert.equal(P.apuntaTiempo(p, 40), false); assert.equal(P.apuntaTiempo(p, 45), false); assert.equal(p.r, 40); assert.equal(P.apuntaTiempo(p, 39.5), true); P.pon(p, 0, 2, 'dunas'); assert.equal(p.r, 0);
  P.pon(p, 0, 0, 'muelle'); P.pon(p, 0, 1, 'autobus'); assert.equal(p.t[0][1], 'autobus'); P.pon(p, 0, 0, 'plataforma'); assert.equal(p.t[0][1], 'conos'); P.pon(p, 0, 1, 'autobus'); assert.equal(p.t[0][1], 'conos');
  while (P.puedeNueva(o)) assert.ok(P.nueva(o, 1000)); assert.equal(P.nueva(o), ''); assert.equal(Object.keys(o).length, 6); assert.equal(new Set(Object.values(o).map(q => q.n)).size, 6);
  P.otroNombre(o, id); assert.equal(new Set(Object.values(o).map(q => q.n)).size, 6);
});
test('todas las piezas tienen nombre', () => {
  assert.deepEqual(Object.keys(P.N_RAMPA).sort(), Object.keys(RAMPAS).sort()); assert.deepEqual(Object.keys(P.N_OBST).sort(), Object.keys(OBSTACULOS).sort());
  assert.deepEqual(Object.keys(P.N_ZONA).sort(), ['', ...Object.keys(ZONAS)].sort()); assert.equal(P.N_MUNDO.length, MUNDOS.length);
});
test('guardado: ida y vuelta, y lo roto se tira', () => {
  const g = lee({}); const id = P.nueva(g.pistas); P.anade(g.pistas[id], 1); assert.deepEqual(lee(JSON.parse(JSON.stringify(g))), g); assert.equal(saldo(g), 0);
  const bien = ['madera', 'conos', ''], r = P.leePistas({ a: { t: [bien, bien, ['__proto__', 'x']] }, b: { t: [bien, bien, bien, ['plataforma', 'autobus', '']], n: 99, m: -4, r: 'x' }, '<b>': { t: [bien, bien, bien] }, c: null, d: 5 });
  assert.deepEqual(r, { b: { n: 11, m: 0, t: [bien, bien, bien], r: 0, c: 0 } }); for (const m of [null, [], 'x', 3]) assert.deepEqual(P.leePistas(m), {});
});
test('dos dispositivos: se juntan las pistas de los dos, y la borrada no vuelve', () => {
  const t = [['madera', 'conos', ''], ['tierra', 'agua', ''], ['doble', 'lava', '']], q = n => ({ n, m: 0, t, r: 0, c: n }), m = pistas => ({ p: {}, moto: { pistas } });
  const o = lee(fusion(m({ a: q(1), b: q(2) }), m({ a: q(1), b: q(2), c: q(3) }), m({ b: q(2), d: q(4) })).moto).pistas; assert.deepEqual(Object.keys(o).sort(), ['b', 'c', 'd']);
  const otra = { ...q(1), t: [...t, t[0]] }, z = lee(fusion(m({ a: q(1) }), m({ a: otra }), m({ a: { ...q(1), m: 2 } })).moto).pistas.a; assert.deepEqual(z, otra);
});
