// Las preguntas de más de Inglés (v4.19): al menos 40 por tema, bien escritas y sin repetir
import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
const { INGLES } = await import('../js/temario/ingles.js');
const { MAS, LEE, grupos } = await import('../js/temario/ingles-mas.js');
const temas = new Map(INGLES.flatMap(n => n.temas.map(([t, f, id]) => [id, f])));

test('cada pregunta nueva tiene respuesta, explicación y falsas que no la repiten', () => {
  for (const id in MAS) {
    assert.ok(temas.has(id), `${id} no es un tema de Inglés`);
    const vistas = new Set();
    for (const x of grupos(MAS[id])) {
      const falsas = new Set(x.pool.filter(o => o !== x.correct)), donde = `${id}: ${x.prompt}`;
      assert.ok(x.prompt && x.correct && x.why, donde); assert.ok(falsas.size >= 1, donde);
      assert.ok(![...falsas].some(o => o.toLowerCase() === x.correct.toLowerCase()), donde);
      assert.ok(x.prompt.length <= 200 && [x.correct, ...falsas].every(o => o.length <= 80), donde);
      assert.ok(!vistas.has(x.prompt), `repetida, ${donde}`); vistas.add(x.prompt);
    }
  }
});

test('cada lectura nueva cabe en la pantalla y trae cuatro preguntas completas', () => {
  for (const id in LEE) {
    assert.ok(temas.has(id), id);
    for (const t of LEE[id].trim().split(/^# /m).filter(Boolean)) {
      const [texto, ...qs] = t.trim().split('\n'); assert.ok(texto.length <= 500, texto); assert.equal(qs.length, 4, texto);
      for (const q of qs) { const p = q.split('|').map(x => x.trim()); assert.equal(p.length, 6, q); assert.equal(new Set(p.slice(1, 5)).size, 4, q); }
    }
  }
});

test('cada tema de Inglés da al menos 40 preguntas distintas', () => {
  // Los números tienen los que tienen, y la hora cambia en el dibujo del reloj
  for (const [id, f] of temas) {
    if (/^(numeros|horas)/.test(id)) continue;
    const s = new Set(); for (let i = 0; i < 6000 && s.size < 40; i++) { const q = f(); s.add(q.prompt + (q.lee || '') + (q.oir ? q.decir : '')); }
    assert.ok(s.size >= 40, `${id}: ${s.size}`);
  }
});
