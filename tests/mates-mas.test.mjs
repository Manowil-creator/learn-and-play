// Las preguntas de más de Mates (v4.29): cada tema de 1.º a 6.º da al menos 40, bien escritas, sin repetir y con las cuentas de la explicación bien
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
const { MATES } = await import('../js/temario/mates.js');
const { TEXTOS, IDS, lista } = await import('../js/temario/mates-mas.js');
const { figuraOk } = await import('../js/temario/figuras.js');
const { retirada, paraRepasar } = await import('../js/subjects.js');
const { materialDe } = await import('../js/material.js');
const temas = new Set(MATES.flatMap(n => n.temas.map(t => t[2])));

test('cada pregunta nueva tiene respuesta, explicación y falsas que no la repiten', () => {
  const casa = new Map();
  for (const id of IDS) {
    assert.ok(temas.has(id), `${id} no es un tema de Mates`);
    for (const x of lista(id)) {
      const falsas = [...new Set((x.options || x.pool).map(String))].filter(o => o !== String(x.correct)), donde = `${id}: ${x.prompt}`, clave = [x.prompt, x.correct, x.fig].join('|');
      assert.ok(x.prompt && x.correct !== '' && x.why && falsas.length && falsas.every(Boolean), donde);
      assert.ok(!/%|@|undefined|NaN/.test([x.prompt, x.why, x.correct, ...falsas].join()), donde);
      assert.ok(x.prompt.length <= 200 && [String(x.correct), ...falsas].every(o => o.length <= 80), donde);
      assert.ok(!x.fig || figuraOk(x.fig), donde); assert.ok(!retirada(x.prompt), `${donde}: retirada`);
      assert.ok(!casa.has(clave), `repetida en ${casa.get(clave)}, ${donde}`); casa.set(clave, id);
    }
  }
});

test('la respuesta de cada grupo está entre sus opciones', () => {
  for (const id in TEXTOS) { let ops = []; for (const l of TEXTOS[id].trim().split('\n')) { const p = l.replace(/^> /, '').split('|').map(x => x.trim()); if (l[0] === '>') ops = p[0] === 'x' ? [] : p[0].split(';').map(x => x.trim()); else if (p.length === 2) assert.ok(ops.includes(p[1]), `${id}: ${l}`); } }
});

test('las cuentas de las explicaciones están bien hechas', () => {
  const valor = s => +s.replace(/[\s\u00a0]/g, '').replace(',', '.'); let vistas = 0;
  for (const id of IDS) for (const x of lista(id)) for (const [t, a, b] of x.why.matchAll(/(?<![\d/,²³]|[\d²³] [+−×÷] )(\d[\d\u00a0]*(?:,\d+)?(?: [+−×÷] \d[\d\u00a0]*(?:,\d+)?)+) = (\d[\d\u00a0]*(?:,\d+)?)(?![\d/])/g)) {
    const r = Function(`return ${a.replace(/\u00a0/g, '').replace(/,/g, '.').replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/')}`)(); vistas++;
    assert.ok(Math.abs(r - valor(b)) < 1e-6, `${id}: ${t}`);
  }
  assert.ok(vistas > 200, `solo ${vistas}`);
});

test('cada tema de Mates de 1.º a 6.º da al menos 40 preguntas distintas', () => {
  for (const n of MATES) for (const [, f, id] of n.temas) {
    const s = new Set(); for (let i = 0; i < 8000 && s.size < 40; i++) { const q = f(); s.add([q.prompt, q.correct, q.fig].join('|')); }
    assert.ok(s.size >= 40, `${n.nombre} ${id}: ${s.size}`);
  }
});

test('cada pregunta nueva lleva su pista, que no dice la respuesta, y en 1.º y 2.º su dibujo', () => {
  const curso = {}; MATES.forEach((n, i) => n.temas.forEach(t => { curso[t[2]] ??= Math.ceil((i + 1) / 2); }));
  for (const id of IDS) for (const x of lista(id)) {
    const q = { ...x, options: (x.options || x.pool).map(String), guia: id }, donde = `${id}: ${x.prompt}`;
    if (!q.options.includes(String(q.correct))) q.options.unshift(String(q.correct)); q.options = q.options.slice(0, 4);
    assert.ok(x.pista && x.pista.length <= 200 && !x.pista.includes(`= ${x.correct}.`) && !x.pista.includes(`«${x.correct}»`), donde);
    if (curso[id] > 2) continue;
    const m = materialDe('maths', q, id); assert.ok(q.fig || m.html || m.opciones, donde); assert.doesNotMatch(m.html, /undefined|NaN/, donde);
    for (const [, s] of m.html.matchAll(/src="([^"]+)"/g)) assert.ok(existsSync(new URL('../' + s.replace(/^\.?\//, ''), import.meta.url)), `${donde}: ${s}`);
  }
});
test('al guardar un fallo para repasarlo, conserva su pista y su dibujo', () => {
  const x = lista('amigos10')[0], r = paraRepasar(x); assert.equal(r.pista, x.pista); assert.equal(r.dibujo, 'falta 1 10');
});
