import test from 'node:test';
import assert from 'node:assert/strict';
const mem = new Map();
globalThis.localStorage = { getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
const I = await import('../js/internet.js'), J = await import('../js/internet-juego.js'), P = await import('../js/progress.js'), { medallas } = await import('../js/logros.js'), { hasArt } = await import('../js/art.js');
const de = id => I.ZONAS.find(z => z.id === id).niveles.map(v => v.x);
test('seis zonas de seis niveles, con ids distintos y dibujos que existen', () => {
  assert.deepEqual(I.ZONAS.map(z => z.niveles.length), Array(6).fill(6)); assert.equal(new Set(I.NIVELES.map(v => v.id)).size, 36);
  const usa = [...I.ZONAS.map(z => z.ic), ...de('buzon').flat().map(m => m.i), ...de('foto').flatMap(f => f.c.map(c => c.i)), ...de('ventanas').flat().map(w => w.i), ...de('chat').map(c => c.i), ...de('noticia').flat().map(b => b.i), I.cebo(0).i].filter(Boolean); for (const k of usa) assert.ok(hasArt(k), k);
});
test('en cada nivel hay de los dos tipos: de fiar y trampa, tapar y dejar, verdad y cuento', () => {
  for (const l of de('buzon')) { assert.equal(l.length, 3); assert.ok(l.some(m => I.raros(m).length) && l.some(m => !I.raros(m).length)); for (const m of l) assert.ok(I.raros(m).length ? I.raros(m).every(r => r[1]) : m.ok, String(m.de)); }
  for (const f of de('foto')) assert.ok(f.c.some(c => c.tapa) && f.c.some(c => !c.tapa) && f.c.every(c => c.por));
  for (const l of de('noticia')) assert.ok(l.some(b => b.ok) && l.some(b => !b.ok) && l.every(b => b.por && b.l.length === 3));
  for (const w of de('ventanas').flat()) assert.ok(w.b.some(b => b[1]) && w.b.every(b => b[2]) && new Set(w.b.map(b => b[0])).size === w.b.length, w.t);
  for (const c of de('chat')) for (const [t, ...o] of c.p) assert.ok(t && o.some(x => x[1]) && o.every(x => x[2]));
});
test('la caja fuerte: la buena aguanta y cada fallo dice por qué', () => {
  for (const x of de('clave')) {
    const pal = x.l.map((f, i) => i).filter(i => !x.l[i].q), sig = x.l.map((f, i) => i).filter(i => x.l[i].q === 'ok'), buena = [...(x.signo ? sig.slice(0, 1) : []), ...pal].slice(0, x.n);
    assert.equal(buena.length, x.n); assert.ok(I.ataca(x, buena).every(a => !a.rompe), x.sabe); assert.ok(I.ataca(x, buena.slice(1)).at(-1).rompe);
    if (x.signo) assert.match(I.ataca(x, pal.slice(0, x.n)).at(-1).rompe, /números ni signos/);
    x.l.forEach((f, i) => { if (f.q && f.q !== 'ok') assert.ok(I.ataca(x, [...buena, i]).at(-1).rompe.includes(f.t), f.t); });
  }
});
test('estrellas: una por superar, otra sin caer, cinco por la zona y nunca dos veces', () => {
  mem.clear(); const l = I.ZONAS[0].niveles; assert.equal(J.apunta(l[0], false).estrellas, 1); assert.equal(J.apunta(l[0], true).estrellas, 1); assert.equal(J.apunta(l[0], true).estrellas, 0);
  assert.deepEqual(l.slice(1).map(v => J.apunta(v, true)).at(-1), { estrellas: 7, zona: true, min: 1 }); assert.equal(J.apunta(l[5], true).zona, false);
  const p = P.load(); assert.equal(p.stars, 17); assert.equal(P.diario(p)[P.localDay()].internet, 6); assert.equal(P.planHoy(p).leccion, false); assert.equal(medallas(p).find(m => m.id === 'internet').valor, 6); assert.equal(medallas(p).find(m => m.id === 'partidas').valor, 0);
});
test('datos importados raros no rompen nada, y se propone siempre un nivel abierto', () => {
  for (const x of [null, 3, [], { n: 4 }, { n: { b1: 'x', zz: 2, f1: 9 } }]) assert.deepEqual(J.datos({ internet: x }), { n: {} });
  for (const c of '123456') { const d = { n: {} }; for (let i = 0; i < 36; i++) { const v = J.siguiente(d, c), z = I.ZONAS.find(x => x.id === v.zona); assert.ok(!d.n[v.id] && J.abierto(d, z, z.niveles.indexOf(v), c)); d.n[v.id] = 1; } assert.equal(J.siguiente(d, c), null); }
  assert.ok(!/undefined|NaN/.test(J.escudoSVG([0, .5, 1, 0, 0, 1])));
});
