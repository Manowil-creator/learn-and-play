// Las preguntas de más de Sociales (desde la v4.26): 1.º a 6.º, al menos 40 por tema, bien escritas y sin repetir
import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
const { SOCIALES } = await import('../js/temario/sociales.js');
const { MAS } = await import('../js/temario/sociales-mas.js');
const { fichas } = await import('../js/temario/lengua-mas.js');
const cursos = [0, 2, 4, 6, 8, 10].map(i => SOCIALES.slice(i, i + 2)).map(l => { const m = new Map(); for (const n of l) for (const [, f, id] of n.temas) m.set(id, f); return m; });
const temas = new Set(SOCIALES.flatMap(n => n.temas.map(t => t[2])));

test('cada pregunta nueva tiene respuesta, explicación y falsas que no la repiten', () => {
  const casa = new Map();
  for (const id in MAS) {
    assert.ok(temas.has(id), `${id} no es un tema de Sociales`);
    for (const x of fichas(MAS[id])) {
      const falsas = [...new Set(x.pool)].filter(o => o !== x.correct), donde = `${id}: ${x.prompt}`, clave = x.prompt + '|' + x.correct;
      assert.ok(x.prompt && x.correct && x.why && falsas.length && falsas.every(Boolean), donde);
      assert.ok(!/%|@/.test(x.prompt + x.why), donde);
      assert.ok(x.prompt.length <= 200 && [x.correct, ...falsas].every(o => o.length <= 80), donde);
      assert.ok(!casa.has(clave), `repetida en ${casa.get(clave)}, ${donde}`); casa.set(clave, id);
    }
  }
});

test('la respuesta de cada grupo está entre sus opciones', () => {
  for (const id in MAS) { let ops = []; for (const l of MAS[id].trim().split('\n')) { const p = l.replace(/^> /, '').split('|').map(x => x.trim()); if (l[0] === '>') ops = p[0] === 'x' ? [] : p[0].split(';').map(x => x.trim()); else if (p.length === 2) assert.ok(ops.includes(p[1]), `${id}: ${l}`); } }
});

test('cada tema de Sociales de 1.º a 6.º da al menos 40 preguntas distintas', () => {
  for (const m of cursos) for (const [id, f] of m) {
    const s = new Set(); for (let i = 0; i < 8000 && s.size < 40; i++) { const q = f(); s.add(q.prompt + q.correct); }
    assert.ok(s.size >= 40, `${id}: ${s.size}`);
  }
});
