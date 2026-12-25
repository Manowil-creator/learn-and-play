// v3.43.0 «Pausa y ritmo»: dejar una lección a medias y seguirla, y a qué ritmo responde cada niño
import test from 'node:test';
import assert from 'node:assert/strict';
const mem = new Map();
globalThis.localStorage = { getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
const P = await import('../js/progress.js'), S = await import('../js/subjects.js'), G = await import('../js/guias/index.js'), A = await import('../js/pausa.js'), R = await import('../js/ritmo.js'), F = await import('../js/familia.js');
const Real = Date; let extra = 0;
globalThis.Date = class extends Real { constructor(...a) { a.length ? super(...a) : super(Real.now() + extra); } static now() { return Real.now() + extra; } };
const pasan = d => { extra += d * 86400000; };

test('pausa: cada lección en su sitio, por jugador y por curso, y la última primero', () => {
  mem.clear(); P.guardarCurso('3');
  A.guardaPausa('maths', 4, 10, { a: 1 }); extra += 1000; A.guardaPausa('mision', 2, 10, { b: 2 }); A.guardaPausa(A.idPausa('maths', 3), 1, 10, { c: 3 });
  assert.deepEqual(A.pausa('maths').e, { a: 1 }); assert.deepEqual(A.pausa('maths:3').e, { c: 3 }); assert.equal(A.pausas().at(-1).id, 'maths'); assert.equal(A.pausas().length, 3);
  P.guardarCurso('4'); assert.deepEqual(A.pausas(), []); P.guardarCurso('3');
  P.elegirPerfil('perfil-2'); assert.equal(A.pausa('maths'), null); P.elegirPerfil('');
  A.quitaPausa('maths'); assert.equal(A.pausa('maths'), null); assert.ok(A.pausa('mision')); A.borraPausas(); assert.deepEqual(A.pausas(), []);
});

test('pausa: caduca a los tres días, y el repaso al acabar el día; lo estropeado no molesta', () => {
  mem.clear(); A.guardaPausa('maths', 4, 10, {}); A.guardaPausa('repaso', 1, 5, {}); assert.ok(A.pausa('repaso'));
  pasan(1); assert.equal(A.pausa('repaso'), null); assert.ok(A.pausa('maths')); pasan(2.1); assert.equal(A.pausa('maths'), null);
  for (const x of ['', 'no', '[]', 'null', '{"maths":3}', '{"maths":null}']) { mem.set('lp-pausa', x); assert.deepEqual(A.pausas(), []); }
});

test('pausa: cualquier pregunta se guarda y se recupera igual', () => {
  const ida = (q, d) => q && assert.deepEqual(JSON.parse(JSON.stringify(q)), Object.fromEntries(Object.entries(q).filter(([, v]) => v !== undefined)), d);
  for (const [m, niveles] of Object.entries(S.TEMARIO)) niveles.forEach((n, i) => n.temas.forEach(t => { ida(S.preguntaDeGuia(m, i + 1, t[2]), t[2]); ida(G.medioDe(m, t[2], t[0]), t[2]); ida(G.retoDe(m, t[2], t[0]), t[2]); }));
});

test('ritmo: se espera más tiempo si hay más que leer o que escribir, y menos en cursos altos', () => {
  const e = (o, c) => R.esperado({ materia: 'lengua', letras: 60, ...o }, c);
  assert.ok(e({}, 1) > e({}, 3) && e({}, 3) > e({}, 6)); assert.ok(e({ letras: 400 }, 4) > 3 * e({}, 4)); assert.ok(e({ modo: 'escribir', n: 8 }, 4) > e({}, 4)); assert.ok(e({ oye: 60 }, 4) > e({}, 4));
  assert.equal(R.proporcion(10, 10), 1); assert.equal(R.proporcion(.1, 10), null); assert.equal(R.proporcion(600, 10), null); assert.equal(R.letrasDe('<b>hola</b>', ['uno', 2], undefined), 10);
});

test('ritmo: guarda las últimas de cada materia y no admite basura', () => {
  const p = {}; for (let i = 0; i < 60; i++) R.anotaRitmo(p, 'maths', 1 + i / 100, true, 'sumas');
  R.anotaRitmo(p, 'maths', null, true); R.anotaRitmo(p, 'otra', 1, true);
  assert.equal(p.ritmo.maths.length, R.MEDIDAS); assert.ok(Math.abs(p.ritmo.maths.at(-1)[0] - 1.59) < 1e-9); assert.deepEqual(Object.keys(p.ritmo), ['maths']);
  assert.deepEqual(R.medidas({ ritmo: { maths: [['x', 1], [99, 1], null, [1, 5, '<b>'], [1, 0, 'ok']] } }).maths, [[1, 1, ''], [1, 0, 'ok']]); assert.equal(R.medidas({ ritmo: 'no' }).maths.length, 0);
});

const con = l => ({ ritmo: Object.fromEntries(Object.entries(l).map(([m, [n, r, ok, id = '']]) => [m, [...Array(n)].map((_, i) => [r, i < n * ok ? 1 : 0, id])])) });
test('ritmo: distingue rápido, normal y despacio, y si acierta', () => {
  assert.deepEqual(R.interpreta(con({ maths: [12, 1, 1] })), { faltan: 8 });
  for (const [r, v] of [[.4, 'rapido'], [1, 'normal'], [2, 'lento']]) for (const [ok, a] of [[1, 'bien'], [.65, 'medio'], [.3, 'flojo']]) { const x = R.interpreta(con({ maths: [20, r, ok], lengua: [20, r, ok] })); assert.equal(x.ritmo, v); assert.equal(x.acierto, a); assert.ok(R.FRASES[v][a]); }
});

test('ritmo: compara cada materia con el ritmo del propio niño y dice qué sabe pero despacio', () => {
  const id = S.TEMARIO.maths[6].temas[0][2], x = R.interpreta(con({ maths: [12, 2, 1, id], lengua: [12, 1, 1], natura: [12, 1, 1], ingles: [12, .5, 1] })), de = m => x.materias.find(y => y.mat === m).ritmo;
  assert.equal(x.ritmo, 'normal'); assert.equal(de('maths'), 'lento'); assert.equal(de('ingles'), 'rapido'); assert.equal(de('lengua'), 'normal'); assert.deepEqual(x.despacio, [{ mat: 'maths', id }]);
  // Quien va despacio en todo no tiene materias despacio: ese es su ritmo
  assert.ok(R.interpreta(con({ maths: [12, 2.2, 1], lengua: [12, 2.2, 1] })).materias.every(y => y.ritmo === 'normal'));
});

test('ritmo: la familia lo lee sin huecos y con lo que falta si aún es pronto', () => {
  mem.clear(); P.guardarCurso('4'); const id = S.TEMARIO.maths[6].temas[0][2];
  for (const p of [{}, con({ maths: [19, 1, 1] }), con({ maths: [12, 2, 1, id], lengua: [12, 1, .5], ingles: [12, .5, 1] })]) assert.doesNotMatch(F.ritmoHtml(p), /undefined|NaN|null|\[object/);
  assert.match(F.ritmoHtml(con({ maths: [19, 1, 1] })), /falta 1 respuesta/); assert.match(F.ritmoHtml(con({ maths: [12, 2, 1, id], lengua: [12, 1, 1], natura: [12, 1, 1] })), /más despacio en Mates.*Acierta, pero aún despacio/s);
  const p = P.sanitize(con({ maths: [20, 1, 1] })); P.marcarDia(p); assert.match(F.semanaHtml(p, 'Leo', ''), /A qué ritmo responde/);
});
