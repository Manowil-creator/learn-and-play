// Retos dentro de los juegos: preguntas cortas, reglas, familias, parejas, misiones y lo que se guarda
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const mem = new Map();
globalThis.localStorage = { getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
const R = await import('../js/retos.js');
const { load, save } = await import('../js/progress.js');
const NIV = [...Array(12)].map((_, i) => i + 1), VECES = 40;
const TEMAS = ['animals', 'food', 'farm', 'sea', 'transport', 'house', 'clothes', 'nature', 'sports', 'school', 'body', 'music'];
const palabras = R.unicas(TEMAS.flatMap(t => JSON.parse(fs.readFileSync(new URL(`../data/${t}.json`, import.meta.url))).words));
// Valor de «3×4», «50 %», «0,5», «2/4»…
const valor = t => { const s = t.replace(/\s/g, '').replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/').replace(/,/g, '.').replace(/2([⁰¹²³⁴⁵⁶⁷⁸⁹]+)$/, (_, e) => `2**${[...e].map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join('')}`).replace(/([\d.]+)%de(\d+)/, '$1*$2/100').replace(/^([\d.]+)%$/, '$1/100'); assert.match(s, /^[\d.+\-*/()]+$/, t); return Math.round(Function(`return ${s}`)() * 1e6) / 1e6; };

test('preguntas cortas: caben, con una sola correcta y sin repetir opciones, en todas las materias y niveles', () => {
  for (const m of ['maths', 'ingles', 'lengua', 'natura', 'sociales']) for (const l of NIV) for (const n of [3, 4]) for (let i = 0; i < 10; i++) {
    const q = R.preguntaCorta(m, l, { n, rapido: n === 4 });
    assert.equal(q.ops.length, n); assert.equal(new Set(q.ops.map(o => o.t)).size, n); assert.equal(q.ops.filter(o => o.ok).length, 1);
    assert.ok(q.prompt.length <= 36 && q.ops.every(o => o.t.length <= 9), q.prompt);
    assert.ok(q.solucion && !/_|= \?/.test(q.solucion), q.solucion);
  }
});
test('si ya se han visto todas las cortas de una materia se pregunta mates, nunca se queda sin pregunta', () => {
  const vistas = []; let otra = false;
  for (let i = 0; i < 150; i++) { const q = R.preguntaCorta('natura', 1, { vistas }); if (q.materia === 'maths') otra = true; else vistas.push(R.huellaDe(q)); }
  assert.ok(otra);
});
test('palabra y dibujo: una correcta, dibujos distintos y palabras de su curso', () => {
  for (const c of [1, 2, 3, 4, 5, 6]) for (let i = 0; i < VECES; i++) {
    const q = R.preguntaPalabra(palabras, c, { n: 4 });
    assert.equal(q.ops.filter(o => o.ok).length, 1); assert.equal(new Set(q.ops.map(o => o.art || o.t)).size, 4);
  }
});
test('reglas de la fruta: lo que cumple y lo que no nunca se mezclan', () => {
  for (const l of NIV) for (let i = 0; i < VECES; i++) for (const g of [R.reglaMates(l), R.reglaPalabras(Math.ceil(l / 2))]) {
    const si = new Set([...Array(60)].map(g.si)); for (let k = 0; k < 60; k++) assert.ok(!si.has(g.no()), g.texto);
  }
});
test('bolas: cuatro familias de cuatro; dentro valen lo mismo y entre ellas no', () => {
  for (const l of NIV) for (let i = 0; i < VECES; i++) {
    const f = R.familias(l, false); assert.equal(f.length, 4); assert.equal(new Set(f.map(x => valor(x.n))).size, 4);
    for (const x of f) { assert.equal(x.l.length, 4); assert.equal(new Set(x.l).size, 4, x.l.join()); for (const t of x.l) assert.equal(valor(t), valor(x.n), `${t} en ${x.n}`); }
  }
  assert.equal(new Set(R.familias(1, true).flatMap(x => x.l)).size, 16);
});
test('memoria: seis parejas sin cartas repetidas que confundan', () => {
  for (const l of NIV) for (let i = 0; i < 15; i++) {
    const p = R.parejasMates(l); assert.equal(p.length, 6);
    assert.equal(new Set(p.flatMap(x => [x.a.t, x.b.t])).size, 12);
    for (const x of p) if (valor(x.a.t).toString().length < 6) assert.ok(Math.abs(valor(x.a.t) - valor(x.b.t)) < 1e-3, x.dice);
  }
  for (const c of [1, 3, 6]) assert.equal(R.parejasPalabras(palabras, c).length, 6);
});
test('2048: la cuenta de la misión da la ficha pedida', () => {
  for (const l of NIV) for (const v of [8, 16, 32, 64, 128, 256, 512]) for (let i = 0; i < 20; i++) { const t = R.misionFicha(l, v); assert.equal(valor(t), v, t); }
});
test('trozos de palabra: tres, sin vacíos y en orden', () => {
  for (const w of palabras.filter(R.deletreable)) { const t = R.trozos(w.en); assert.equal(t.length, 3); assert.ok(t.every(Boolean)); assert.equal(t.join(''), w.en); }
});
test('al acabar la partida se guardan aciertos, fallos para repasar y palabras, una sola vez', () => {
  mem.clear();
  const q = R.preguntaCorta('maths', 5), w = R.preguntaPalabra(palabras, 1);
  R.apuntar(q, false); R.apuntar(q, true); R.apuntar(w, true);
  assert.equal(R.guardarRetos(), 2); assert.equal(R.guardarRetos(), 0);
  const p = load();
  assert.deepEqual(p.juegos, { maths: { ok: 1, n: 2 }, ingles: { ok: 1, n: 1 } });
  assert.equal(p.learn.rep.maths.length, 1); assert.equal(p.learn.miss.maths.length, 1); assert.equal(p.mastery[w.palabra].ok, 1);
  assert.equal(p.stars, 0); // los retos dan puntos dentro del juego, no estrellas aparte
});
test('informe: tolera datos importados con formas raras', () => {
  assert.deepEqual(R.juegos({ juegos: { maths: { ok: 9, n: 3 }, ingles: 'x', otra: { ok: 1, n: 1 }, lengua: { ok: -1, n: 2 } } }), { maths: { ok: 3, n: 3 }, lengua: { ok: 0, n: 2 } });
  assert.deepEqual(R.juegos({}), {});
});
