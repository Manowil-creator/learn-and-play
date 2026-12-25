// v3.42.0 «6.º completo»: las cuentas cuadran, los temas no repiten los de otros cursos y qué pasa con quien ya iba por delante
import test from 'node:test';
import assert from 'node:assert/strict';
const mem = new Map();
globalThis.localStorage = { getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
const P = await import('../js/progress.js'), S = await import('../js/subjects.js'), D = await import('../js/dominio.js'), T = await import('../js/temario/sexto.js');
const MATES = [...T.MATES11, ...T.MATES11B, ...T.MATES12, ...T.MATES12B], de = id => MATES.find(t => t[2] === id)[1];
// «12 000», «3,45», «−2» → número
const N = s => +String(s).replace(/\s/g, '').replace(',', '.').replace('−', '-').replace(/[°€%]$/, '');
// Calcula «3 × (4 + 2)», «2,4 × 3», «1/2 − 1/4»
const vale = s => { const x = String(s).replace(/\s/g, '').replace(/,/g, '.').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-'); assert.match(x, /^[\d.*/+()-]+$/, s); return Function(`return ${x.replace(/--/g, '- -')}`)(); };
const casi = (a, b) => Math.abs(a - b) < 1e-9, divs = n => [...Array(n)].map((_, i) => i + 1).filter(d => n % d === 0), primo = n => divs(n).length === 2, cabe = (a, b) => divs(a).filter(d => b % d === 0).pop();

test('6.º: en mates solo hay una opción buena y es la correcta', () => {
  const una = (q, bien) => { for (const x of q.options) assert.equal(bien(String(x)), String(x) === String(q.correct), `${q.prompt} ${x}`); };
  for (let i = 0; i < 1500; i++) {
    let q, m;
    for (const id of ['combinadas6', 'divDec6', 'mental6', 'fracMul6', 'fracComp6']) { q = de(id)(); m = q.prompt.match(/^(?:Calcula de cabeza: )?([\d ,×÷+−()/\u00a0]+?)(?: = \?)?$/); if (m) una(q, x => casi(vale(x), vale(m[1]))); }
    q = de('combinadas6')(); m = q.prompt.match(/^Calcula (\d+) \+ (\d+) × (\d+) al cuadrado/); if (m) una(q, x => N(x) === +m[1] + m[2] * m[3] ** 2); m = q.prompt.match(/para que dé (\d+)\? (.+)$/); if (m) una(q, x => x === 'No hacen falta' ? vale(m[2]) === +m[1] : vale(x) === +m[1]);
    q = de('enteros6')(); if (/menor a mayor/.test(q.prompt)) una(q, x => x.split(', ').map(N).every((y, k, l) => !k || y > l[k - 1])); m = q.prompt.match(/Cuánto es (−\d+) − (\d+)/); if (m) una(q, x => N(x) === N(m[1]) - m[2]);
    q = de('fracComp6')(); if (/menor a mayor/.test(q.prompt)) una(q, x => x.split(', ').map(vale).every((y, k, l) => !k || y > l[k - 1])); m = q.prompt.match(/medio\? (\S+) ___ (\S+)/); if (m) assert.equal(q.correct, vale(m[1]) > vale(m[2]) ? '＞' : '＜');
    q = de('simplifica6')(); m = q.prompt.match(/^Simplifica (\S+) todo/); if (m) { una(q, x => casi(vale(x), vale(m[1])) && cabe(...x.split('/').map(Number)) === 1); } if (/no se puede simplificar/.test(q.prompt)) una(q, x => cabe(...x.split('/').map(Number)) === 1); m = q.prompt.match(/^¿Qué fracción es (\S+)\?/); if (m) una(q, x => casi(vale(x), N(m[1])));
    q = de('porcen6')(); m = q.prompt.match(/sueldo de (\d+) € sube un (\d+)/); if (m) una(q, x => casi(N(x), m[1] * (100 + +m[2]) / 100)); m = q.prompt.match(/cuesta (\d+) € sin IVA/); if (m) una(q, x => casi(N(x), m[1] * 121 / 100)); m = q.prompt.match(/El (\d+) % de un número es (\d+)/); if (m) una(q, x => casi(N(x) * m[1] / 100, +m[2]));
    q = de('divis6')(); m = q.prompt.match(/cada (\d+) minutos y otro cada (\d+)/); if (m) assert.equal(N(q.correct), m[1] * m[2] / cabe(+m[1], +m[2])); m = q.prompt.match(/mide (\d+) m y otra (\d+) m/); if (m) assert.equal(N(q.correct), cabe(+m[1], +m[2])); m = q.prompt.match(/múltiplo de (\d+)/); if (m) una(q, x => N(x) % m[1] === 0);
    m = q.prompt.match(/^Descompón (\d+)/); if (m) una(q, x => vale(x) === +m[1] && x.split(' × ').map(Number).every(primo));
    q = de('ecuacion6')(); m = q.prompt.match(/^¿Cuánto vale x\? (.+) = (\d+)$/); if (m) una(q, x => vale(m[1].replace('x', x)) === +m[2]);
    q = de('patrones6')(); m = q.prompt.match(/^La serie es (.+), …/); if (m) una(q, x => m[1].split(', ').every((y, k) => vale(x.replace('Puesto', k + 1)) === +y));
    q = de('areas6')(); m = q.prompt.match(/triángulo tiene (\d+) cm de base y (\d+)/); if (m) una(q, x => N(x) === m[1] * m[2] / 2);
    q = de('angulos6')(); m = q.prompt.match(/miden (\d+)°, (\d+)° y (\d+)°/); if (m) { una(q, x => N(x) === 360 - m[1] - m[2] - m[3]); assert.ok(N(q.correct) > 0); }
    q = de('volumen6')(); m = q.prompt.match(/ocupa (\d+) cm³ y su base es de (\d+) × (\d+)/); if (m) una(q, x => x * m[2] * m[3] === +m[1]);
    q = de('unidades6')(); if (/longitud mayor/.test(q.prompt)) { const me = x => N(x.split(' ')[0]) / { m: 1, dm: 10, cm: 100, mm: 1000 }[x.split(' ')[1]]; una(q, x => me(x) === Math.max(...q.options.map(me))); }
    q = de('media6')(); m = q.prompt.match(/notas son (.+)\. ¿.*tener un (\d+) de media/); if (m) una(q, x => m[1].split(', ').reduce((s, y) => s + +y, +x) === 4 * m[2]); m = q.prompt.match(/mediana de (.+)\?/); if (m) assert.equal(N(q.correct), m[1].split(', ').map(Number).sort((a, b) => a - b)[2]);
    q = de('azar6')(); m = q.prompt.match(/hay (\d+) fichas verdes, (\d+) rojas y (\d+)/); if (m) una(q, x => casi(vale(x), m[1] / (+m[1] + +m[2] + +m[3])));
    q = de('horas6')(); m = q.prompt.match(/a las (\d+):(\d+) y tarda (\d+) h (\d+)/); if (m) una(q, x => { const [h, k] = x.split(':'); return h * 60 + +k === (+m[1] + +m[3]) * 60 + +m[2] + +m[4]; });
  }
});

test('6.º: los números se escriben con coma y sin decimales de más', () => {
  for (const [nombre, f, id] of MATES) for (let i = 0; i < 300; i++) { const q = f(); assert.doesNotMatch(`${q.prompt} ${q.options.join(' ')} ${q.why}`, /\d\.\d|\d,\d{4}/, `${nombre} ${id}`); }
});

test('6.º: los temas nuevos no repiten preguntas de otros cursos', () => {
  const nuevos = new Set(Object.values(T).filter(Array.isArray).flat().map(t => t[2])), vistas = new Map();
  for (const m of ['lengua', 'natura', 'sociales']) S.TEMARIO[m].forEach(n => n.temas.forEach(([, f, id]) => { for (const x of f.fichas || []) { const k = x[0].toLowerCase(); if (!vistas.has(k)) vistas.set(k, new Set()); vistas.get(k).add(id); } }));
  for (const [k, s] of vistas) assert.ok(s.size === 1 || ![...s].some(x => nuevos.has(x)), k);
});

test('quien ya había empezado o acabado 6.º recibe los temas nuevos', () => {
  const nuevos = new Set(MATES.map(t => t[2]));
  mem.clear(); P.guardarCurso('6');
  const L = S.learnState(P.sanitize({ learn: { niv: { 6: { maths: 12 } } } }));
  for (const k of Object.keys(L.dom.maths)) assert.ok(!nuevos.has(k.split(':')[1]), k);
  const plan = S.planLeccion(L, 'maths', 12, 6); assert.equal(plan.nuevas[0], 'potencias6'); assert.equal(plan.pasos.length, 10); assert.equal(plan.pasos.find(x => x.tipo === 'tema' && x.id === 'potencias6').nivel, 11);
});

test('Familia muestra los objetivos de 6.º', async () => {
  const { familyReport } = await import('../js/camino.js'); mem.clear(); P.guardarCurso('6'); const o = D.objetivos(S.learnState({}).dom, 6);
  if (process.env.VER) console.log(o);
  assert.match(familyReport(P.load()), new RegExp(`Mínimos</b> .*: 0 de ${o.min[1]}`));
});
