// v3.36.0 «1.º completo»: temas nuevos, figuras y qué pasa con quien ya iba por delante
import test from 'node:test';
import assert from 'node:assert/strict';
const mem = new Map();
globalThis.localStorage = { getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
const P = await import('../js/progress.js'), S = await import('../js/subjects.js'), D = await import('../js/dominio.js'), T = await import('../js/temario/primero.js');
const { paraVoz } = await import('../js/speech.js');
const M = Object.keys(S.TEMARIO), de = id => [...T.MATES1, ...T.MATES2, ...T.LENGUA1, ...T.LENGUA2].find(t => t[2] === id)[1];

test('1.º: textos cortos para quien empieza a leer', () => {
  for (const m of M) for (const n of [1, 2]) for (const [nombre, f, id] of S.TEMARIO[m][n - 1].temas) if (!/^lectura/.test(id)) for (let i = 0; i < 80; i++) {
    const q = f(); assert.ok(q.prompt.length <= 110, `${m} ${nombre}: ${q.prompt}`); for (const o of q.options) assert.ok(String(o).length <= 45, `${nombre}: ${o}`);
  }
});

test('1.º: las cuentas y las figuras cuadran con la respuesta', () => {
  for (let i = 0; i < 1500; i++) {
    let q = de('masMenos')(), f = q.fig, a = f[2], b = f[4]; assert.equal(q.correct, a === b ? 'Los dos igual' : (a > b) === /más/.test(q.prompt) ? f[1] : f[3]);
    q = de('posicion')(); f = q.fig; const r = f[1], fila = x => Math.floor(x / 5), dir = d => d === -5 ? 'encima' : d === 5 ? 'debajo' : d === 1 ? 'a la derecha' : 'a la izquierda', nombre = ['Casa', 'Flor', 'Sol'];
    for (const x of f.slice(2)) assert.ok(x >= 0 && x < 20 && (Math.abs(x - r) === 5 || fila(x) === fila(r)));
    const k = /Qué hay/.test(q.prompt) ? nombre.indexOf(q.correct) : nombre.indexOf(q.prompt.match(/«(.+)»/)[1]); assert.ok(`${q.prompt} ${q.correct}`.toLowerCase().includes(dir(f[2 + k] - r)));
    q = de('votos')(); const v = Object.fromEntries([[q.fig[1], q.fig[2]], [q.fig[3], q.fig[4]], [q.fig[5], q.fig[6]]]);
    if (/Cuántos/.test(q.prompt)) assert.equal(+q.correct, v[q.prompt.match(/tiene (.+)\?/)[1]]); else assert.equal(v[q.correct], Math[/más/.test(q.prompt) ? 'max' : 'min'](...Object.values(v)));
    q = de('sumar99')(); const [, x, s, y] = q.prompt.match(/^(\d+) ([+−]) (\d+) = \?$/); assert.equal(+q.correct, s === '+' ? +x + +y : x - y); assert.ok(+x <= 99 && +q.correct <= 99 && +q.correct > 0); assert.ok(s === '+' ? x % 10 + y % 10 < 10 : x % 10 >= y % 10, 'sin llevadas');
    q = de('igual1')(); const e = q.prompt.match(/verdad\? (\d+) \+ (\d+) = (\d+)/); if (e) assert.equal(q.correct, +e[1] + +e[2] === +e[3] ? 'Sí' : 'No');
    q = de('series1')(); const l = q.fig.slice(1), p = l[2] === l[0] ? 2 : 3; assert.equal(q.correct.toLowerCase(), l[l.length % p]);
  }
});

test('1.º: la palabra con la letra que falta se lee entera al resolverla', async () => {
  const { solucion } = await import('../js/retos.js');
  for (const id of ['vocales', 'pbd', 'digrafos']) for (let i = 0; i < 60; i++) { const q = de(id)(), t = solucion(q.prompt, q.correct); assert.ok(!/_/.test(t)); assert.ok(q.why.includes(t.match(/«.+»/)[0]), t); assert.doesNotMatch(paraVoz(q.prompt), /_/); }
});

test('quien ya había empezado 1.º recibe los temas nuevos uno a uno, y en 3.º no cambia nada', () => {
  mem.clear(); P.guardarCurso('1');
  const L = S.learnState(P.sanitize({ learn: { niv: { 1: { maths: 2 } } } })), nuevos = new Set([...T.MATES1, ...T.MATES2].map(t => t[2]));
  for (const k of Object.keys(L.dom.maths)) assert.ok(!nuevos.has(k.split(':')[1]), k);
  const plan = S.planLeccion(L, 'maths', 2, 1); assert.deepEqual(plan.nuevas, ['masMenos']); assert.equal(plan.pasos.length, 10); assert.equal(plan.pasos.find(x => x.tipo === 'tema' && x.id === 'masMenos').nivel, 1);
  for (const c of [2, 3]) { mem.clear(); P.guardarCurso(String(c)); const l = c * 2, X = S.learnState(P.sanitize({ learn: { niv: { [c]: { maths: l } } } })); assert.ok(!nuevos.has(S.planLeccion(X, 'maths', l, c).nuevas[0]), `curso ${c}`); }
});

test('Familia muestra los objetivos de 1.º', async () => {
  const { familyReport } = await import('../js/camino.js'); mem.clear(); P.guardarCurso('1'); const o = D.objetivos(S.learnState({}).dom, 1);
  if (process.env.VER) console.log(o);
  assert.match(familyReport(P.load()), new RegExp(`Mínimos</b> .*: 0 de ${o.min[1]}`));
});
