// Temario de 1.º a 6.º. Ejecutar: node --test tests/*.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const mem = new Map();
globalThis.localStorage = { getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
const { TEMARIO, learnState, startLevel, topeNivel, paraRepasar, preguntaNueva, huella, temaDe, entrada, clave, retirada } = await import('../js/subjects.js');
const { figura, figuraOk } = await import('../js/temario/figuras.js');
const { cursoPalabra, PALABRAS_CON_CURSO, elegirPalabras, enIngles } = await import('../js/temario/ingles.js');
const { cursoActual, guardarCurso } = await import('../js/progress.js');
const { es } = await import('../js/temario/util.js');
const words = [...new Map(fs.readdirSync('data').flatMap(f => JSON.parse(fs.readFileSync(`data/${f}`, 'utf8')).words).map(w => [w.en, w])).values()];

for (const [materia, niveles] of Object.entries(TEMARIO)) test(`${materia}: 12 niveles; cada pregunta tiene de 2 a 4 opciones distintas, la correcta, explicación, y se puede guardar`, () => {
  assert.equal(niveles.length, 12);
  niveles.forEach((n, i) => {
    const distintas = new Set();
    for (const [tema, f] of n.temas) for (let k = 0; k < 250; k++) {
      const q = { ...f(), tema }, d = `${materia} ${i + 1} ${tema}: ${JSON.stringify(q)}`;
      assert.ok(q.options.length >= 2 && q.options.length <= 4, d); assert.equal(new Set(q.options.map(String)).size, q.options.length, d); assert.ok(!retirada(q.prompt), d);
      assert.ok(q.options.includes(q.correct) && q.why && q.prompt, d);
      assert.doesNotMatch(JSON.stringify(q), /undefined|NaN|\[object/, d);
      if (q.fig) assert.match(figura(q.fig), /^<svg.*<\/svg>$/s, d);
      const r = paraRepasar(q); assert.ok(r, d); assert.equal(clave(r), clave(q), d);
      assert.equal(temaDe(materia, entrada(q)), tema);
      distintas.add(clave(q));
    }
    assert.ok(distintas.size >= 30, `${materia} nivel ${i + 1}: solo ${distintas.size}`);
  });
});

test('mates: las cuentas dan el resultado que dice la app', () => {
  const n = s => Number(s.replace(/\u00a0/g, '').replace(',', '.').replace('−', '-'));
  let vistas = 0;
  for (const { temas } of TEMARIO.maths) for (const [, f] of temas) for (let k = 0; k < 150; k++) {
    const q = f(), m = q.prompt.match(/^([\d\s,()+−×÷]+) = \?$/);
    if (!m) continue;
    vistas++;
    const v = Function(`return ${m[1].replace(/\u00a0/g, '').replace(/,/g, '.').replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/')}`)();
    assert.ok(Math.abs(v - n(q.correct)) < 1e-6, `${q.prompt} ${q.correct}`);
  }
  assert.ok(vistas > 1000);
  assert.equal(es(1234.5), '1234,5'); assert.equal(es(25000), '25\u00a0000'); assert.equal(es(-3), '−3');
});

test('niveles por curso: cada curso guarda el suyo y los de antes se convierten', () => {
  mem.clear(); guardarCurso('4');
  assert.equal(startLevel('maths', '1'), 1); assert.equal(startLevel('natura', '6'), 11); assert.equal(topeNivel('6'), 12); assert.equal(topeNivel('1'), 4);
  assert.deepEqual(learnState({ learn: { lvl: { maths: 4, lengua: 8, medio: 1 } } }).lvl, { maths: 7, lengua: 8, natura: 5, sociales: 5 });
  const S = learnState({}); S.lvl.maths = 8;
  const p = { learn: JSON.parse(JSON.stringify(S)) };
  assert.equal(learnState(p).lvl.maths, 8);
  guardarCurso('5'); assert.equal(learnState(p).lvl.maths, undefined);
  guardarCurso('4'); assert.equal(learnState(p).lvl.maths, 8);
  mem.set('learn-and-play-profile', 'perfil-2'); assert.equal(cursoActual(), '4'); guardarCurso('1'); assert.equal(cursoActual(), '1');
  mem.set('learn-and-play-profile', ''); assert.equal(cursoActual(), '4');
  assert.deepEqual(learnState({ learn: { niv: { 4: { maths: 99, x: 3 }, 9: {} }, vis: { maths: ['a', 3] } } }).lvl, { maths: 12 });
});

test('no repite preguntas recientes mientras queden otras', () => {
  for (const m of Object.keys(TEMARIO)) for (const l of [1, 7, 12]) {
    const v = []; for (let i = 0; i < 25; i++) { const h = huella(preguntaNueva(m, l, v)); assert.ok(!v.includes(h), `${m} ${l}`); v.push(h); }
  }
});

test('figuras: rechaza datos raros de un progreso importado', () => {
  for (const f of [null, 'reloj', ['reloj', 3], ['forma', '<img>'], ['forma', 'toString'], ['constructor', 1], ['barras', '<b>', 3], ['rect', 3, 4, '"><'], ['fraccion', 1, 1e9], ['puntos', Infinity]]) assert.ok(!figuraOk(f), JSON.stringify(f));
  assert.equal(paraRepasar({ prompt: 'a', correct: '1', options: ['1', '2', '3', '4'], fig: ['forma', '<img>'] }), null);
});

test('inglés: las palabras de la misión son del curso o de antes', () => {
  for (const w of PALABRAS_CON_CURSO) assert.ok(words.some(x => x.en === w), w);
  for (let c = 1; c <= 6; c++) for (let i = 0; i < 20; i++) {
    const l = elegirPalabras(words, {}, c, 10);
    assert.equal(new Set(l.map(w => w.en)).size, 10);
    assert.ok(l.every(w => cursoPalabra(w.en) <= c));
    if (c < 6) assert.ok(l.every(w => cursoPalabra(w.en) === c));
  }
  const viejas = Object.fromEntries(words.map(w => [w.en, { level: 1, due: 0 }])); delete viejas.dog; delete viejas.cat;
  assert.ok(elegirPalabras(words, viejas, 1, 10).some(w => w.en === 'dog'), 'el repaso deja sitio a lo nuevo');
  assert.equal(enIngles(40), 'forty'); assert.equal(enIngles(100), 'one hundred'); assert.equal(enIngles(57), 'fifty-seven');
});

test('v3.22: el progreso guardado con la 3.21 conserva niveles, historial y repasos, y olvida las preguntas retiradas', () => {
  mem.clear(); guardarCurso('4');
  const ops = { options: ['a', 'b', 'c', 'd'], correct: 'a', why: 'x' };
  const viejas = { lengua: ['¿Cuál está bien escrita?', '¿Qué clase de palabra es «mesa»?'], medio: ['¿Cuál es la capital de Francia?', '¿Qué tira a un imán?', '¿En qué comunidad autónoma está la provincia de Soria?'], maths: ['¿Qué número, multiplicado por sí mismo, da 16? (√16)'], ingles: ['¿Cuál es el pasado de «go» (ir)?', 'He ______ music every day.', 'Look! I ______ TV now.'] };
  const buena = { prompt: '¿Dónde empieza un río?', ...ops };
  const learn = { niv: { 4: { maths: 8, lengua: 7, medio: 9, ingles: 8 }, 3: { medio: 6 } }, hist: { '2026-12-20': 3 }, vis: { maths: [1, 2] }, n: 12, day: '2026-12-20', miss: { medio: ['§capitales de Europa§¿Cuál es la capital de Francia?|París', '§ríos§¿Dónde empieza un río?|En el nacimiento'] }, rep: Object.fromEntries(Object.entries(viejas).map(([m, l]) => [m, [buena, ...l.map(prompt => ({ prompt, ...ops }))]])) };
  const S = learnState({ learn });
  assert.deepEqual(S.niv, { 4: { maths: 8, lengua: 7, natura: 9, sociales: 9, ingles: 8 }, 3: { natura: 6, sociales: 6 } }); assert.deepEqual(S.hist, learn.hist); assert.deepEqual(S.vis, learn.vis); assert.equal(S.n, 12);
  assert.deepEqual(S.miss.sociales, ['§la Tierra y el paisaje§¿Dónde empieza un río?|En el nacimiento']);
  for (const m of ['lengua', 'sociales', 'maths', 'ingles']) assert.deepEqual(S.rep[m].map(q => q.prompt), [buena.prompt], m);
});

test('v3.22: cada contenido está en su ciclo', () => {
  const nivel = (m, tema) => TEMARIO[m].findIndex(n => n.temas.some(t => t[0] === tema)) + 1, curso = (m, t) => Math.ceil(nivel(m, t) / 2);
  assert.equal(curso('natura', 'ecosistemas'), 4); assert.equal(curso('sociales', 'el Sistema Solar'), 5); assert.equal(curso('sociales', 'la Edad Media'), 5); assert.equal(curso('natura', 'la energía'), 6);
  assert.ok(nivel('ingles', 'rutinas (-s)') < nivel('ingles', 'lo que pasa ahora (-ing)'));
  const temas = Object.values(TEMARIO).flat().flatMap(n => n.temas.map(t => t[0]));
  for (const x of ['provincias', 'capitales de Europa', 'capitales del mundo', 'voz activa y pasiva']) assert.ok(!temas.includes(x), x);
});

test('v3.22: en un pasado irregular no se enseñan formas inventadas y la frase dice cuándo pasó', () => {
  const f = TEMARIO.ingles[8].temas.find(t => t[0] === 'pasados irregulares')[1];
  for (let i = 0; i < 300; i++) { const q = f(); assert.match(q.prompt, /yesterday|last|ago|this morning/); assert.ok(!q.options.some(o => /^(goed|eated|seed|haved|maked|comed|taked|writed|drinked|runned|buyed|getted)$/.test(o)), q.options.join()); }
});
