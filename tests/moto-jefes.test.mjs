// v4.81.0: un jefe de la moto en cada mundo
import test from 'node:test';
import assert from 'node:assert/strict';
import { HB, MUNDOS, mundoDe, newMoto, stepMoto, tramo, tramoEn, saltosDe } from '../js/moto.js';
import { mandos, correnRivales, puesto } from '../js/moto-rivales.js';
import { JEFES, CADA, esJefe, jefeDe, nuevoJefe, pasoJefe, marea, sitioTrampa, dondeTrampa, PAGA_TRAMPA } from '../js/moto-jefes.js';
import { CASCOS, lee, esSuya, saldo, compra, pon, ganaCasco } from '../js/moto-prendas.js';
import { fusion } from '../js/fusion.js';

const azar = n => () => (n = (n * 16807) % 2147483647) / 2147483647;
// Un niño simulado: ritmo, parte de los saltos que falla, de los que hace truco y de las trampas que pasa con la rueda levantada
function corre(n, k, { ritmo, fallo = 0, truco = 0, esquiva = 1, fallos = 0 }) {
  const a = azar(k * 977 + n), s = newMoto(n), r = nuevoJefe(n, { fallos, azar: azar(k * 31 + 7) }), yo = { s, ritmo, malo: false, pinta: -1 }, n2 = { bien: 0, mal: 0, avisa: 0, tira: 0, mareos: 0 }; let salto = -1;
  for (let t = 0; t < 200 && !s.over;) {
    t += 1 / 60; const I = mandos(yo, s.x), p = r.trampas.find(p => !p.h && p.x > s.x); if (p) p.va ??= a() < esquiva;
    if (p?.va && !s.air && p.x - s.x - HB < 260) { I.lean = s.rel < .3; I.gas = true; }
    for (const e of stepMoto(s, I, 1 / 60)) { if (e === 'rampa' && s.sec.i !== salto) { salto = s.sec.i; yo.malo = a() < fallo && s.hits < 2; yo.pinta = a() < truco ? 1 : -1; } if (e === 'toma' || e === 'caida') yo.malo = false; if (e.startsWith('trucos-') && marea(r, +e.slice(7))) n2.mareos++; }
    correnRivales([r], s.x, 1 / 60, t); for (const e of pasoJefe(r, s, 1 / 60)) { if (e === 'avisa') assert.ok(!s.air); n2[e.replace('trampa-', '')]++; }
  }
  return { s, r, ...n2, gana: s.ganada && puesto(s, [r]) === 1 };
}
const veces = (n, o, N = 6) => Array.from({ length: N }, (_, k) => corre(n, k + 1, o)).filter(x => x.gana).length;

test('hay un jefe cada cinco pantallas, y los cuatro primeros tocan uno en cada mundo', () => {
  assert.equal(JEFES.length, MUNDOS.length); assert.deepEqual([5, 10, 15, 20].map(n => mundoDe(n).id), MUNDOS.map(m => m.id)); assert.deepEqual([5, 10, 15, 20, 25].map(n => jefeDe(n).id), [...JEFES.map(j => j.id), JEFES[0].id]);
  for (const n of [0, 1, 4, 6, -5, 2.5, null, { m: 1 }]) { assert.equal(esJefe(n), false); assert.equal(jefeDe(n), null); } assert.equal(CADA, 5);
});
test('quien conduce bien les gana sin caerse, coma o no las trampas, y quien va muy despacio no', () => {
  for (const n of [5, 10, 15, 20, 25, 40]) { const a = corre(n, 1, { ritmo: .95, truco: 1 }), b = corre(n, 2, { ritmo: .95, esquiva: 0 });
    assert.ok(a.gana && !a.s.hits && a.mareos > 2, `jefe ${n}`); assert.ok(a.bien >= 1 && a.bien > a.mal, `jefe ${n}: ${a.bien} bien, ${a.mal} mal`); assert.ok(b.s.ganada && !b.s.hits && b.mal > 0, `comer trampas no tira en ${n}`); assert.ok(a.avisa >= a.bien); }
  for (const n of [5, 20]) { const c = corre(n, 1, { ritmo: .4 }); assert.ok(!c.gana && c.r.llega, `jefe ${n} llega`); }
});
test('los trucos ayudan de verdad, y cada derrota afloja al jefe para que nadie se quede atascado', () => {
  const o = { ritmo: .82, fallo: .08, esquiva: .5 }; let sin = 0, con = 0; for (const n of [5, 20, 40]) { sin += veces(n, o); con += veces(n, { ...o, truco: .8 }); } assert.ok(con > sin, `${con} con trucos, ${sin} sin`);
  for (const n of [5, 10]) assert.ok(veces(n, { ...o, truco: .35, fallos: 4 }) >= 5, `a la quinta se gana al de la ${n}`);
  assert.ok(nuevoJefe(5, { fallos: 50 }).ritmo < .01 + nuevoJefe(5, { fallos: 4 }).ritmo); assert.ok(nuevoJefe(5, { fallos: 50 }).ritmo >= .3, 'nunca se queda parado'); assert.ok(nuevoJefe(25).ritmo > nuevoJefe(5).ritmo);
});
test('las trampas caen en llano, lejos de la rampa y de la última recta con turbo', () => {
  for (const n of [5, 10, 15, 20, 25, 30]) { newMoto(n); let hay = 0; for (let i = 0; i < saltosDe(n); i++) { const k = tramo(i), x = sitioTrampa(k, n); if (!x) continue; hay++; assert.ok(!k.turbo && k.r - x >= 500 && x > k.from + 400 && tramoEn(x) === k && (!k.zona || x > k.zona.b)); } assert.ok(hay >= 2, `${hay} en la ${n}`); }
  const p = { x: 900, ox: 300, oy: 200, t: 0 }; assert.deepEqual([dondeTrampa(p, 10).x, dondeTrampa({ ...p, t: 9 }, 10).x, dondeTrampa({ ...p, t: 9 }, 10).y], [300, 900, 10]); assert.ok(PAGA_TRAMPA > 0);
});
test('el casco de cada jefe solo se gana venciéndole: no se compra ni cuesta monedas, y viaja con la cuenta', () => {
  const g = lee({ gan: 500 }); for (const j of JEFES) { assert.ok(CASCOS.some(c => c.id === j.casco && c.de)); assert.equal(esSuya(g, 'casco', j.casco), false); assert.equal(compra(g, 'casco', j.casco), false); assert.equal(pon(g, 'casco', j.casco), false); }
  assert.equal(ganaCasco(g, JEFES[1]), true); assert.equal(ganaCasco(g, JEFES[1]), false); assert.equal(saldo(g), 500); assert.ok(pon(g, 'casco', 'yeti')); assert.deepEqual(lee(JSON.parse(JSON.stringify(g))), g);
  assert.equal(lee({ puesto: { casco: 'yeti' } }).puesto.casco, 'carrera'); const m = tiene => ({ p: {}, moto: { tiene } }); assert.deepEqual(lee(fusion(null, m(['casco:yeti']), m(['casco:jabali'])).moto).tiene.sort(), ['casco:jabali', 'casco:yeti']);
});
