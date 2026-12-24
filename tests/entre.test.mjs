// Ejercicio entre partidas: rotación de materias, preguntas y premio
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const mem = new Map();
globalThis.localStorage = { getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
const { estado, siguienteMateria, hayEjercicio, dejarEjercicio, guardarEjercicio, preguntaIngles } = await import('../js/entre.js');
const { load, save } = await import('../js/progress.js');
const { guiasDeNivel } = await import('../js/guias/index.js');

test('salen las tres materias antes de repetir y nunca dos veces seguidas la misma', () => {
  mem.clear();
  const orden = [];
  for (let i = 0; i < 60; i++) {
    dejarEjercicio();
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

test('premio y nivel: perfecto sube sin salir de su curso, uno o ninguno baja, y siempre entre 1 y 12', () => {
  mem.clear();
  guardarEjercicio('maths', 7, 3, []); assert.equal(load().learn.lvl.maths, 7); // aún hay temas de este nivel sin explicar: no sube
  save({ ...load(), stars: 0, learn: { ...load().learn, guias: { maths: [7, 8].flatMap(n => guiasDeNivel('maths', n)) } } });
  guardarEjercicio('maths', 7, 3, []); assert.equal(load().learn.lvl.maths, 8); assert.equal(load().stars, 3);
  guardarEjercicio('maths', 8, 3, []); assert.equal(load().learn.lvl.maths, 8); // 8 es el final de 4.º: no pasa a 5.º con tres preguntas
  guardarEjercicio('maths', 4, 2, []); assert.equal(load().learn.lvl.maths, 4);
  guardarEjercicio('maths', 1, 0, ['x']); assert.equal(load().learn.lvl.maths, 1);
  assert.deepEqual(load().learn.miss.maths, ['x']);
});

test('estado: tolera datos importados con formas raras', () => {
  assert.deepEqual(estado({ entre: { pendiente: 'sí', cola: ['toString', 4, 'maths'], ultima: 3 } }), { pendiente: false, cola: ['maths'], ultima: '' });
  assert.deepEqual(estado({}), { pendiente: false, cola: [], ultima: '' });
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
