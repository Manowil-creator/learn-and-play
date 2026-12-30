// v4.60 Taller de moda: encargos que se pueden cumplir, diseños guardados que se validan y dibujos completos
import test from 'node:test';
import assert from 'node:assert/strict';
const ls = {};
globalThis.localStorage = { getItem: k => ls[k] ?? null, setItem: (k, v) => { ls[k] = String(v); }, removeItem: k => { delete ls[k]; } };
const M = await import('../js/moda.js'), { entrega } = await import('../js/moda-juego.js'), { load } = await import('../js/progress.js'), { fusion } = await import('../js/fusion.js');

test('todo encargo se puede cumplir con la ropa que ya tiene, y sus frases están en la lista de grabar', () => {
  const graba = new Set(M.frases());
  for (const curso of [1, 3, 6]) for (const n of [0, 3, 40]) for (let k = 0; k < 300; k++) {
    const falda = k % 2 === 0, l = M.encargo(curso, k % 3, n, falda); let p = {};
    for (const q of l) { M.frase(q).forEach(f => assert.ok(graba.has(f), f)); assert.ok(!/undefined/.test(M.traduce(q))); if (q.no) continue; assert.ok(n >= (M.prenda(q.p).desde || 0)); assert.ok(falda || !['dress', 'skirt'].includes(q.p)); p = M.ponse(p, q.p, q.c, q.d || 'l'); }
    assert.ok(l.every(q => M.cumple(q, p)), JSON.stringify(l)); assert.ok(!M.cumple(l[0], {}));
    if (curso === 1) assert.ok(l.length <= 2);
  }
});
test('artículos y concordancia', () => {
  assert.deepEqual(M.frase({ p: 'skirt', c: 'o', d: 'e' }), ['An orange skirt.', 'With stars.']); assert.deepEqual(M.frase({ p: 'boots', c: 'r' }), ['Red boots.']);
  assert.equal(M.traduce({ p: 'boots', c: 'r' }), 'Unas botas rojas'); assert.equal(M.traduce({ p: 'skirt', c: 'y', d: 't' }), 'Una falda amarilla con lunares');
  assert.ok(!M.cumple({ no: 'cabeza' }, { cabeza: ['cap', 'r', 'l'] })); assert.ok(!M.cumple({ no: 'extra' }, { extra: ['scarf', 'g', 'l'] })); assert.ok(M.cumple({ no: 'extra' }, {}));
});
test('un diseño va y vuelve, y uno raro se descarta', () => {
  const l = { m: 2, p: M.ponse(M.ponse({}, 'dress', 'p', 'e'), 'bow', 'r') }; assert.deepEqual(M.leeLook(M.escribe(l)), l);
  for (const t of ['9|', '0|dress,p,<b>', '0|nada,p,l', '0|dress,zz,l', '0|constructor,p,l', 5, null]) assert.equal(M.leeLook(t), null);
  assert.deepEqual(M.datos({ moda: { n: -3, looks: ['x', '1|cap,r,l'], dia: 4 } }), { n: 0, dia: '', hoy: 0, looks: ['1|cap,r,l'] });
  const p = M.ponse(M.ponse({}, 'shirt', 'r'), 'dress', 'p'); assert.ok(!p.arriba && p.entero); assert.ok(!M.ponse(p, 'skirt', 'p').entero);
});
test('seis estrellas al día como mucho', () => {
  let s = 0; for (let i = 0; i < 10; i++) s += entrega().da; assert.equal(s, 6); assert.equal(load().stars, 6); assert.equal(load().moda.n, 10);
});
test('dibujos sin huecos, con cada prenda y cada dibujo', () => {
  for (const x of M.PRENDAS) for (const d of M.DIBUJOS) for (const h of [M.prendaSVG(x.id, 'w', d.id), M.modeloSVG({ m: 3, p: M.ponse({}, x.id, 'k', d.id) })]) { assert.ok(!/undefined|NaN/.test(h), x.id); for (const [, id] of h.matchAll(/url\(#(\w+)\)/g)) assert.ok(h.includes(`id="${id}"`)); }
});
test('dos dispositivos juntan sus álbumes', () => {
  const j = l => ({ p: { stars: 1, moda: { n: l.length, looks: l } } }), o = fusion(j(['0|cap,r,l']), j(['0|cap,r,l', '1|cap,r,l']), j(['0|cap,r,l', '2|cap,r,l']));
  assert.deepEqual([...o.p.moda.looks].sort(), ['0|cap,r,l', '1|cap,r,l', '2|cap,r,l']);
});
