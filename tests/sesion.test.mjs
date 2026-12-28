// v4.30.0 «La sesión de hoy»: 15 minutos con un botón, y cada ejercicio según lo que sabe el niño
import { test } from 'node:test';
import assert from 'node:assert/strict';
const mem = new Map();
globalThis.localStorage = { getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
const P = await import('../js/progress.js'), S = await import('../js/subjects.js'), X = await import('../js/sesion.js'), D = await import('../js/dominio.js'), F = await import('../js/familia.js'), U = await import('../js/pausa.js'), R = await import('../js/ritmo.js');

// Un niño que acierta siempre con la probabilidad dada (acierta(p) decide): devuelve los pasos de la sesión
function juega(curso, L, p, total, acierta) {
  const { nuevas, temas, faciles } = S.temasSesion(L, curso), base = X.bases(p), G = X.guionNuevo(L, nuevas), l = [];
  for (let i = 0; i < total; i++) {
    const hoy = nuevas.filter(x => (G.vistas || []).includes(x.id)).map(({ id, nivel }) => ({ mat: 'maths', clase: 'marcha', x: D.temasDeNivel('maths', nivel).find(t => t.id === id) }));
    const x = X.siguiente(G, { L, base, temas: [...temas, ...hoy], faciles, i, total }); assert.ok(x, 'siempre hay algo que preguntar');
    l.push({ ...x, meta: X.meta(G, i, total) }); if (x.p) X.aprendeDe(G, x.mat, x.id || x.q.guia || '', x.p, acierta(x, i));
  }
  return { l, G };
}

test('hasta quien empieza de cero tiene sesión, en todos los cursos: se le explica algo y se practica', () => {
  for (const c of [1, 2, 3, 4, 5, 6]) {
    mem.clear(); P.guardarCurso(String(c)); const p = P.sanitize(null), L = S.learnState(p), { l, G } = juega(c, L, p, X.cuantos(p, c, 300), () => true);
    assert.ok(l.length >= X.MIN && l.length <= X.maximo(c)); assert.ok(G.vistas.length >= 1 && G.vistas.length <= 2); assert.ok(l.every(x => x.mat === 'maths'));
  }
});
test('a quien se atasca se le cambia a algo más fácil, y a quien acierta se le sube', () => {
  mem.clear(); P.guardarCurso('3'); const p = P.sanitize(null), L = S.learnState(p);
  const mal = juega(3, L, p, 15, () => false), nivel = S.startLevel('maths', '3');
  assert.ok(mal.l.some(x => x.nivel === nivel - 1), 'sale algo del nivel anterior'); assert.ok(mal.l.filter(x => x.id === mal.l[0].id).length < 9, 'no insiste con lo mismo');
  const G = X.guionNuevo(L, []); assert.equal(X.meta(G, 0, 15), .92); assert.equal(X.meta(G, 5, 15), X.OBJETIVO); G.racha = 4; assert.ok(X.meta(G, 5, 15) < X.OBJETIVO); G.racha = -2; assert.ok(X.meta(G, 5, 15) > X.OBJETIVO);
  assert.ok(X.aMano(.4) < X.aMano(.7) && X.aMano(.7) < X.aMano(.95));
});
test('la probabilidad sigue lo que sabe: más si lo recuerda, menos si lo falla o hace mucho que toca', () => {
  const hoy = P.localDay(), f = e => X.facilidad({ n: 0, dia: '', v: 5, r: [], ...e }, 1, hoy), r = s => [...s].map((x, i) => [+x, i, 1]);
  assert.ok(f({ n: 4, dia: hoy }) > f({ n: 1, dia: hoy })); assert.ok(f({ n: 2, dia: hoy }) > f({ n: 2, dia: P.localDay(-10) }));
  assert.ok(f({ r: r('0111') }) > f({ r: r('1110') })); assert.ok(f({ r: r('1111') }) > f({}));
  const G = X.guionNuevo(S.learnState(P.sanitize(null)), []), antes = X.probabilidad(G, 0, 'maths', 'x'); X.aprendeDe(G, 'maths', 'x', antes, false); assert.ok(X.probabilidad(G, 0, 'maths', 'x') < antes);
  let p = P.sanitize(null); for (let i = 0; i < 30; i++) R.anotaRitmo(p, 'maths', 1, false, ''); assert.ok(X.bases(p).maths < X.bases(P.sanitize(null)).maths);
});
test('los repasos salen todos, repartidos, y de cualquier materia', () => {
  mem.clear(); P.guardarCurso('4'); const p = P.sanitize(null), L = S.learnState(p);
  for (const m of ['lengua', 'natura', 'maths', 'ingles', 'sociales']) L.rep[m] = [{ ...S.preguntaNueva(m, 7), n: 0, dia: P.localDay() }];
  const { l } = juega(4, L, p, 12, () => true), rep = l.map((x, i) => x.tipo === 'repaso' ? i : -1).filter(i => i >= 0);
  assert.equal(rep.length, 5); assert.ok(rep[4] - rep[0] >= 6); assert.equal(new Set(l.filter(x => x.tipo === 'repaso').map(x => x.mat)).size, 5);
});
test('dura unos 15 minutos: cuentan los de inglés y el ritmo del niño', () => {
  mem.clear(); const p = P.sanitize(null);
  assert.ok(X.cuantos(p, 4, 420) < X.cuantos(p, 4, 200)); assert.equal(X.cuantos(p, 4, 5000), X.MIN); assert.equal(X.cuantos(p, 4, 0), X.maximo(4));
  X.anotaSesion(p, { n: 12, b: 9, s: 12 * 80, t: 1300 }); assert.ok(X.cuantos(p, 4, 300) < X.cuantos(P.sanitize(null), 4, 300));
  X.paraReloj(); X.late(1e6); X.late(1e6 + 30000); assert.equal(X.segundosHoy(), 30); X.late(1e6 + 30000 + 36e5); assert.equal(X.segundosHoy(), 120); // una hora fuera cuenta como minuto y medio
  X.paraReloj(); X.late(9e6); assert.equal(X.segundosHoy(), 120);
});
test('lo guardado se comprueba y la familia lo ve', () => {
  mem.clear(); const hoy = P.localDay(), p = P.sanitize({ sesiones: { [hoy]: { n: 10, b: 99, s: 300, t: 840 }, x: 1, '2020-01-01': { n: 'a' } } });
  assert.deepEqual(X.sesiones(p), { [hoy]: { n: 10, b: 10, s: 300, t: 840 } });
  const l = b => F.sesionHtml(P.sanitize({ sesiones: { [hoy]: { n: 20, b, s: 300, t: 840 } } }), hoy);
  assert.match(l(16), /unos 14 minutos.*80 %.*a su medida/); assert.match(l(8), /más fáciles/); assert.match(l(20), /fáciles: la app irá subiendo/); assert.equal(F.sesionHtml(P.sanitize(null), hoy), '');
});
test('la sesión acaba el plan de hoy, y una lección suelta con el repaso al día también vale', () => {
  mem.clear(); const hoy = P.localDay(), con = learn => P.planHoy(P.sanitize({ lastSessionDay: hoy, learn }));
  assert.ok(con({ sdia: hoy }).hecho); assert.ok(con({ hist: { [hoy]: 1 } }).hecho); assert.ok(!con({ sdia: P.localDay(-1) }).hecho); assert.equal(S.learnState(P.sanitize({ learn: { sdia: hoy } })).sdia, hoy);
  U.guardaPausa('sesion', 3, 12, { pasos: [] }); assert.ok(U.pausa('sesion')); const k = 'lp-pausa', o = JSON.parse(mem.get(k)); o.sesion.dia = P.localDay(-1); mem.set(k, JSON.stringify(o)); assert.ok(U.pausa('sesion'), 'al día siguiente sigue'); o.sesion.t -= 4 * 864e5; mem.set(k, JSON.stringify(o)); assert.equal(U.pausa('sesion'), null);
});
test('misión: las palabras nuevas salen con dibujos y las que domina, a escribir o en frases', () => {
  const T = ['listen', 'translate', 'picture', 'sentence', 'truefalse', 'spelling', 'speaking'], n = {}, s = {}, dificil = new Set(['spelling', 'sentence', 'translate']);
  for (let k = 0; k < 200; k++) { const l = X.tiposDePalabras([undefined, undefined, undefined, 5, 5, 5, 5], T); assert.equal(l.filter(t => t === 'speaking').length, 1); assert.ok(l.every((t, i) => t !== l[i - 1])); l.forEach((t, i) => { if (t === 'speaking') return; const o = i < 3 ? n : s; o.t = (o.t || 0) + 1; o.d = (o.d || 0) + dificil.has(t); }); }
  assert.ok(n.d / n.t < .1); assert.ok(s.d / s.t > .8);
  assert.equal(X.ajustaTipo('spelling', -2, T), 'picture'); assert.equal(X.ajustaTipo('listen', 4, T), 'translate'); assert.equal(X.ajustaTipo('speaking', -3, T), 'speaking');
  for (const tipos of [['listen', 'picture', 'truefalse', 'translate', 'speaking']]) assert.equal(X.tiposDePalabras(Array(6).fill(undefined), tipos).length, 6);
});
