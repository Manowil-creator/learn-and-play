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
  let gana = 0; for (let k = 0; k < 12; k++) { const p = { t: [['madera', 'conos', 'cuesta'], ['gigante', 'coche', ''], ['pared', 'lava', 'dunas']], r: 0 }; for (let j = 0; j < 3 + k % 4; j++) P.anade(p, P.saltos(k % 4)[(k + j * 5) % 12]); if (corre(hecha(p.t, k % 4), { gas: true }).ganada) gana++; } assert.ok(gana <= 2, `${gana}`);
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
test('montar: un toque pone un salto y otro lo quita; hasta tres no se guarda y cambiar borra el récord', () => {
  const o = {}, p = P.vacia(o, 2, 1000); assert.equal(P.corrible(p), false); assert.equal(P.guardaPista(o, '', p), ''); assert.deepEqual(o, {});
  for (let k = 0; k < 3; k++) assert.ok(P.anade(p, P.saltos(2)[k])); const id = P.guardaPista(o, '', p); assert.ok(id); assert.deepEqual(o[id].t, P.saltos(2).slice(0, 3).map(s => s.slice(1))); assert.equal(P.guardaPista(o, id, p), id);
  P.quita(p, 0); P.guardaPista(o, id, p); assert.equal(o[id].t.length, 3, 'con dos se queda la última que valía'); for (let k = 0; k < 20; k++) P.anade(p, P.saltos(2)[k % 12]); assert.equal(p.t.length, P.MAX_SALTOS); assert.equal(P.anade(p, P.saltos(0)[0]), false);
  assert.equal(P.apuntaTiempo(p, 40), false); assert.equal(P.apuntaTiempo(p, 45), false); assert.equal(p.r, 40); assert.equal(P.apuntaTiempo(p, 39.5), true); P.quita(p, 0); assert.equal(p.r, 0); P.apuntaTiempo(p, 30); P.ponMundo(p, 2); assert.equal(p.r, 30); P.ponMundo(p, 3); assert.equal(p.r, 0);
  while (P.puedeNueva(o)) { const q = P.vacia(o, 0, 1000); P.sorpresa(q); assert.ok(P.guardaPista(o, '', q)); } const q = P.vacia(o, 0); P.sorpresa(q); assert.equal(P.guardaPista(o, '', q), ''); assert.equal(Object.keys(o).length, 6); assert.equal(new Set(Object.values(o).map(q => q.n)).size, 6);
});
test('doce saltos ya hechos por mundo: todos caben, cada mundo tiene los suyos y se pasan; la sorpresa no borra ni repite seguidos', () => {
  for (let m = 0; m < 4; m++) { const l = P.saltos(m); assert.equal(l.length, 12); assert.equal(new Set(l.map(s => s[0])).size, 12); for (const [, r, o, z] of l) { assert.ok(cabe(r, o), `${r} ${o}`); assert.ok(!z || ZONAS[z]); for (const M of MUNDOS) if (M !== MUNDOS[m]) assert.ok(!M.propios.includes(o) || MUNDOS[m].propios.includes(o) || o === 'paja', `${o} en ${m}`); }
    for (let k = 0; k < 6; k++) { const p = P.vacia({}, m); P.anade(p, l[k]); P.sorpresa(p); assert.equal(p.t.length, 5); assert.deepEqual(p.t[0], l[k].slice(1)); P.sorpresa(p); assert.equal(p.t.length, 6); p.t.forEach((s, i) => assert.notDeepEqual(s, p.t[i - 1])); const s = corre(hecha(p.t, m)); assert.ok(s.ganada && !s.hits); } }
});
test('guardado: ida y vuelta, y lo roto se tira', () => {
  const g = lee({}), n = P.vacia(g.pistas, 1); P.sorpresa(n); P.guardaPista(g.pistas, '', n); assert.deepEqual(lee(JSON.parse(JSON.stringify(g))), g); assert.equal(saldo(g), 0);
  const bien = ['madera', 'conos', ''], r = P.leePistas({ a: { t: [bien, bien, ['__proto__', 'x']] }, b: { t: [bien, bien, bien, ['plataforma', 'autobus', '']], n: 99, m: -4, r: 'x' }, '<b>': { t: [bien, bien, bien] }, c: null, d: 5 });
  assert.deepEqual(r, { b: { n: 11, m: 0, t: [bien, bien, bien], r: 0, c: 0 } }); for (const m of [null, [], 'x', 3]) assert.deepEqual(P.leePistas(m), {});
});
test('dos dispositivos: se juntan las pistas de los dos, y la borrada no vuelve', () => {
  const t = [['madera', 'conos', ''], ['tierra', 'agua', ''], ['doble', 'lava', '']], q = n => ({ n, m: 0, t, r: 0, c: n }), m = pistas => ({ p: {}, moto: { pistas } });
  const o = lee(fusion(m({ a: q(1), b: q(2) }), m({ a: q(1), b: q(2), c: q(3) }), m({ b: q(2), d: q(4) })).moto).pistas; assert.deepEqual(Object.keys(o).sort(), ['b', 'c', 'd']);
  const otra = { ...q(1), t: [...t, t[0]] }, z = lee(fusion(m({ a: q(1) }), m({ a: otra }), m({ a: { ...q(1), m: 2 } })).moto).pistas.a; assert.deepEqual(z, otra);
});
