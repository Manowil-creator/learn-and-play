// v4.37.0 «Repasar juntos»: lo que ha fallado, para un adulto y un niño
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const mem = new Map();
globalThis.localStorage = { getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
const P = await import('../js/progress.js'), S = await import('../js/subjects.js'), J = await import('../js/juntos.js'), { guiasDeNivel } = await import('../js/guias/index.js');
const words = JSON.parse(fs.readFileSync('data/animals.json', 'utf8')).words, hoy = P.localDay(), man = P.localDay(1);
const con = porMateria => { const p = P.sanitize({ nombre: 'Lola' }), L = S.learnState(p); for (const [m, ids] of Object.entries(porMateria)) S.anotaRepaso(L, m, ids.map(([id, n]) => ({ ...S.preguntaDeGuia(m, n, id), guia: id, nivel: n }))); p.learn = L; return p; };

test('elige lo que más falla, sin pasarse, y nada si no hay fallos', () => {
  mem.clear(); assert.deepEqual(J.paraJuntos(P.sanitize(null), words), []); assert.match(J.juntosHtml(P.sanitize(null), 'Lola', words), /no tiene fallos/);
  const [a, b, c] = guiasDeNivel('maths', 7), [d] = guiasDeNivel('lengua', 5), p = con({ maths: [[a, 7], [b, 7], [b, 7], [c, 7]], lengua: [[d, 5]] });
  p.mastery = { [words[0].en]: { level: 1, ok: 0, ko: 3, due: 0 }, [words[1].en]: { level: 1, ok: 1, ko: 0, due: 0 }, [words[2].en]: { level: 4, ok: 9, ko: 5, due: 0 } };
  const l = J.paraJuntos(p, words); assert.deepEqual(l.filter(x => x.w).map(x => x.w.en), [words[0].en]); assert.equal(l.filter(x => x.mat === 'maths').length, 2); assert.ok(l.some(x => x.mat === 'lengua')); assert.ok(l.length <= J.TOPE);
  const h = J.juntosHtml(p, 'Lola', words); assert.match(h, /id="juntos"/); assert.ok(!/undefined|NaN|null/.test(h));
});
test('no da nada por aprendido: se vuelve a preguntar mañana, y las estrellas son una vez al día', () => {
  mem.clear(); const [a] = guiasDeNivel('maths', 7), p = con({ maths: [[a, 7]] }); p.learn.rep.maths[0].dia = hoy; const dom = JSON.stringify(p.learn.dom), [x] = J.paraJuntos(p, words);
  assert.equal(J.anotaJuntos(p, [{ x, como: 'si' }]), J.PREMIO); assert.equal(p.learn.rep.maths[0].dia, man); assert.equal(JSON.stringify(p.learn.dom), dom); assert.deepEqual(J.ratos(p), { [hoy]: { n: 1, si: 1 } });
  assert.equal(J.anotaJuntos(p, [{ x, como: 'no' }]), 0); assert.deepEqual(J.ratos(p), { [hoy]: { n: 2, si: 1 } }); assert.equal(p.stars, J.PREMIO);
  p.learn.rep.maths[0].dia = P.localDay(6); J.anotaJuntos(p, [{ x, como: 'si' }]); assert.equal(p.learn.rep.maths[0].dia, P.localDay(6), 'lo que ya va para más tarde no se adelanta');
  assert.deepEqual(J.ratos({ juntos: 'x' }), {}); assert.deepEqual(J.ratos({ juntos: { x: 1, [hoy]: { n: '<b>' } } }), {});
});
test('dibujos: las cifras de millar tienen su columna y no se dibujan más fichas de las que se pueden contar', async () => {
  const { dibujoMates: d } = await import('../js/material.js'), q = prompt => ({ prompt, correct: '1', options: [] });
  assert.match(d(q('En el número 3401, ¿cuánto vale la cifra 4?')), /UM/); assert.ok(!/UM/.test(d(q('En el número 846, ¿cuánto vale la cifra 8?')))); assert.equal(d(q('2 × 60 = ?')), ''); assert.match(d(q('7 × 8 = ?')), /<svg/);
});
