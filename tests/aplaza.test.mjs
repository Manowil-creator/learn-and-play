// v4.69 «Aún no lo he dado»: aplazar un tema y que no salga en ningún sitio hasta que toque
import test from 'node:test';
import assert from 'node:assert/strict';
const mem = new Map();
globalThis.localStorage = { getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
const P = await import('../js/progress.js'), S = await import('../js/subjects.js'), A = await import('../js/aplaza.js'), D = await import('../js/dominio.js'), X = await import('../js/sesion.js'), R = await import('../js/retos.js'), F = await import('../js/ficha-imprimir.js'), V = await import('../js/aplaza-panel.js'), { fusion } = await import('../js/fusion.js');
const copia = x => JSON.parse(JSON.stringify(x));
// Un niño de 2.º que va por el nivel 5 (3.º), donde están las divisiones
const leo = (lvl = 5) => { mem.clear(); P.guardarCurso('2'); return S.learnState(P.sanitize({ learn: { niv: { 2: { maths: lvl } } } })); };
const DIV = ['dividir', 'problemas2', 'queCuenta3', 'division3', 'inversas'];

test('un tema aplazado, y los que dependen de él, no salen en lecciones, sesión, repasos ni juegos', () => {
  const L = leo(); L.guias.maths = ['tablas', 'dividir', 'problemas2', 'sumar999']; const q = S.preguntaDeGuia('maths', 5, 'dividir'); L.rep.maths = [{ ...S.paraRepasar(q), dia: P.localDay() }, { ...S.paraRepasar(S.preguntaDeGuia('maths', 5, 'sumar999')), dia: P.localDay() }]; L.miss.maths = [S.entrada(q)];
  A.aplaza(L, 'maths', 'dividir', 5); const no = A.sinDar(L, 'maths'); DIV.forEach(id => assert.ok(no.has(id), id)); assert.ok(!no.has('tablas'));
  assert.deepEqual(L.guias.maths, ['tablas', 'sumar999']); assert.equal(L.rep.maths.length, 1); assert.equal(L.miss.maths.length, 0); assert.ok(D.pendientes(L, 'maths').every(x => x.q.guia === 'sumar999'));
  assert.ok(S.porEnsenar(L, 'maths', 5).every(id => !no.has(id)));
  for (let i = 0; i < 200; i++) { assert.ok(!no.has(S.preguntaNueva('maths', 5, [], '', true, no).guia)); assert.ok(!no.has(S.preguntaVista('maths', 5, ['dividir', 'tablas'], [], '', false, no).guia)); assert.ok(S.planLeccion(L, 'maths', 5, 2).pasos.every(x => !no.has(x.id))); }
  const T = S.temasSesion(L, 2); assert.ok([...T.nuevas, ...T.temas.map(t => t.x), ...T.faciles.map(t => t.x)].every(x => !no.has(x.id)));
  const p = P.sanitize({ learn: copia(L) }); P.save(p); assert.deepEqual(S.learnState(P.load()).apl, L.apl);
  for (let i = 0; i < 40; i++) { const c = R.preguntaCorta('maths', 5); assert.ok(!c || !/÷/.test(c.prompt)); assert.ok(R.parejasMates(5).every(x => !/÷/.test(x.id))); }
  assert.ok(F.fichaDe(p, '2', []).maths.every(x => !no.has(x.q.guia)));
});
test('la sesión entera de quien aplaza las divisiones no lleva ninguna', () => {
  const L = leo(); A.aplaza(L, 'maths', 'dividir', 5); const no = A.sinDar(L, 'maths'), { nuevas, temas, faciles } = S.temasSesion(L, 2), G = X.guionNuevo(L, nuevas), base = X.bases(P.sanitize(null));
  for (let i = 0; i < 14; i++) { const hoy = nuevas.filter(x => (G.vistas || []).includes(x.id)).map(({ id, nivel }) => ({ mat: 'maths', clase: 'marcha', x: D.temasDeNivel('maths', nivel).find(t => t.id === id) })), x = X.siguiente(G, { L, base, temas: [...temas, ...hoy], faciles, i, total: 14 }); assert.ok(x); assert.ok(!no.has(x.id), x.id); }
});
test('no frena para subir de nivel, salvo que se aplace todo; lo que ya sabe no se toca', () => {
  const L = leo(), pon = id => { const x = D.temasDeNivel('maths', 5).find(x => x.id === id); L.dom.maths[x.clave] = { n: 1, dia: P.localDay(2), v: 5, r: [] }; };
  D.temasDeNivel('maths', 5).filter(x => !DIV.includes(x.id)).forEach(x => pon(x.id)); assert.ok(!D.nivelHecho(L.dom, 'maths', 5));
  A.aplaza(L, 'maths', 'dividir', 5); assert.ok(D.nivelHecho(L.dom, 'maths', 5, A.sinDar(L, 'maths'))); assert.ok(S.subeNivel(L, 'maths', '2')); assert.equal(L.lvl.maths, 6);
  assert.ok(!D.nivelHecho(L.dom, 'maths', 5, new Set(D.temasDeNivel('maths', 5).map(x => x.id))));
  const M = leo(); M.dom.maths['5:problemas2'] = { n: 2, dia: P.localDay(3), v: 9, r: [] }; A.aplaza(M, 'maths', 'dividir', 5); assert.ok(!A.sinDar(M, 'maths').has('problemas2')); assert.ok(M.dom.maths['5:problemas2']); assert.ok(!A.aplazable(M, 'maths', 'problemas2')); assert.ok(!A.aplazable(M, 'lengua', 'lectura'));
});
test('vuelve: lo de su curso, al mes y cada vez más tarde; lo de uno más alto, al llegar a él o cuando lo diga la familia', () => {
  const L = leo(4); A.aplaza(L, 'maths', 'repartir', 4); assert.equal(L.apl.maths.repartir.d, P.localDay(30)); assert.ok(!L.apl.maths.repartir.c);
  L.apl.maths.repartir.d = P.localDay(); assert.equal(A.sinDar(L, 'maths').size, 0); assert.ok(S.porEnsenar(L, 'maths', 4).includes('repartir'));
  A.aplaza(L, 'maths', 'repartir', 4); assert.equal(L.apl.maths.repartir.d, P.localDay(60));
  const M = leo(); A.aplaza(M, 'maths', 'dividir', 5); M.apl.maths.dividir.d = P.localDay(-5); assert.ok(A.sinDar(M, 'maths').has('dividir')); P.guardarCurso('3'); assert.equal(A.sinDar(M, 'maths').size, 0); P.guardarCurso('2');
  A.retoma(M, 'maths', 'dividir'); assert.ok(S.porEnsenar(M, 'maths', 5).includes('dividir'));
});
test('aunque se aplacen todos los temas del nivel, siempre hay qué preguntar', () => {
  const L = leo(3); for (const x of D.temasDeNivel('maths', 3)) if (A.aplazable(L, 'maths', x.id)) A.aplaza(L, 'maths', x.id, 3);
  const no = A.sinDar(L, 'maths'); for (let i = 0; i < 30; i++) { assert.ok(!no.has(S.preguntaNueva('maths', 3, [], '', true, no).guia)); const T = S.temasSesion(L, 2); assert.ok(T.temas.length); assert.ok(T.temas.every(t => !no.has(t.x.id))); assert.equal(S.planLeccion(L, 'maths', 3, 2).pasos.length, 10); }
});
test('se guarda bien: sin basura, y al unir dos dispositivos no se pierde ni vuelve lo quitado', () => {
  leo(); const l = apl => S.learnState(P.sanitize({ learn: { apl } })).apl;
  assert.deepEqual(l({ maths: { dividir: { d: '2030-01-01', n: 99, c: 3 }, nada: { d: '2030-01-01' }, tablas: { d: 'x' } }, otra: {} }), { maths: { dividir: { d: '2030-01-01', n: 3, c: 3 } } }); assert.deepEqual(l([1]), {});
  const con = apl => ({ p: { stars: 1, learn: { apl } } }), x = { maths: { dividir: { d: '2030-01-01', n: 1 } } }, y = { maths: { tabla1: { d: '2030-02-01', n: 1 } } };
  assert.deepEqual(Object.keys(fusion(con({ maths: {} }), con(x), con(y)).p.learn.apl.maths).sort(), ['dividir', 'tabla1']);
  assert.deepEqual(fusion(con(x), con({ maths: {} }), con(x)).p.learn.apl, { maths: {} });
});
test('la familia ve lo aplazado, puede quitarlo y añadir otros', () => {
  const L = leo(); A.aplaza(L, 'maths', 'dividir', 5); const h = V.aplazadosHtml(P.sanitize({ learn: L }), 'Leo');
  assert.match(h, /aún no ha dado \(1\)/); assert.match(h, /hasta que esté en 3\.º/); assert.match(h, /data-retoma="maths:dividir"/); assert.match(h, /value="maths:5:tablas"/); assert.ok(!/value="maths:5:dividir"/.test(h)); assert.ok(!/undefined/.test(h));
});
