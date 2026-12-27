// v4.17.0: mapa de destrezas y diplomas
import test from 'node:test';
import assert from 'node:assert/strict';
const mem = new Map();
globalThis.localStorage = { getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
const P = await import('../js/progress.js'), S = await import('../js/subjects.js'), D = await import('../js/dominio.js'), X = await import('../js/destrezas.js'), M = await import('../js/mapa.js'), F = await import('../js/fusion.js');
const lleno = (L, m, c, id, e = { n: 1, dia: '2999-01-01', v: 9, r: [] }) => X.destrezasDe(m, c).find(d => d.id === id).temas.forEach(x => { L.dom[m][x.clave] = { ...e }; });

test('destrezas: cada tema del temario está en una y solo una, y no sobra ninguno', () => {
  for (const [m, niveles] of Object.entries(S.TEMARIO)) {
    const ids = new Set(niveles.flatMap(n => n.temas.map(t => t[2]))), l = X.DESTREZAS[m].flatMap(d => [...d.temas]);
    assert.deepEqual([...ids].filter(i => !l.includes(i)), [], m); assert.deepEqual(l.filter(i => !ids.has(i)), [], m); assert.equal(new Set(l).size, l.length, m);
    for (let c = 1; c <= 6; c++) { const t = X.destrezasDe(m, c).flatMap(d => d.temas); assert.ok(t.length > 5); assert.ok(t.every(x => x.t[3] !== 'ext')); assert.equal(new Set(t.map(x => x.clave)).size, t.length); }
  }
});
test('destrezas: el porcentaje solo cuenta lo comprobado', () => {
  mem.clear(); P.guardarCurso('4'); const L = S.learnState(P.load()); assert.equal(X.mapaDe(L.dom, 'maths', 4).pct, 0);
  lleno(L, 'maths', 4, 'fracciones', { n: 1, dia: '', v: 0, r: [] }); assert.equal(X.mapaDe(L.dom, 'maths', 4).si, 0); // venía de antes, sin comprobar
  lleno(L, 'maths', 4, 'fracciones'); const f = X.mapaDe(L.dom, 'maths', 4).l.find(d => d.id === 'fracciones'); assert.equal(f.pct, 100); assert.deepEqual(f.faltan, []);
  delete L.dom.maths[X.destrezasDe('maths', 4).find(d => d.id === 'fracciones').temas[0].clave]; assert.ok(X.mapaDe(L.dom, 'maths', 4).l.find(d => d.id === 'fracciones').pct < 100);
});
test('diplomas: uno al completar, una sola vez, no se pierde, y lo importado se comprueba', () => {
  mem.clear(); P.guardarCurso('4'); const p = P.load(), L = S.learnState(p); lleno(L, 'maths', 4, 'fracciones');
  assert.deepEqual(X.anotaDiplomas(p, L.dom, 'maths').map(d => d.clave), ['maths:fracciones:4']); assert.deepEqual(X.anotaDiplomas(p, L.dom, 'maths'), []);
  L.dom.maths = {}; assert.equal(X.diplomas(P.sanitize(JSON.parse(JSON.stringify(p)))).length, 1);
  p.diplomas['maths:fracciones:4:"><img>'] = '2026-01-01'; p.diplomas['nada:x:1'] = '2026-01-01'; p.diplomas['maths:numeros:3'] = '<b>'; assert.equal(X.diplomas(p).length, 1);
  for (const malo of [null, 3, [], 'x']) assert.deepEqual(X.diplomas({ diplomas: malo }), []);
  p.learn = L; assert.ok(!/undefined|NaN/.test(M.mapaHtml(p, { familia: true }) + M.diplomasHtml(p) + M.diplomasHtml({}))); assert.match(M.diplomasHtml(p), /data-diploma="maths:fracciones:4"/);
});
test('diplomas: los de dos dispositivos se juntan', () => {
  const o = F.fusion({ p: {} }, { p: { diplomas: { 'maths:datos:4': '2026-12-01' } } }, { p: { diplomas: { 'maths:tiempo:4': '2026-12-02' } } }); assert.deepEqual(Object.keys(o.p.diplomas).sort(), ['maths:datos:4', 'maths:tiempo:4']);
});
