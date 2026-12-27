// v3.20.0 «Que se entienda»: plan de hoy, resumen sin nota, voz en los menús y ficha a medida
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const mem = new Map();
globalThis.localStorage = { getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
const P = await import('../js/progress.js'), S = await import('../js/subjects.js'), V = await import('../js/voz.js'), { paraVoz } = await import('../js/speech.js');
const { fichaDe, fichaHtml } = await import('../js/ficha-imprimir.js');
const words = fs.readdirSync('data').flatMap(f => JSON.parse(fs.readFileSync(`data/${f}`, 'utf8')).words);

test('plan de hoy: misión y lección, en cualquier orden, y su premio solo una vez al día', () => {
  const hoy = P.localDay(), p = P.sanitize({ learn: { hist: { [hoy]: 1 } } });
  assert.equal(P.cierraPlan(p), false); assert.match(P.textoPlan(p), /haz la misión/);
  p.lastSessionDay = hoy;
  assert.equal(P.cierraPlan(p), true); assert.equal(p.stars, P.PREMIO_PLAN); assert.equal(p.comboDays, 1); assert.equal(P.textoPlan(p), '¡Sesión de hoy hecha!');
  assert.equal(P.cierraPlan(p), false); assert.equal(p.stars, P.PREMIO_PLAN);
  mem.clear(); P.save(P.sanitize({ learn: { hist: { [hoy]: 2 } } }));
  const r = P.completeSession(3, 8); assert.equal(r.plan, true); assert.equal(P.load().stars, 3 + P.PREMIO_PLAN);
  assert.equal(P.completeSession(3, 8).plan, false);
});

test('plan de hoy: Friends Stars ya no cuenta para el premio diario', () => {
  assert.ok(!/comboDays|Día completo/.test(fs.readFileSync('friends-stars/index.html', 'utf8')));
});

test('resumen: concuerda en singular y plural y no pone nota', () => {
  assert.equal(P.resumen(8, 3), 'Hoy has practicado 8. Ya te salen 3 y otro día repasamos las otras.');
  assert.equal(P.resumen(8, 7), 'Hoy has practicado 8. Ya te salen 7 y otro día repasamos la otra.');
  assert.equal(P.resumen(8, 1), 'Hoy has practicado 8. Ya te sale 1 y otro día repasamos las otras.');
  assert.match(P.resumen(8, 8), /todas/); assert.match(P.resumen(8, 0), /Otro día las repasamos/);
});

test('voz: puesta en 1.º y 2.º, y cada jugador guarda la suya', () => {
  mem.clear(); P.guardarCurso('1'); assert.equal(V.conVoz(), true);
  P.guardarCurso('4'); assert.equal(V.conVoz(), false); V.ponNivelVoz(V.JUSTO); assert.equal(V.conVoz(), true); assert.equal(V.nivelVoz(), V.JUSTO);
  P.elegirPerfil('perfil-2'); P.guardarCurso('5'); assert.equal(V.conVoz(), false);
  assert.equal(paraVoz('<b>7 − 1 = ?</b> «hola» ____ en 2.º'), '7 menos 1 hola … en segundo');
});

test('ficha: lleva lo pendiente primero, cabe en papel y no imprime preguntas de escuchar', () => {
  mem.clear();
  for (const c of '123456') {
    P.guardarCurso(c);
    const p = P.sanitize({ mastery: { cat: { level: 0, ok: 0, ko: 2, due: 1 }, dog: { level: 5, ok: 5, ko: 0, due: 1 } } }), L = S.learnState(p);
    const q = S.mathQ(+c * 2 - 1), oir = { prompt: 'Escucha. ¿Qué número es?', correct: '1', options: ['1', '2', '3', '4'], why: '', decir: 'one', oir: true };
    S.anotaRepaso(L, 'maths', [q]); S.anotaRepaso(L, 'ingles', [oir]); p.learn = L;
    const f = fichaDe(p, c, words);
    assert.equal(f.palabras.length, 6); assert.equal(f.palabras[0].w.en, 'cat'); assert.ok(f.palabras[0].repaso);
    assert.equal(new Set(f.palabras.map(x => x.w.es)).size, 6);
    assert.equal(f.maths.length, 5); assert.equal(S.clave(f.maths[0].q), S.clave(q)); assert.equal(f.lengua.length, 5); assert.equal(f.ingles.length, 0); assert.equal(f.natura.length + f.sociales.length, 0);
    assert.ok(!/undefined|NaN/.test(fichaHtml(f, c, 'Ana')));
  }
});

test('misión: ningún mensaje se va solo', () => {
  assert.ok(!fs.readFileSync('js/session.js', 'utf8').includes('setTimeout'));
});
