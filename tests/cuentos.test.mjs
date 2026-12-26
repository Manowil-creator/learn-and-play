// v4.13.0: los cuentos y el ejemplo paso a paso que explican cada tema antes de preguntar.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';

globalThis.localStorage = { d: {}, getItem(k) { return this.d[k] ?? null; }, setItem(k, v) { this.d[k] = String(v); }, removeItem(k) { delete this.d[k]; } };
const raiz = new URL('..', import.meta.url).pathname;
const Q = await import('../js/cuentos/index.js'), X = await import('../js/explica.js'), G = await import('../js/guias/index.js'), S = await import('../js/subjects.js'), F = await import('../js/fusion.js');
const { TEMARIO } = await import('../js/temario/index.js');
const todos = Object.entries(Q.CUENTOS).flatMap(([m, l]) => l.map(c => [m, c]));
const escenas = todos.flatMap(([m, c]) => c.v.flatMap((v, i) => [[`${m} ${c.n} ${i + 1}`, v.e], v.haz && v.haz.e2 && [`${m} ${c.n} ${i + 1} después`, v.haz.e2]].filter(Boolean)));

test('cada cuento es de temas que existen y ninguno tiene dos', () => {
  for (const [m, c] of todos) { assert.ok(c.temas.length && c.v.length >= 3, c.n); for (const t of c.temas) assert.ok(G.guia(m, t), `${m} ${c.n}: ${t}`); }
  for (const m in Q.CUENTOS) { const t = Q.CUENTOS[m].flatMap(c => c.temas); assert.equal(new Set(t).size, t.length, m); }
  for (const id of ['sumar99', 'sumar100', 'restar100']) assert.ok(Q.cuento('maths', id), id); // sumar sin llevar, llevando, y restar llevando
  assert.equal(Q.cuento('maths', 'constructor'), null); assert.equal(Q.cuento('otra', 'x'), null);
});

test('las escenas se dibujan enteras y con dibujos que existen', () => {
  for (const [d, e] of escenas) {
    const s = e(); assert.match(s, /^<svg class="vineta" viewBox="0 0 360 200"/, d); assert.doesNotMatch(s, /undefined|NaN|null/, d);
    assert.equal((s.match(/<svg/g) || []).length, (s.match(/<\/svg>/g) || []).length, d);
    for (const [, h] of s.matchAll(/href="([^"#]+)"/g)) assert.ok(existsSync(raiz + h), `${d}: ${h}`);
  }
});

test('textos cortos y preguntas con una sola respuesta buena', () => {
  for (const [m, c] of todos) {
    let preguntas = 0;
    c.v.forEach((v, i) => {
      const d = `${m} ${c.n} ${i + 1}`; assert.ok(v.t && v.t.length <= 190, d);
      if (v.en) assert.equal((v.en.match(/\*/g) || []).length % 2, 0, d);
      if (!v.haz) return;
      const h = v.haz, ops = [h.ok, ...h.no]; preguntas++;
      assert.ok(h.p && h.pista && h.si && h.no.length >= 1, d); assert.equal(new Set(ops).size, ops.length, d); assert.ok(ops.every(o => typeof o === 'string' && o), d);
    });
    assert.ok(preguntas, `${c.n}: el niño no hace nada`);
  }
});

test('las cuentas que salen en los cuentos están bien', () => {
  const num = s => +s.replace(',', '.'), op = { '+': (a, b) => a + b, '−': (a, b) => a - b, '×': (a, b) => a * b, '÷': (a, b) => a / b }; let n = 0;
  for (const [m, c] of todos) for (const v of c.v) for (const t of [v.t, v.haz && v.haz.si, v.haz && v.haz.pista, ...[...v.e().matchAll(/<text[^>]*>([^<]*)</g)].map(x => x[1])]) {
    for (const [e, a, o, b, r] of String(t || '').matchAll(/(?<![\d/,+×÷−] ?)(\d+(?:,\d+)?) ([+−×÷]) (\d+(?:,\d+)?) = (\d+(?:,\d+)?)(?![\d/]| [+−×÷])/g)) { n++; assert.ok(Math.abs(op[o](num(a), num(b)) - num(r)) < 1e-9, `${c.n}: ${e}`); }
  }
  assert.ok(n > 15, `solo ${n}`);
});

test('todos los temas tienen explicación por pasos, con y sin cuento', () => {
  for (const m in TEMARIO) for (const id of Object.keys(G.GUIAS[m])) {
    const l = X.pantallas(m, id), c = Q.cuento(m, id), g = G.guia(m, id);
    if (c) { assert.equal(l.length, c.v.length + 1); assert.equal(l.at(-1).tipo, 'idea'); }
    else { assert.equal(l[0].tipo, 'idea'); assert.equal(l.length, g.ej.pasos.length + 1); }
    assert.ok(X.pantallas(m, id, { conEjemplo: true }).at(-1).tipo === 'ej');
    for (const x of X.pantallas(m, id, { conEjemplo: true })) for (const p of X.vozDe(m, id, x, true)) assert.ok(Array.isArray(p) ? p[0] && p[1] === 'en-GB' : p && !/[<*]|undefined/.test(p), `${m} ${id}: ${p}`);
  }
});

test('los cuentos vistos se guardan, se validan y se juntan entre dispositivos', () => {
  const L = S.learnState({ learn: { cuentos: { maths: ['sumar100', 'sumar100', '<b>', 3, 'constructor', 'contar'], otra: ['a'], lengua: 'x' }, guias: { maths: ['sumar100'] } } });
  assert.deepEqual(L.cuentos, { maths: ['sumar100'] }); assert.deepEqual(L.guias, { maths: ['sumar100'] });
  assert.deepEqual(S.learnState({}).cuentos, {});
  const dos = todos.find(([, c]) => c.temas.length > 1), [m, c] = dos;
  assert.equal(Q.cuentoVisto(L, m, c.temas[0]), false); Q.anotaCuento(L, m, c.temas[0]); assert.ok(Q.cuentoVisto(L, m, c.temas[1]), 'vale para todos sus temas');
  const p = (...ids) => ({ p: { learn: { cuentos: { maths: ids } } } });
  assert.deepEqual(F.fusion(p('decenas'), p('decenas', 'sumar100'), p('decenas', 'restar100')).p.learn.cuentos.maths.sort(), ['decenas', 'restar100', 'sumar100']);
});

test('sin conexión también se cuentan', () => {
  const sw = readFileSync(raiz + 'sw.js', 'utf8'); assert.ok(sw.includes('./js/explica.js'));
  for (const a of readdirSync(raiz + 'js/cuentos')) assert.ok(sw.includes(`./js/cuentos/${a}`), a);
});
