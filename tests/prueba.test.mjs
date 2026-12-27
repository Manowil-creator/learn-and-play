// v4.18.0: la prueba de nivel de Mates e Inglés
import test from 'node:test';
import assert from 'node:assert/strict';
const mem = new Map();
globalThis.localStorage = { getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
const P = await import('../js/progress.js'), S = await import('../js/subjects.js'), D = await import('../js/dominio.js'), Q = await import('../js/prueba.js'), X = await import('../js/destrezas.js'), F = await import('../js/fusion.js'), J = await import('../js/prueba-juego.js'), Pa = await import('../js/panel.js');
// Un niño que sabe hasta el nivel k. sabe y azar: cuánto acierta de lo que sabe y de lo que no
const hace = (m, curso, k, sabe = 1, azar = 0) => { const e = Q.empieza(m, curso); while (!Q.acabada(e)) { const n = e.n; Q.responde(e, Math.random() < (n <= k ? sabe : azar)); } return e; };

test('prueba: encuentra el primer nivel que no sabe, sin salirse de sus límites', () => {
  for (const m of Q.CON_PRUEBA) for (let c = 1; c <= 6; c++) for (let k = 0; k <= 12; k++) {
    const e = hace(m, c, k), n = Q.nivelFinal(e); assert.equal(n, Math.max(e.min, Math.min(e.max, k + 1)), `${m} ${c} ${k}`); assert.ok(e.hechas <= Q.MAX);
  }
});
test('prueba: con despistes y aciertos por suerte, casi siempre queda a un nivel como mucho, y es corta', () => {
  let bien = 0, cerca = 0, preguntas = 0; const N = 3000;
  for (let i = 0; i < N; i++) { const k = 2 + i % 6, e = hace('maths', 3, k, .9, .25), d = Math.abs(Q.nivelFinal(e) - Math.min(e.max, k + 1)); bien += d === 0; cerca += d <= 1; preguntas += e.hechas; }
  assert.ok(bien / N > .7, `exactas ${bien / N}`); assert.ok(cerca / N > .9, `cerca ${cerca / N}`); assert.ok(preguntas / N > 5 && preguntas / N < 14, `media ${preguntas / N}`);
});
test('prueba: preguntas de su nivel, sin repetir, con tres opciones o más y nunca de ordenar', () => {
  for (const m of Q.CON_PRUEBA) for (let c = 1; c <= 6; c++) for (let z = 0; z < 8; z++) {
    const e = Q.empieza(m, c), vistas = new Set(); let g = 0;
    while (!Q.acabada(e)) { const q = Q.siguiente(e, x => !x.oir); assert.equal(q.nivel, e.n); assert.ok(q.options.length >= 3 && !q.ordena && !q.oir, q.prompt); assert.ok(!vistas.has(S.huella(q)), q.prompt); vistas.add(S.huella(q)); Q.responde(e, ++g % 3 > 0); }
  }
});
test('prueba: coloca más arriba y lo que se salta queda por confirmar, sin premios', () => {
  mem.clear(); P.guardarCurso('3'); const p = P.load(), r = Q.coloca(p, hace('maths', 3, 6), '3'), L = S.learnState(p);
  assert.deepEqual([r.nivel, r.antes, r.premio, L.lvl.maths, p.stars], [7, 5, 5, 7, 5]);
  const saltados = [5, 6].flatMap(n => D.temasDeNivel('maths', n)); assert.ok(saltados.every(x => D.aprendido(L.dom, 'maths', x) && !D.comprobado(D.estadoTema(L.dom, 'maths', x))));
  assert.equal(D.cuantosGanados(L.dom, 'maths'), 0); assert.equal(X.mapaDe(L.dom, 'maths', 3).pct, 0); assert.equal(D.sabidos(L.dom, 'maths').length, 0); assert.equal(D.objetivos(L.dom, 3).min[0], 0);
  assert.equal(D.pendientes(L, 'maths').length, 0); assert.ok(!/undefined|NaN/.test(Pa.panelHtml(p, 'Ana', 'sabe')));
  const plan = S.planLeccion(L, 'maths', 7, 3); assert.ok(plan.nuevas.every(id => D.temasDeNivel('maths', 7).some(x => x.id === id))); // empieza por lo de su nivel, no por lo saltado
  // al acertarlo en un repaso, ya es suyo
  const x = saltados[0]; L.dom.maths[x.clave].dia = P.localDay(); D.anotaRespuesta(L.dom, 'maths', { guia: x.id, nivel: x.nivel, prompt: 'a' }, true, 1); assert.equal(D.cuantosGanados(L.dom, 'maths'), 1); assert.ok(D.comprobado(L.dom.maths[x.clave]));
  assert.equal(D.dominioOk(JSON.parse(JSON.stringify(L.dom))).maths[saltados[1].clave].p, 1);
});
test('prueba: coloca más abajo solo a quien aún no ha practicado, y el premio es una vez', () => {
  mem.clear(); P.guardarCurso('4'); let p = P.load(); assert.equal(Q.coloca(p, hace('ingles', 4, 4), '4').nivel, 5); assert.equal(Q.coloca(p, hace('ingles', 4, 4), '4').premio, 0); assert.equal(p.stars, 5);
  mem.clear(); P.guardarCurso('4'); p = P.load(); const L = S.learnState(p), t = D.temasDeNivel('maths', 7)[0]; L.dom.maths[t.clave] = { n: 1, dia: '2999-01-01', v: 12, r: [] }; L.lvl.maths = 8; p.learn = L;
  assert.equal(Q.coloca(p, hace('maths', 4, 3), '4').nivel, 8); assert.equal(S.learnState(p).dom.maths[t.clave].v, 12); assert.equal(D.cuantosGanados(S.learnState(p).dom, 'maths'), 1);
});
test('prueba: se propone una vez, de 2.º en adelante y solo al empezar', () => {
  mem.clear(); P.guardarCurso('3'); const p = P.load(); assert.ok(Q.seOfrece(p, 'maths', '3') && Q.seOfrece(p, 'ingles', '3')); assert.ok(!Q.seOfrece(p, 'lengua', '3') && !Q.seOfrece(p, 'maths', '1'));
  assert.match(J.filaPrueba(p, 'maths', '3'), /prueba:maths/); Q.ahoraNo(p, 'maths', '3'); assert.ok(!Q.seOfrece(p, 'maths', '3')); assert.match(J.filaPrueba(p, 'maths', '3'), /prueba:maths/);
  Q.coloca(p, hace('maths', 3, 5), '3'); assert.equal(J.filaPrueba(p, 'maths', '3'), ''); assert.match(J.pruebaFamiliaHtml(p, 'Ana', '3'), /le salió 3\.º/); assert.ok(Q.seOfrece(p, 'maths', '4')); // al cambiar de curso, otra vez
  for (const malo of [3, [], 'x', { maths: 3 }, { maths: { curso: '3', nivel: 99, dia: 'x' } }]) assert.equal(Q.hecha({ prueba: malo }, 'maths', '3'), null);
});
test('prueba: entre dos dispositivos vale la última, entera', () => {
  const a = { curso: '3', dia: '2026-12-01', nivel: 8 }, b = { curso: '3', dia: '2026-12-20', nivel: 6 }; assert.deepEqual(F.fusion(null, { p: { prueba: { maths: a } } }, { p: { prueba: { maths: b } } }).p.prueba.maths, b);
});
