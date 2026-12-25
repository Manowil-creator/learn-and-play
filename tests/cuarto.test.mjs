// v3.40.0 «4.º completo»: las cuentas cuadran, los temas no repiten los de otros cursos y qué pasa con quien ya iba por delante
import test from 'node:test';
import assert from 'node:assert/strict';
const mem = new Map();
globalThis.localStorage = { getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
const P = await import('../js/progress.js'), S = await import('../js/subjects.js'), D = await import('../js/dominio.js'), T = await import('../js/temario/cuarto.js'), { enIngles } = await import('../js/temario/ingles.js');
const MATES = [...T.MATES7, ...T.MATES7B, ...T.MATES8, ...T.MATES8B], de = id => MATES.find(t => t[2] === id)[1];
// Calcula «3 × 4 + 2», «24 ÷ 6», «38 − 5»
const vale = s => { assert.match(s, /^[\d\s×÷+−]+$/, s); return Function(`return ${s.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-')}`)(); };
const frac = s => { const [a, b] = s.split('/'); return a / b; }, signo = (a, b) => a === b ? '=' : a > b ? '＞' : '＜';

test('4.º: números romanos', () => {
  for (const [n, t] of [[4, 'IV'], [9, 'IX'], [14, 'XIV'], [40, 'XL'], [49, 'XLIX'], [88, 'LXXXVIII'], [94, 'XCIV'], [100, 'C']]) assert.equal(T.romano(n), t);
  const v = { I: 1, V: 5, X: 10, L: 50, C: 100 }, lee = r => [...r].reduce((s, c, i) => s + (v[r[i + 1]] > v[c] ? -v[c] : v[c]), 0);
  for (let n = 1; n < 100; n++) assert.equal(lee(T.romano(n)), n);
});

test('4.º: en mates solo hay una opción buena y es la correcta', () => {
  for (let i = 0; i < 1500; i++) {
    let q, m;
    for (const id of ['descomponer4', 'sumar4', 'propiedades4', 'mental4']) { q = de(id)(); m = q.prompt.match(/^(?:¿Qué número es )?([\d ×÷+−]+?)(?: = )?\?$/); if (m) assert.equal(vale(m[1]), +q.correct, q.prompt); }
    q = de('descomponer4')(); m = q.prompt.match(/descompone (\d+)/); if (m) for (const x of q.options) assert.equal(vale(x) === +m[1], x === q.correct, q.prompt);
    q = de('propiedades4')(); m = q.prompt.match(/que (\d+ × \d+)\?/); if (m) for (const x of q.options) assert.equal(vale(x) === vale(m[1]), x === q.correct, q.prompt);
    q = de('prueba4')(); m = q.prompt.match(/dividir (\d+) entre .*compruebas/); if (m) for (const x of q.options) assert.equal(vale(x) === +m[1], x === q.correct, q.prompt);
    m = q.prompt.match(/divide (\d+) entre (\d+)\. Dice que salen (\d+) y sobran (\d+)/); if (m) assert.equal(q.correct === 'Sí', m[2] * m[3] + +m[4] === +m[1]);
    q = de('ordenFrac4')(); m = q.prompt.match(/medio\? (\S+) ___ (\S+)/); if (m) assert.equal(q.correct, signo(frac(m[1]), frac(m[2])));
    if (/menor a mayor/.test(q.prompt)) for (const x of q.options) { const l = x.split(', ').map(frac); assert.equal(l.every((y, k) => !k || y >= l[k - 1]), x === q.correct, x); }
    if (/mitad/.test(q.prompt)) for (const x of q.options) assert.equal(frac(x) < .5, x === q.correct, x);
    q = de('estimar4')(); m = q.prompt.match(/que (\d+) × (\d+) = (\d+)/); if (m) assert.equal(q.correct === 'Sí', m[1] * m[2] === +m[3]);
    q = de('incognita4')(); m = q.prompt.match(/medio\? (.+) ___ (.+)$/); if (m) assert.equal(q.correct, signo(vale(m[1]), vale(m[2])), q.prompt);
    m = q.prompt.match(/^([^.]*[★●▲][^.]*) = ([^.]+)\. ¿Cuánto vale/); if (m) for (const x of q.options) assert.equal(vale(m[1].replace(/[★●▲]/, x)) === vale(m[2]), String(x) === String(q.correct), q.prompt);
    q = de('compara4')(); m = q.prompt.match(/menor a mayor/); if (m) { const cm = x => { const [n, u] = x.split(' '); return n * { cm: 1, m: 100, km: 100000 }[u]; }; for (const x of q.options) { const l = x.split(', ').map(cm); assert.equal(l.every((y, k) => !k || y >= l[k - 1]), x === q.correct, x); } }
    q = de('duracion4')(); m = q.prompt.match(/a las (\d+):(\d+) y tarda (\d+) h (\d+)/); if (m) { const t = m[1] * 60 + +m[2] + m[3] * 60 + +m[4]; assert.equal(q.correct, `${Math.floor(t / 60) % 24}:${String(t % 60).padStart(2, '0')}`); }
    q = de('tablas4')(); m = q.prompt.match(/Han votado: (.+)\. .*«(.+)»/); if (m) assert.equal(m[1].split(', ').filter(x => x === m[2]).length, +q.correct);
  }
});

test('4.º: los caminos del plano llevan a donde dicen', () => {
  const N = ['colegio', 'parque', 'museo', 'farmacia'], anda = (t, k) => { let x = k % 4, y = Math.floor(k / 4); for (const [, n, d] of t.matchAll(/(\d) casillas? (?:a la |hacia )(\p{L}+)/gu)) { if (d === 'derecha') x += +n; if (d === 'izquierda') x -= n; if (d === 'abajo') y += +n; if (d === 'arriba') y -= n; } return x < 0 || x > 3 || y < 0 || y > 3 ? -1 : y * 4 + x; };
  for (let i = 0; i < 1500; i++) {
    const q = de('plano4')(), sitios = [...q.prompt.matchAll(/colegio|parque|museo|farmacia/g)].map(x => q.fig[1 + N.indexOf(x[0])]);
    if (/¿Cómo vas/.test(q.prompt)) for (const x of q.options) assert.equal(anda(x, sitios[0]) === sitios[1], x === q.correct, `${q.prompt} ${x}`);
    else if (/avanzas \d/.test(q.prompt)) { const f = anda(q.prompt, sitios[0]); assert.equal(q.correct, 'ABCD'[f % 4] + (Math.floor(f / 4) + 1)); }
    else assert.equal(+q.correct, Math.abs(sitios[0] % 4 - sitios[1] % 4) + Math.abs(Math.floor(sitios[0] / 4) - Math.floor(sitios[1] / 4)));
  }
});

test('4.º: números en inglés hasta 999', () => {
  const f = S.TEMARIO.ingles[6].temas.find(t => t[2] === 'numeros1000')[1], di = n => `${enIngles(Math.floor(n / 100))} hundred${n % 100 ? ` and ${enIngles(n % 100)}` : ''}`;
  for (let i = 0; i < 1000; i++) { const q = f(), m = q.prompt.match(/«(.+)»/); if (m) assert.equal(di(+q.correct), m[1]); else assert.equal(q.correct, di(+q.prompt.match(/\d+/)[0])); assert.equal(new Set(q.options).size, 4); assert.doesNotMatch(q.options.join(), /undefined|NaN/); }
});

test('4.º: los temas nuevos no repiten preguntas de otros cursos', () => {
  const nuevos = new Set(Object.values(T).filter(Array.isArray).flat().map(t => t[2])), vistas = new Map();
  for (const m of ['lengua', 'natura', 'sociales']) S.TEMARIO[m].forEach(n => n.temas.forEach(([, f, id]) => { for (const x of f.fichas || []) { const k = x.join('|').toLowerCase(); if (!vistas.has(k)) vistas.set(k, new Set()); vistas.get(k).add(id); } }));
  for (const [k, s] of vistas) assert.ok(s.size === 1 || ![...s].some(x => nuevos.has(x)), k);
});

test('quien ya había empezado 4.º recibe los temas nuevos, y en 5.º no cambia nada', () => {
  mem.clear(); P.guardarCurso('4');
  const L = S.learnState(P.sanitize({ learn: { niv: { 4: { maths: 8 } } } })), nuevos = new Set(MATES.map(t => t[2]));
  for (const k of Object.keys(L.dom.maths)) assert.ok(!nuevos.has(k.split(':')[1]), k);
  const plan = S.planLeccion(L, 'maths', 8, 4); assert.equal(plan.nuevas[0], 'descomponer4'); assert.equal(plan.pasos.length, 10); assert.equal(plan.pasos.find(x => x.tipo === 'tema' && x.id === 'descomponer4').nivel, 7);
  mem.clear(); P.guardarCurso('5'); const X = S.learnState(P.sanitize({ learn: { niv: { 5: { maths: 10 } } } })); assert.ok(!nuevos.has(S.planLeccion(X, 'maths', 10, 5).nuevas[0]));
});

test('Familia muestra los objetivos de 4.º', async () => {
  const { familyReport } = await import('../js/camino.js'); mem.clear(); P.guardarCurso('4'); const o = D.objetivos(S.learnState({}).dom, 4);
  if (process.env.VER) console.log(o);
  assert.match(familyReport(P.load()), new RegExp(`Mínimos</b> .*: 0 de ${o.min[1]}`));
});
