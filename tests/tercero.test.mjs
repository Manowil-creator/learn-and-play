// v3.38.0 «3.º completo»: las cuentas cuadran, los temas no repiten los de otros cursos y qué pasa con quien ya iba por delante
import test from 'node:test';
import assert from 'node:assert/strict';
const mem = new Map();
globalThis.localStorage = { getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
const P = await import('../js/progress.js'), S = await import('../js/subjects.js'), D = await import('../js/dominio.js'), T = await import('../js/temario/tercero.js');
const M = Object.keys(S.TEMARIO), de = id => [...T.MATES5, ...T.MATES6].find(t => t[2] === id)[1];
// Calcula «3 × 4 + 2», «24 ÷ 6», «38 − 5»
const vale = s => { assert.match(s, /^[\d\s×÷+−]+$/, s); return Function(`return ${s.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-')}`)(); };

test('3.º: números de cuatro cifras en letra', () => {
  for (const [n, t] of [[1000, 'mil'], [1001, 'mil uno'], [2016, 'dos mil dieciséis'], [4056, 'cuatro mil cincuenta y seis'], [9999, 'nueve mil novecientos noventa y nueve']]) assert.equal(T.enLetra4(n), t);
});

test('3.º: en mates solo hay una opción buena y es la correcta', () => {
  for (let i = 0; i < 1500; i++) {
    let q = de('orden4')(), m = q.prompt.match(/medio\? (\d+) ___ (\d+)/); if (m) assert.equal(q.correct, +m[1] > +m[2] ? '＞' : '＜');
    q = de('grupos3')(); m = q.prompt.match(/que ([\d +]+)\?/); if (m || q.fig) { const v = m ? vale(m[1]) : q.fig[1] * q.fig[2]; assert.deepEqual(q.options.filter(x => vale(x) === v), [q.correct], q.prompt); }
    q = de('inversas')(); m = q.prompt.match(/falta\? (.+) = (\d+)/); if (m) assert.equal(vale(m[1].replace('___', q.correct)), +m[2]); else for (const x of q.options) { const [a, b] = x.split(' = '); assert.equal(vale(a) === +b, x === q.correct, x); }
    q = de('mental3')(); assert.equal(vale(q.prompt.replace(' = ?', '')), +q.correct);
    q = de('fraccion3')(); m = q.prompt.match(/medio\? (\d+)\/\d+ ___ (\d+)/); if (m) assert.equal(q.correct, +m[1] > +m[2] ? '＞' : '＜');
    q = de('igual3')(); m = q.prompt.match(/falta\? (.+) = (.+)/); if (m) assert.equal(vale(m[1]), vale(m[2].replace('___', q.correct))); m = q.prompt.match(/medio\? (.+) ___ (.+)/); if (m) assert.equal(q.correct === '=', vale(m[1]) === vale(m[2]));
    q = de('moda3')(); const v = Object.fromEntries([1, 3, 5, 7].map(k => [q.fig[k], q.fig[k + 1]])); if (/moda/.test(q.prompt)) assert.equal(v[q.correct], Math.max(...Object.values(v))); m = q.prompt.match(/entre (.+) y (.+)\?/); if (m) assert.equal(+q.correct, v[m[1]] + v[m[2]]); m = q.prompt.match(/en (.+) que en (.+)\?/); if (m) assert.equal(+q.correct, v[m[1]] - v[m[2]]);
    q = de('mover3')(); const N = ['Casa', 'Flor', 'Sol'], r = q.fig[1], anda = (t, k) => { let x = k % 5, y = Math.floor(k / 5); for (const [, n, d] of t.matchAll(/(\d) (?:casillas? )?(?:a la |hacia )(\p{L}+)/gu)) { if (d === 'derecha') x += +n; if (d === 'izquierda') x -= n; if (d === 'abajo') y += +n; if (d === 'arriba') y -= n; } return x < 0 || x > 4 ? -1 : y * 5 + x; };
    if (/avanza/.test(q.prompt)) assert.equal(anda(q.prompt, r), q.fig[2 + N.indexOf(q.correct)], q.prompt); else { const ini = q.fig[2 + N.indexOf(q.prompt.match(/desde (\p{L}+)/u)[1])]; for (const x of q.options) assert.equal(anda(x, ini) === r, x === q.correct, x); }
  }
});

test('3.º: los temas nuevos no repiten preguntas de otros cursos', () => {
  const nuevos = new Set(Object.values(T).filter(Array.isArray).flat().map(t => t[2])), vistas = new Map();
  for (const m of ['lengua', 'natura', 'sociales']) S.TEMARIO[m].forEach(n => n.temas.forEach(([, f, id]) => { for (const x of f.fichas || []) { const k = x.join('|').toLowerCase(); if (!vistas.has(k)) vistas.set(k, new Set()); vistas.get(k).add(id); } }));
  for (const [k, s] of vistas) assert.ok(s.size === 1 || ![...s].some(x => nuevos.has(x)), k);
});

test('quien ya había empezado 3.º recibe los temas nuevos, y en 4.º no cambia nada', () => {
  mem.clear(); P.guardarCurso('3');
  const L = S.learnState(P.sanitize({ learn: { niv: { 3: { maths: 6 } } } })), nuevos = new Set([...T.MATES5, ...T.MATES6].map(t => t[2]));
  for (const k of Object.keys(L.dom.maths)) assert.ok(!nuevos.has(k.split(':')[1]), k);
  const plan = S.planLeccion(L, 'maths', 6, 3); assert.equal(plan.nuevas[0], 'leer9999'); assert.equal(plan.pasos.length, 10); assert.equal(plan.pasos.find(x => x.tipo === 'tema' && x.id === 'leer9999').nivel, 5);
  mem.clear(); P.guardarCurso('4'); const X = S.learnState(P.sanitize({ learn: { niv: { 4: { maths: 8 } } } })); assert.ok(!nuevos.has(S.planLeccion(X, 'maths', 8, 4).nuevas[0]));
});

test('Familia muestra los objetivos de 3.º', async () => {
  const { familyReport } = await import('../js/camino.js'); mem.clear(); P.guardarCurso('3'); const o = D.objetivos(S.learnState({}).dom, 3);
  if (process.env.VER) console.log(o);
  assert.match(familyReport(P.load()), new RegExp(`Mínimos</b> .*: 0 de ${o.min[1]}`));
});
