// Las preguntas de más de Lengua (v4.20 a v4.22): de 1.º a 6.º, al menos 40 por tema, bien escritas y sin repetir
import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
const { LENGUA } = await import('../js/temario/lengua.js');
const { MAS, OYE, fichas } = await import('../js/temario/lengua-mas.js');
const cursos = [0, 2, 4, 6, 8, 10].map(i => LENGUA.slice(i, i + 2)).map(l => { const m = new Map(); for (const n of l) for (const [, f, id] of n.temas) m.set(id, [...(m.get(id) || []), f]); return m; });
const temas = new Set(cursos.flatMap(m => [...m.keys()]));

test('cada pregunta nueva tiene respuesta, explicación y falsas que no la repiten', () => {
  const casa = new Map();
  for (const id in MAS) {
    assert.ok(temas.has(id), `${id} no es un tema de Lengua`);
    for (const x of fichas(MAS[id])) {
      const falsas = new Set(x.pool.filter(o => o !== x.correct)), donde = `${id}: ${x.prompt}`, clave = x.prompt + '|' + x.correct + '|' + (x.lee || '');
      assert.ok(x.prompt && x.correct && x.why, donde); assert.ok(falsas.size >= 1, donde);
      assert.ok(![...falsas].some(o => !o || (o === 'x' && x.correct !== 's') || o === 'X'), donde);
      assert.ok(!/%|@/.test(x.prompt + x.why), donde);
      assert.ok(x.prompt.length <= 200 && [x.correct, ...falsas].every(o => o.length <= 80) && (x.lee || '').length <= 500, donde);
      assert.ok(!casa.has(clave), `repetida en ${casa.get(clave)}, ${donde}`); casa.set(clave, id);
    }
  }
});

test('lo que se escucha trae pregunta, respuesta y tres falsas', () => {
  for (const id in OYE) for (const x of OYE[id]) { assert.equal(x.length, 6, x[0]); assert.equal(new Set(x.slice(2)).size, 4, x[1]); }
});

test('cada tema de Lengua de 1.º a 6.º da al menos 40 preguntas distintas', () => {
  for (const m of cursos) for (const [id, fs] of m) {
    // En el orden alfabético cambian las cuatro palabras, no la pregunta
    const s = new Set(); for (let i = 0; i < 8000 && s.size < 40; i++) { const q = fs[i % fs.length](); s.add(q.prompt + q.correct + (q.lee || '') + (q.oir ? q.decir : '') + (q.ordena || '') + (id === 'alfabeto' ? [...q.options].sort() : '')); }
    assert.ok(s.size >= 40, `${id}: ${s.size}`);
  }
});
