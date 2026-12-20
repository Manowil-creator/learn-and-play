// Ejecutar: node --test tests/*.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
const { mathQ, lenQ, medioQ } = await import('../js/subjects.js');

test('mathQ: 4 opciones distintas que incluyen la correcta, en los 8 niveles', () => {
  for (let lvl = 1; lvl <= 8; lvl++) for (let i = 0; i < 500; i++) {
    const q = mathQ(lvl);
    assert.equal(q.options.length, 4, `${q.prompt}`);
    assert.equal(new Set(q.options).size, 4, `${q.prompt} ${q.options}`);
    assert.ok(q.options.includes(q.correct), q.prompt);
    assert.ok(q.options.every(o => Number.isInteger(o) && o >= 0), q.prompt);
    assert.ok(q.why && q.prompt);
  }
});

for (const [name, gen] of [['lenQ', lenQ], ['medioQ', medioQ]]) test(`${name}: 4 opciones distintas con la correcta, en los 8 niveles`, () => {
  for (let lvl = 1; lvl <= 8; lvl++) for (let i = 0; i < 600; i++) {
    const q = gen(lvl), o = q.options.map(String);
    assert.equal(o.length, 4, `${q.prompt} ${o}`);
    assert.equal(new Set(o).size, 4, `${q.prompt} ${o}`);
    assert.ok(o.includes(String(q.correct)), q.prompt);
    assert.ok(q.why && q.prompt);
  }
});
