// v3.23.0 «Enseñar antes de preguntar»: ejemplo, pista, refuerzo y reto de cada tema, y orden de la lección
import test from 'node:test';
import assert from 'node:assert/strict';
const mem = new Map();
globalThis.localStorage = { getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
const S = await import('../js/subjects.js'), X = await import('../js/guias/index.js'), { figura } = await import('../js/temario/figuras.js'), { deTema } = await import('../js/temario/util.js');
const { temasDeNivel, nivelHecho } = await import('../js/dominio.js');
const { TEMARIO } = S, RAROS = /undefined|NaN|\[object|null|Infinity/;
const todas = Object.keys(TEMARIO).flatMap(m => TEMARIO[m].flatMap((n, i) => n.temas.map(t => [m, i + 1, t])));
const cuenta = x => Function(`return ${x.replace(/\u00a0/g, '').replace(/,/g, '.').replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/')}`)();
const valor = s => Number(String(s).replace(/\u00a0/g, '').replace(',', '.').replace('−', '-'));

test('cada tema del temario tiene su guía, y no sobra ninguna', () => {
  for (const [m, n, [tema, , id]] of todas) assert.ok(X.guia(m, id), `${m} ${n} ${tema}: ${id}`);
  for (const m of Object.keys(TEMARIO)) for (const [id, g] of Object.entries(X.GUIAS[m])) {
    const d = `${m} ${id}`;
    assert.ok(todas.some(([a, , t]) => a === m && t[2] === id), d);
    assert.ok(g.idea && g.pista && g.ej.p && g.ej.r && g.ej.pasos.length >= 2, d);
    if (g.ej.fig) assert.match(figura(g.ej.fig), /^<svg/, d);
    if (m === 'maths' || m === 'ingles') { assert.ok(g.medio, d); if (!/^lectura/.test(id)) assert.ok(g.reto, d); }
    assert.doesNotMatch(X.nombreGuia(m, id) + X.ejemploHtml(g), RAROS, d);
  }
});

test('ejemplos a medias, refuerzos y retos: opciones distintas, con la correcta y su explicación', () => {
  for (const [m, , [tema, f, id]] of todas) for (let k = 0; k < 60; k++) for (const q of [X.medioDe(m, id, tema), X.facilDe(m, id, tema, () => ({ ...f(), tema })), X.retoDe(m, id, tema)]) {
    if (!q) continue;
    const d = `${m} ${id}: ${JSON.stringify(q)}`;
    assert.ok(q.options.length >= 2 && q.options.length <= 4 && new Set(q.options.map(String)).size === q.options.length, d);
    assert.ok(q.options.map(String).includes(String(q.correct)) && q.prompt && (q.why || q.guiada), d);
    assert.doesNotMatch(JSON.stringify(q), RAROS, d);
    if (q.fig) assert.match(figura(q.fig), /^<svg/, d);
    const c = q.prompt.match(/^([\d\s,()+−×÷\u00a0]+) = \?/) || q.prompt.match(/: ([\d +]+) = \?$/);
    if (m === 'maths' && c && /\d.*[+−×÷]/.test(c[1])) assert.ok(Math.abs(cuenta(c[1]) - valor(q.correct)) < 1e-6, d);
    const h = q.prompt.match(/¿Qué número falta\? (.+)$/);
    if (h && !h[1].includes('/')) { const [a, b] = h[1].split(' = '); assert.ok(Math.abs(cuenta(a.replace('___', q.correct)) - cuenta(b.replace('___', q.correct))) < 1e-6, d); }
  }
});

test('ejemplos resueltos de mates: las cuentas de los pasos están bien', () => {
  let vistas = 0;
  for (const [id, g] of Object.entries(X.GUIAS.maths)) for (const t of [...g.ej.pasos, g.ej.r, ...g.medio.pasos.map(x => x.replace(/…$/, g.medio.ok))]) for (const [, a, b] of t.matchAll(/(?<![\d/,])((?:\d+(?:,\d+)?)(?: [+−×÷] \d+(?:,\d+)?)+) = (\d+(?:,\d+)?)(?![\d/])/g)) { vistas++; assert.ok(Math.abs(cuenta(a) - valor(b)) < 1e-6, `${id}: ${t}`); }
  assert.ok(vistas > 90, vistas);
});

// Una regla que nombra las dos formas («some» y «any») sí vale: no dice cuál toca
test('pistas: hay para todas las preguntas, y nunca llevan la solución entre comillas ni datos rotos', () => {
  for (const [m, , t] of todas) for (let k = 0; k < 60; k++) {
    const q = deTema(t), p = X.pistaDe(m, q), d = `${m} ${t[2]}: ${q.prompt} | ${q.correct} | ${p.texto}`;
    assert.ok(p.texto && p.texto.length > 8, d); assert.doesNotMatch(p.texto, RAROS, d);
    assert.ok(!p.texto.includes(`= ${q.correct}.`) && (!p.texto.includes(`«${q.correct}»`) || p.texto.split('«').length > 2), d);
    if (p.marca) assert.match(X.conMarca(q), /<mark>.+<\/mark>/, d);
    // Una pregunta guardada para repasar conserva su guía
    assert.equal(X.idGuia(m, S.paraRepasar(q)), t[2], d);
  }
  assert.ok(X.pistaDe('natura', { prompt: 'x', options: ['a', 'b', 'c'], correct: 'a', why: '', tema: 'de antes' }).texto);
});

test('lección: diez pasos, primero lo nuevo con su ejemplo y como mucho dos temas (uno en 1.º y 2.º)', () => {
  mem.clear();
  for (const m of Object.keys(TEMARIO)) for (let n = 1; n <= 12; n++) {
    const L = S.learnState({}), curso = Math.ceil(n / 2);
    for (let v = 0; v < 30 && S.porEnsenar(L, m, n).length; v++) {
      const { pasos, nuevas } = S.planLeccion(L, m, n, curso);
      assert.equal(pasos.length, 10); assert.ok(nuevas.length >= 1 && nuevas.length <= (curso <= 2 ? 1 : 2));
      assert.equal(pasos[0].id, nuevas[0]); S.anotaGuias(L, m, nuevas); for (const x of temasDeNivel(m, n)) if (nuevas.includes(x.id)) L.dom[m][x.clave] = { n: 1, dia: '2999-01-01', v: 5, r: [] };
    }
    assert.deepEqual(S.porEnsenar(L, m, n), []); assert.ok(nivelHecho(L.dom, m, n));
    const { pasos, nuevas } = S.planLeccion(L, m, n, curso); assert.equal(pasos.length, 10); assert.equal(nuevas.length, 0); assert.equal(pasos[0].tipo, 'tema');
  }
});

test('solo se pregunta de lo ya explicado', () => {
  for (const m of Object.keys(TEMARIO)) for (const n of [1, 5, 8, 12]) {
    const id = X.guiasDeNivel(m, n)[0];
    for (let i = 0; i < 60; i++) assert.equal(S.preguntaVista(m, n, [id]).guia, id);
    for (let i = 0; i < 20; i++) assert.equal(S.preguntaDeGuia(m, n, id).guia, id);
    assert.ok(S.preguntaVista(m, n, []).guia);
  }
});

test('progreso: el de la 3.22 se conserva entero y los temas vistos se validan', () => {
  mem.clear();
  const q = { prompt: '7 + 5 = ?', correct: '12', options: ['12', '13'], why: 'x', tema: 'sumas' };
  const antes = { niv: { 4: { maths: 8, lengua: 7 }, 3: { medio: 6 } }, hist: { '2026-12-20': 3 }, vis: { maths: [1, 2] }, miss: { maths: ['§sumas§7 + 5 = ?|12'] }, rep: { maths: [q] }, n: 4, day: '2026-12-20' };
  const L = S.learnState({ learn: antes });
  assert.deepEqual(L.niv, { 4: { maths: 8, lengua: 7 }, 3: { natura: 6, sociales: 6 } });
  for (const k of ['hist', 'vis', 'miss', 'rep', 'n', 'day']) assert.deepEqual(L[k], antes[k], k);
  assert.deepEqual(L.guias, {});
  assert.deepEqual(S.learnState({ learn: { guias: { maths: ['cifras', 'cifras', '<b>', 3, 'constructor'], lengua: 'x', otra: ['a'] } } }).guias, { maths: ['cifras'] });
  assert.equal(S.paraRepasar({ ...q, guia: '<img>' }).guia, undefined);
});
