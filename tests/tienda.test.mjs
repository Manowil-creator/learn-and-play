// «Mi tienda»: dinero, clientes, cartas y equilibrio de la partida
import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../js/tienda.js';

test('dinero: se escribe bien y el reparto suma justo', () => {
  assert.deepEqual([0, 50, 100, 250, 1205, -300].map(T.euros), ['0 €', '0,50 €', '1 €', '2,50 €', '12,05 €', '−3 €']);
  for (let n = 5; n < 9000; n += 35) assert.equal(T.reparte(n).reduce((a, b) => a + b, 0), n);
});

test('el día es siempre el mismo aunque se salga y se vuelva a entrar', () => {
  const e = T.nueva(2, 77); assert.deepEqual(T.dia(e), T.dia(T.valida(JSON.parse(JSON.stringify(e)))));
  assert.notDeepEqual(T.dia(e), T.dia({ ...e, dia: 2 }));
});

test('clientes: al precio normal compran todos; más caro, menos; y sin género se van', () => {
  const cuenta = extra => { let n = 0, t = 0; for (let s = 1; s < 60; s++) { const e = T.nueva(1, s); e.stock = { limonada: 20, manzana: 20 }; e.precio = { limonada: 200 + extra, manzana: 200 + extra }; const d = T.dia(e); for (const c of d.clientes) { t++; if (T.pide(e, c, d.clima).ok) n++; } } return n / t; };
  const [a, b, c, d] = [0, 100, 200, 500].map(cuenta); assert.equal(a, 1); assert.ok(b < 1 && b > .5 && c < b && c > .1 && d === 0, [b, c, d].join());
  const e = T.nueva(1, 5); assert.equal(T.pide(e, T.dia(e).clientes[0], 'calor').por, 'nada');
});

test('pagos: el monedero siempre permite pagar justo y el cambio cuadra', () => {
  for (const dif of [1, 2, 3]) for (let n = 0; n < 40; n++) for (let t = dif === 3 ? 50 : 100; t <= 2400; t += dif === 3 ? 50 : 100) {
    const p = T.pago({ ...T.nueva(dif, 9), dia: 1 + n % 7 }, t, n);
    if (p.tipo === 'cambio') assert.equal(p.da - p.cambio, t); else { const s = new Set([0]); for (const m of p.monedas) for (const x of [...s]) s.add(x + m); assert.ok(s.has(t), `${t}: ${p.monedas}`); assert.ok(p.monedas.length <= 12); }
    assert.equal(p.tipo, dif === 1 ? 'cobra' : 'cambio');
  }
});

test('cartas: siempre hay una opción gratis, no se repiten y no dejan la caja en negativo', () => {
  for (const c of T.CARTAS) { assert.ok(c.ops.some(o => !(o.caja < 0)), c.id); for (const o of c.ops) { assert.ok(o.r && o.t.length <= 28, c.id); const e = { ...T.nueva(1, 3), caja: 100 }; T.aplica(e, o); assert.ok(e.caja >= 0); } }
  const e = T.nueva(1, 4), v = []; for (e.dia = 1; e.dia < 3 + 2 * T.CARTAS.length; e.dia++) { const c = T.carta(e); if (c) v.push(c.id); } assert.equal(new Set(v).size, T.CARTAS.length); assert.equal(v.length, T.CARTAS.length);
  const x = { ...T.nueva(1, 4), dia: 3 }; T.aplica(x, T.carta(x).ops[1]); assert.equal(T.carta(x), null); // al volver a entrar no sale otra vez
});

// Juega una partida entera. listo: mira el tiempo y sube algo el precio; torpe: compra a lo loco y siempre barato; bruto: elige siempre lo peor en las cartas
export function partida(semilla, estilo, dias = 80) {
  const e = T.nueva(1, semilla); let recados = 0, x = semilla; const azar = () => (x = (x * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < dias && !e.mej.includes('local'); i++) {
    if (T.necesitaRecado(e)) { e.caja += T.RESCATE; recados++; } if (T.necesitaHucha(e)) T.ahorra(e, -T.RESCATE); assert.ok(e.caja + T.valor(e) >= 300);
    const d = T.dia(e), l = T.vendibles(e);
    if (estilo === 'listo') { const peso = p => p.mas === d.clima ? 3 : p.menos === d.clima ? .5 : 1.5, s = l.reduce((a, p) => a + peso(p), 0); for (const p of [...l].sort((a, b) => peso(b) - peso(a))) { e.precio[p.id] = p.v + (p.mas === d.clima ? 100 : 0); T.compra(e, p.id, Math.max(0, Math.round(d.n * 1.5 * peso(p) / s) - (e.stock[p.id] || 0))); } }
    else for (const p of l) { e.precio[p.id] = p.v; T.compra(e, p.id, Math.floor(azar() * 6)); }
    for (const c of d.clientes) { const v = T.pide(e, c, d.clima); if (v.ok) T.vende(e, v); assert.ok(e.caja >= 0); }
    T.cierra(e); const c = T.carta(e); if (c) T.aplica(e, estilo === 'listo' ? c.ops.at(-1) : c.ops.find(o => T.puede(e, o)));
    T.ahorra(e, Math.max(0, e.caja - 1200 - e.mej.length * 200)); while (T.mejora(e)); assert.ok(Object.values(e.stock).every(n => n > 0 && n <= T.MAX_STOCK) && e.hucha >= 0);
  }
  return { dias: e.dia, mej: e.mej.length, recados };
}
test('equilibrio: con cabeza se acaba en unas semanas de juego, y quien compra a lo loco avanza sin quedarse atascado', () => {
  const l = [...Array(40)].map((_, i) => partida(i + 1, 'listo')), t = [...Array(40)].map((_, i) => partida(i + 1, 'torpe'));
  const med = a => [...a].sort((x, y) => x - y)[a.length >> 1]; if (process.env.VER) console.log('listo', med(l.map(x => x.dias)), Math.max(...l.map(x => x.dias)), 'torpe', med(t.map(x => x.mej)), med(t.map(x => x.dias)), Math.min(...t.map(x => x.mej)), 'recados', Math.max(...t.map(x => x.recados)));
  assert.ok(l.every(x => x.mej === T.MEJORAS.length)); assert.ok(med(l.map(x => x.dias)) >= 18 && med(l.map(x => x.dias)) <= 40, String(med(l.map(x => x.dias))));
  assert.ok(t.every(x => x.mej >= 3)); assert.ok(med(t.map(x => x.dias)) > med(l.map(x => x.dias)));
});

test('datos raros de un archivo importado', () => {
  for (const x of [null, 3, [], { s: 'a' }, { s: 1, dia: -4 }]) assert.equal(T.valida(x), null);
  const e = T.valida({ s: 5, dia: 9, dif: 8, caja: -3, hucha: 'x', mej: ['<b>', 'cartel', 'cartel'], stock: { manzana: 999, zz: 2, limonada: 3 }, precio: { limonada: 'a' }, meta: 'cartel' });
  assert.deepEqual([e.dif, e.caja, e.hucha, e.mej, e.stock, e.precio, e.meta], [1, T.INICIO, 0, ['cartel'], { limonada: 3 }, {}, 'globos']);
});

const mem = new Map();
globalThis.localStorage = { getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
const J = await import('../js/tienda-juego.js'), P = await import('../js/progress.js'), { medallas } = await import('../js/logros.js');
test('estrellas: hasta tres días de tienda por día y cada mejora una vez, aunque se empiece otra tienda', () => {
  mem.clear(); const e = T.nueva(1, 8); assert.equal([1, 2, 3, 4, 5].reduce(s => s + J.guardaDia(e).da, 0), 3);
  e.mej = ['cartel', 'globos']; assert.equal(J.guarda(e), 6); assert.equal(J.guarda(e), 0); assert.equal(J.guarda(T.nueva(1, 9)), 0); assert.equal(J.guarda({ ...T.nueva(1, 9), mej: ['cartel'] }), 0);
  const p = P.load(); assert.equal(p.stars, 9); assert.deepEqual(J.partidaDe(p).mej, ['cartel']); assert.equal(P.diario(p)[P.localDay()].dinero, 5); assert.equal(P.planHoy(p).leccion, false);
  assert.equal(medallas(p).find(m => m.id === 'dinero').valor, 2); assert.equal(medallas(p).find(m => m.id === 'partidas').valor, 0);
});
test('el puesto se dibuja con cualquier mejora y tiempo', () => { for (const c of Object.keys(T.CLIMA)) for (const m of [[], ...T.MEJORAS.map(x => [x.id]), T.MEJORAS.map(x => x.id)]) assert.ok(!/undefined|NaN/.test(J.puestoSVG(m, c))); });
