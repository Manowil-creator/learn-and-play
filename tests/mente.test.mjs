// v4.35.0 «Memoria y lógica» dentro de la sesión diaria
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
const mem = new Map();
globalThis.localStorage = { getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
const P = await import('../js/progress.js'), M = await import('../js/mente.js'), F = await import('../js/familia.js');
const val = o => Array.isArray(o) ? o.join('-') : o.slug || o;

test('memoria: cada ejercicio tiene una sola solución y crece con el nivel', () => {
  assert.equal(M.COSAS.length, new Set(M.COSAS.map(c => c.slug)).size); assert.ok(M.COSAS.length >= 30); M.COSAS.forEach(c => { assert.match(c.n, /^(el|la|los|las) \p{L}+$/u); assert.ok(existsSync(new URL(`../assets/fluent/${c.slug}.svg`, import.meta.url)), c.slug); });
  for (let n = 1; n <= 10; n++) for (let k = 0; k < 60; k++) for (const x of M.memorias(n, 3)) {
    assert.ok(x.ms >= 2000 && x.ms <= 9000);
    if (x.tipo === 'sitio') { assert.equal(new Set(x.cosas.map(c => c.en)).size, x.cosas.length); assert.equal(x.cosas.find(c => c.slug === x.slug).en, x.correct); assert.ok(x.correct < x.celdas); }
    if (x.tipo === 'falta') { assert.equal(x.options.length, 4); assert.ok(x.cosas.some(c => c.slug === x.correct) && !x.quedan.some(c => c.slug === x.correct)); assert.ok(x.options.filter(o => x.cosas.some(c => c.slug === o.slug)).length === 1); }
    if (x.tipo === 'casillas') { assert.equal(new Set(x.correct).size, x.correct.length); assert.ok(x.correct.length < x.celdas); }
  }
  const cosas = n => M.memorias(n, 3).find(x => x.tipo === 'casillas').correct.length; assert.ok(cosas(10) > cosas(1));
});
test('lógica: la respuesta está una vez entre las opciones y sale de lo que se ve', () => {
  const vistos = new Set();
  for (let n = 1; n <= 10; n++) for (let k = 0; k < 150; k++) for (const x of M.logicas(n, 3)) {
    vistos.add(x.tipo); const l = x.options.map(val); assert.equal(new Set(l).size, l.length, JSON.stringify(x)); assert.ok(l.includes(x.correct), JSON.stringify(x)); assert.ok(l.length >= 3 && x.pista && x.why);
    if (x.tipo === 'deduce') { // se prueban todos los órdenes posibles
      const g = l.filter(o => o !== 'No se puede saber'), perm = a => a.length < 2 ? [a] : a.flatMap((y, i) => perm([...a.slice(0, i), ...a.slice(i + 1)]).map(r => [y, ...r]));
      const vale = perm(g).filter(o => x.frases.every(f => { const [, a, m, b] = /^(\S+) \S+ (más|menos) que (\S+)\.$/.exec(f), d = o.indexOf(a) - o.indexOf(b); return m === 'más' ? d < 0 : d > 0; }));
      const r = new Set(vale.map(o => /más\?$/.test(x.prompt) ? o[0] : o.at(-1))); assert.ok(vale.length); assert.equal(r.size === 1 ? [...r][0] : 'No se puede saber', x.correct);
    }
    if (x.tipo === 'dibujos') { const t = x.trozo, f = [...x.fila, x.correct]; f.forEach((s, i) => assert.equal(s, t[i % t.length])); assert.ok(x.fila.length >= 2 * t.length); }
    if (x.tipo === 'numeros') assert.ok(x.fila.every(y => y >= 0) && x.fila.length >= 5 && +x.correct >= 0);
    if (x.tipo === 'cuadro') { const c = x.celdas.map(z => z && z.join('-')); assert.equal(c.filter(z => !z).length, 1); assert.ok(!c.includes(x.correct)); }
  }
  assert.equal(vistos.size, 5);
});
test('la dificultad sigue a cada niño y lo guardado se comprueba', () => {
  const p = P.sanitize(null); assert.equal(M.mente(p, 2).m, 2); for (let i = 0; i < 30; i++) M.anotaMente(p, 2, 'm', true); assert.equal(M.mente(p, 2).m, 10); assert.equal(M.mente(p, 2).l, 2);
  for (let i = 0; i < 40; i++) M.anotaMente(p, 2, 'l', false); assert.equal(M.mente(p, 2).l, 1); assert.equal(M.mente(p).h.length, 60);
  assert.deepEqual(M.mente(P.sanitize({ mente: { m: 'x', l: 99, h: [['ayer', 'm', 1], ['2026-12-28', 'z', 1], ['2026-12-28', 'l', 5]] } }), 3), { m: 3, l: 10, h: [['2026-12-28', 'l', 1]] });
  for (let c = 1; c <= 6; c++) assert.deepEqual(M.menteDeHoy(P.sanitize(null), c).map(x => x.clase), ['m', 'l', 'm', 'l']);
});
test('la familia lo ve', () => {
  const p = P.sanitize(null), hoy = P.localDay(); assert.equal(F.menteHtml(p, hoy), ''); M.anotaMente(p, 3, 'l', true); assert.match(F.menteHtml(p, hoy), /^<p>En lógica, <b>1 de 1/); M.anotaMente(p, 3, 'm', false); assert.match(F.menteHtml(p, hoy), /En memoria, <b>0 de 1<\/b>; en lógica, <b>1 de 1<\/b> a la primera/);
});
