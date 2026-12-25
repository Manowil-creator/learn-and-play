// v3.41.0 «5.º completo»: las cuentas cuadran, los temas no repiten los de otros cursos y qué pasa con quien ya iba por delante
import test from 'node:test';
import assert from 'node:assert/strict';
const mem = new Map();
globalThis.localStorage = { getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
const P = await import('../js/progress.js'), S = await import('../js/subjects.js'), D = await import('../js/dominio.js'), T = await import('../js/temario/quinto.js');
const MATES = [...T.MATES9, ...T.MATES9B, ...T.MATES10, ...T.MATES10B], de = id => MATES.find(t => t[2] === id)[1];
// «12 000», «3,45», «−2» → número
const N = s => +String(s).replace(/\s/g, '').replace(',', '.').replace('−', '-');
// Calcula «3 × (4 + 2)», «2,4 × 3»
const vale = s => { const x = s.replace(/\u00a0/g, '').replace(/,/g, '.').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-'); assert.match(x, /^[\d\s.*/+()-]+$/, s); return Math.round(Function(`return ${x}`)() * 1000) / 1000; };
const frac = s => { const m = s.match(/^(?:(\d+) y )?(\d+)\/(\d+)$/); return +(m[1] || 0) + m[2] / m[3]; }, divs = n => [...Array(n)].map((_, i) => i + 1).filter(d => n % d === 0), sube = l => l.every((y, k) => !k || y >= l[k - 1]);

test('5.º: números romanos', () => {
  for (const [n, t] of [[4, 'IV'], [400, 'CD'], [900, 'CM'], [1492, 'MCDXCII'], [1978, 'MCMLXXVIII'], [2025, 'MMXXV']]) assert.equal(T.romano5(n), t);
  const v = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 }, lee = r => [...r].reduce((s, c, i) => s + (v[r[i + 1]] > v[c] ? -v[c] : v[c]), 0);
  for (let n = 1; n < 2100; n++) assert.equal(lee(T.romano5(n)), n);
  for (let i = 0; i < 300; i++) { const q = de('romanos5')(), m = q.prompt.match(/el año (\d+)/); if (m) assert.equal(q.correct, `Al siglo ${T.romano5(Math.floor((m[1] - 1) / 100) + 1)}`); }
});

test('5.º: en mates solo hay una opción buena y es la correcta', () => {
  const una = (q, bien) => { for (const x of q.options) assert.equal(bien(String(x)), String(x) === String(q.correct), `${q.prompt} ${x}`); };
  for (let i = 0; i < 1500; i++) {
    let q, m;
    for (const id of ['combinadas5', 'mental5', 'decPor5']) { q = de(id)(); m = q.prompt.match(/^([\d ,×÷+−()]+) = \?$/); if (m) una(q, x => N(x) === vale(m[1])); }
    q = de('millones5')(); m = q.prompt.match(/descompone ([\d\s]+)\?/); if (m) una(q, x => vale(x) === N(m[1]));
    for (const id of ['millones5', 'milesimas5']) { q = de(id)(); if (/mayor\?/.test(q.prompt)) una(q, x => N(x) === Math.max(...q.options.map(N))); }
    q = de('milesimas5')(); m = q.prompt.match(/entre (\S+) y (\S+)\?/); if (m) una(q, x => N(x) > N(m[1]) && N(x) < N(m[2]));
    q = de('redondear5')(); m = q.prompt.match(/^Redondea ([\d\s]+) a (los millares|las decenas)/); if (m) { const k = m[2] === 'los millares' ? 1000 : 10000; una(q, x => N(x) === Math.round(N(m[1]) / k) * k); }
    q = de('divisores5')(); m = q.prompt.match(/dividir entre (\d+)/); if (m) una(q, x => N(x) % m[1] === 0); m = q.prompt.match(/un divisor de (\d+)/); if (m) una(q, x => m[1] % N(x) === 0);
    m = q.prompt.match(/divisores de (\d+)\?/); if (m) una(q, x => x === divs(+m[1]).join(', ')); m = q.prompt.match(/múltiplos de (\d+)/); if (m) una(q, x => x === [1, 2, 3, 4].map(k => k * m[1]).join(', '));
    q = de('primos5')(); if (/es primo\?$/.test(q.prompt)) una(q, x => divs(N(x)).length === 2); if (/es compuesto/.test(q.prompt)) una(q, x => divs(N(x)).length > 2);
    m = q.prompt.match(/escribe (\d+) mult/); if (m) una(q, x => { const [a, b] = x.split(' × ').map(Number); return a * b === +m[1] && divs(a).length === 2 && divs(b).length === 2; });
    q = de('mixtas5')(); m = q.prompt.match(/^¿Cuánto es (\S+)\?|^¿Qué fracción es (.+)\?/); if (m && /^\d/.test(m[1] || m[2])) una(q, x => Math.abs(frac(x) - frac(m[1] || m[2])) < 1e-9); if (/mayor que 1/.test(q.prompt)) una(q, x => frac(x) > 1); if (/menor a mayor/.test(q.prompt)) una(q, x => sube(x.split(', ').map(frac)));
    m = q.prompt.match(/medio\? (\S+) ___ (\S+)/); if (m) assert.equal(q.correct, frac(m[1]) > frac(m[2]) ? '＞' : '＜');
    q = de('fracDe5')(); m = q.prompt.match(/es (\d+)\/(\d+) de (\d+)/); if (m) assert.equal(N(q.correct), m[1] * m[3] / m[2]);
    q = de('incognita5')(); m = q.prompt.match(/^(.*n.*) = (\d+)\./); if (m) una(q, x => vale(m[1].replace('n', x)) === +m[2]);
    q = de('unidades5')(); m = q.prompt.match(/Cuántos (\S+) son (\d+) (\S+)\?/); if (m) { const u = x => 10 ** (['mil', 'cent', 'dec', '', 'dec', 'hect', 'kil'].findIndex((p, i) => i === 3 ? /^(metros|gramos|litros)/.test(x) : x.startsWith(i === 2 ? 'dec' + (/^dec[ií]/.test(x) ? x[3] : '!') : p)) - 3); assert.ok(Math.abs(N(q.correct) * u(m[1]) / (m[2] * u(m[3])) - 1) < 1e-9, q.prompt); }
    q = de('moda5')(); m = q.prompt.match(/^Goles.*: (.+)\. ¿/); if (m) { const l = m[1].split(', '), c = x => l.filter(y => y === x).length; una(q, x => c(x) === Math.max(...l.map(c))); }
    m = q.prompt.match(/^Edades de cinco primos: (.+)\. Los/); if (m) assert.equal(N(q.correct), m[1].split(', ').map(Number).sort((a, b) => a - b)[2]);
    m = q.prompt.match(/marca (.+) grados/); if (m) { const l = m[1].split(', ').map(Number); assert.equal(N(q.correct), Math.max(...l) - Math.min(...l)); }
    q = de('probable5')(); m = q.prompt.match(/hay (\d+) fichas? rojas? y (\d+) azul/); if (m) una(q, x => Math.abs(frac(x) - m[2] / (+m[1] + +m[2])) < 1e-9);
    q = de('coordenadas5')(); m = q.prompt.match(/\((\d+), (\d+)\)\. Avanzas (\d) a la derecha y (\d)/); if (m) assert.equal(q.correct, `(${+m[1] + +m[3]}, ${+m[2] + +m[4]})`);
    q = de('sexag5')(); m = q.prompt.match(/^(\d+) min (\d+) s \+ (\d+) min (\d+) s/); if (m) { const s = x => { const y = x.match(/^(\d+) min(?: (\d+) s)?$/); return y[1] * 60 + +(y[2] || 0); }; const t = (+m[1] + +m[3]) * 60 + +m[2] + +m[4]; assert.equal(s(q.correct), t); assert.ok(+(q.correct.match(/ (\d+) s/) || [0, 0])[1] < 60); }
    q = de('superficie5')(); m = q.prompt.match(/Cuántos metros cuadrados son ([\d\s]+) cm²/); if (m) assert.equal(N(q.correct), N(m[1]) / 10000);
  }
});

test('5.º: los temas nuevos no repiten preguntas de otros cursos', () => {
  const nuevos = new Set(Object.values(T).filter(Array.isArray).flat().map(t => t[2])), vistas = new Map();
  for (const m of ['lengua', 'natura', 'sociales']) S.TEMARIO[m].forEach(n => n.temas.forEach(([, f, id]) => { for (const x of f.fichas || []) { const k = x[0].toLowerCase(); if (!vistas.has(k)) vistas.set(k, new Set()); vistas.get(k).add(id); } }));
  for (const [k, s] of vistas) assert.ok(s.size === 1 || ![...s].some(x => nuevos.has(x)), k);
});

test('quien ya había empezado 5.º recibe los temas nuevos, y en 6.º no cambia nada', () => {
  mem.clear(); P.guardarCurso('5');
  const L = S.learnState(P.sanitize({ learn: { niv: { 5: { maths: 10 } } } })), nuevos = new Set(MATES.map(t => t[2]));
  for (const k of Object.keys(L.dom.maths)) assert.ok(!nuevos.has(k.split(':')[1]), k);
  const plan = S.planLeccion(L, 'maths', 10, 5); assert.equal(plan.nuevas[0], 'millones5'); assert.equal(plan.pasos.length, 10); assert.equal(plan.pasos.find(x => x.tipo === 'tema' && x.id === 'millones5').nivel, 9);
  mem.clear(); P.guardarCurso('6'); const X = S.learnState(P.sanitize({ learn: { niv: { 6: { maths: 12 } } } })); assert.ok(!nuevos.has(S.planLeccion(X, 'maths', 12, 6).nuevas[0]));
});

test('Familia muestra los objetivos de 5.º', async () => {
  const { familyReport } = await import('../js/camino.js'); mem.clear(); P.guardarCurso('5'); const o = D.objetivos(S.learnState({}).dom, 5);
  if (process.env.VER) console.log(o);
  assert.match(familyReport(P.load()), new RegExp(`Mínimos</b> .*: 0 de ${o.min[1]}`));
});
