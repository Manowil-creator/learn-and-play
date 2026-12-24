// Ejercicio entre partidas: rotación de materias, preguntas y premio
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const mem = new Map();
globalThis.localStorage = { getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
const { estado, siguienteMateria, hayEjercicio, dejarEjercicio, guardarEjercicio, preguntaIngles, CADA } = await import('../js/entre.js');
const { load, save, localDay, completeSession, cierraPlan } = await import('../js/progress.js');
const { learnState } = await import('../js/subjects.js'), { temasDeNivel } = await import('../js/dominio.js');

test('salen las tres materias antes de repetir y nunca dos veces seguidas la misma', () => {
  mem.clear();
  const orden = [];
  for (let i = 0; i < 60; i++) {
    for (let k = 0; k < CADA; k++) { assert.ok(!hayEjercicio()); dejarEjercicio(); }
    assert.ok(hayEjercicio());
    const p = load(); p.entre = siguienteMateria(estado(p)); save(p); // lo que hace el ejercicio al abrirse
    const m = p.entre.cola[0];
    guardarEjercicio(m, 3, 2, []);
    assert.ok(!hayEjercicio());
    orden.push(m);
  }
  for (let i = 0; i < 60; i += 3) assert.equal(new Set(orden.slice(i, i + 3)).size, 3);
  for (let i = 1; i < 60; i++) assert.notEqual(orden[i], orden[i - 1]);
});

test('con el plan de hoy hecho no se pregunta más, y las partidas de otro día no cuentan', () => {
  mem.clear(); for (let k = 0; k < CADA + 3; k++) dejarEjercicio();
  assert.ok(hayEjercicio()); completeSession(5, 8); assert.ok(hayEjercicio()); // falta la lección
  const p = load(), L = learnState(p); L.hist[localDay()] = 1; p.learn = L; cierraPlan(p); save(p);
  assert.ok(!hayEjercicio()); for (let k = 0; k < 20; k++) dejarEjercicio(); assert.ok(!hayEjercicio());
  mem.clear(); save({ ...load(), entre: { n: 9, dia: localDay(-1), cola: [], ultima: '' } }); assert.ok(!hayEjercicio());
  save({ ...load(), entre: { pendiente: true } }); assert.ok(!hayEjercicio()); // lo que dejaba la 3.26
});

test('premio y nivel: sube al completar los temas del nivel, sin salir de su curso, y tres preguntas nunca bajan', () => {
  mem.clear(); localStorage.setItem('learn-and-play-curso', '4');
  const sabe = (...niveles) => { const p = load(), L = learnState(p); for (const n of niveles) for (const x of temasDeNivel('maths', n)) L.dom.maths[x.clave] = { n: 1, dia: '2999-01-01', v: 9, r: [] }; p.learn = L; save(p); };
  guardarEjercicio('maths', 7, 3, []); assert.equal(load().learn.lvl.maths, 7); assert.equal(load().stars, 3); // acertar tres no basta
  sabe(7); guardarEjercicio('maths', 7, 0, ['x']); assert.equal(load().learn.lvl.maths, 8);
  sabe(8); guardarEjercicio('maths', 8, 3, []); assert.equal(load().learn.lvl.maths, 8); // 8 es el final de 4.º
  guardarEjercicio('maths', 4, 0, []); assert.equal(load().learn.lvl.maths, 4);
  assert.deepEqual(load().learn.miss.maths, ['x']);
});

test('estado: tolera datos importados con formas raras', () => {
  assert.deepEqual(estado({ entre: { pendiente: true, n: 'x', dia: localDay(), cola: ['toString', 4, 'maths'], ultima: 3 } }), { n: 0, dia: localDay(), cola: ['maths'], ultima: '' });
  assert.deepEqual(estado({}), { n: 0, dia: localDay(), cola: [], ultima: '' });
});

test('inglés: cada pregunta tiene opciones distintas y una sola correcta, en todos los temas y cursos', () => {
  for (const f of fs.readdirSync('data')) {
    const { words } = JSON.parse(fs.readFileSync(`data/${f}`, 'utf8'));
    for (let c = 1; c <= 6; c++) for (let i = 0; i < 40; i++) {
      const q = preguntaIngles(words, c), v = q.options.map(o => o.v);
      assert.equal(v.length, 4, `${f}: ${q.prompt}`);
      assert.equal(new Set(v).size, 4, `${f}: ${q.prompt} ${v}`);
      assert.ok(v.includes(q.correct));
    }
  }
});
