// v4.83 Ejercicios guiados: cuentas cuadrito a cuadrito, pasos con huecos y palabras o frases por completar
import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
const C = await import('../js/columna.js'), G = await import('../js/guiado.js'), S = await import('../js/subjects.js');
const cuenta = t => C.cuentaDe({ prompt: `${t} = ?`, guia: 'sumar100' }), num = s => String(s).replace(/\u00a0/g, '');
// Hace la cuenta entera como se le dice y devuelve lo que se ha ido leyendo
function hazla(c) {
  const s = C.estadoNuevo(c), dicho = [];
  for (let i = 0; i < 60; i++) { const p = C.pasoGuiado(c, s); dicho.push(p.t); assert.equal(C.toca(c, s) < 0, !!(p.tacha || p.lleva)); if (C.avanza(c, s)) return { s, dicho }; }
  assert.fail('no acaba');
}
const deMates = (veces, f) => S.TEMARIO.maths.forEach((n, i) => n.temas.forEach(t => { for (let k = 0; k < veces; k++) f(S.preguntaDeGuia('maths', i + 1, t[2], []), i + 1); }));

test('guiada: 30 × 3, como en el cuaderno', () => assert.deepEqual(hazla(cuenta('30 × 3')).dicho, ['3 × 0', '3 × 3']));
test('guiada: pide la llevada cuando toca y avisa de la que queda delante', () => {
  assert.deepEqual(hazla(cuenta('67 × 4')).dicho, ['4 × 7', 'Son 28. Has escrito el 8. ¿Cuántas te llevas?', '4 × 6 y 2 que te llevabas', 'Falta la que te llevabas. Va delante de todo.']);
  assert.match(hazla(cuenta('97 × 16')).dicho.join('|'), /Segunda fila: vas por las decenas\. Empieza con un 0/); assert.match(hazla(cuenta('32 − 15')).dicho[0], /2 − 5\. No llega\. Toca el 3/);
  assert.match(hazla(cuenta('96 ÷ 4')).dicho.join('|'), /^¿Cuántas veces cabe 4 en 9\?\|4 × 2 = 8\. 9 − 8: ¿cuánto sobra\?\|Bajas el 6/);
});
test('guiada: en la resta se tacha la decena, se escriben las que quedan y se lleva una a la derecha', () => {
  assert.deepEqual(hazla(cuenta('43 − 29')).dicho, ['Unidades: 3 − 9. No llega. Toca el 4 para coger una decena.', 'Tenías 4 decenas y coges una. ¿Cuántas quedan?', 'Llévala a la derecha: una decena son 10 unidades.', 'Unidades: 13 − 9', 'Decenas: 3 − 2']);
  const c = cuenta('1000 − 457'), s = C.estadoNuevo(c), v = []; while (!v.at(-1)?.includes('10 − 7')) { v.push(C.pasoGuiado(c, s).t); C.avanza(c, s); } assert.equal(v.length, 10); // con ceros, de una en una
  const d = cuenta('42 − 17'), e = C.estadoNuevo(d); for (let i = 0; i < 3; i++) C.avanza(d, e); assert.equal(C.falloGuiado(d, e, 6), 'Mira las unidades: 12 − 7.'); // ya abierta, no manda abrir otra vez
});
test('guiada: todas las cuentas y los problemas de una cuenta acaban bien, y cada fallo tiene su porqué', () => {
  let problemas = 0;
  deMates(40, q => {
    const g = G.cuentaGuiada(q); if (!g) return; if (g.antes) problemas++;
    const { s, dicho } = hazla(g.C); assert.ok(C.acertada(g.C, s) && !/undefined|NaN|null/.test(dicho.join()), q.prompt);
    const r = g.C.celdas.filter(x => x.res).map(x => x.x); if (g.C.op !== '÷') r.reverse();
    assert.equal(+r.join('') / 10 ** g.C.dec, +num(q.correct).replace(/\s*€$/, '').replace(',', '.'), q.prompt);
    assert.ok(!(num(g.antes).match(/\d+(,\d+)?/g) || []).includes(num(q.correct)) || q.prompt.includes(q.correct), `«${g.antes}» dice la respuesta`);
    const e = C.estadoNuevo(g.C); for (let i = 0; i < 40; i++) { if (C.toca(g.C, e) < 0) { C.avanza(g.C, e); continue; } const d = (C.toca(g.C, e) + 1 + i % 8) % 10; assert.ok(C.falloGuiado(g.C, e, d).length > 8, `${q.prompt} ${d}`); assert.ok(!/undefined|NaN/.test(C.columnaHtml(g.C, e, { guiada: true }))); if (C.avanza(g.C, e)) break; }
  });
  assert.ok(problemas > 50);
});
test('pasos: el último hueco es la respuesta y nunca se ve antes de llegar a él', () => {
  let n = 0;
  deMates(40, q => {
    const T = G.pasosDe(q); if (!T) return; n++;
    const c = num(String(q.correct).replace(/<[^>]*>/g, '')).replace(/\s*€$/, ''), h = T.filter(x => x.v); assert.equal(num(h.at(-1).v), c, q.prompt);
    if (num(q.prompt).includes(c) || /está entre/.test(q.why)) return; // «entre 90 y 100»: se elige uno de los dos
    const k = T.indexOf(h.at(-1)), antes = num(T.slice(0, k).map(x => x.v ? '#' : x).join('')) + num(h.map(x => x.cola).join('|'));
    assert.ok(!(antes.match(/(?<![\d/:.,−])\d+(,\d+)?(?![\d/:²³°º]|\.º)/g) || []).includes(c), `${q.prompt} → ${antes}`);
  });
  assert.ok(n > 2000);
});
test('completar: la palabra y la frase se pueden armar con sus fichas, y siempre sobra alguna o hay que ordenar', () => {
  for (const m of ['lengua', 'natura', 'sociales', 'ingles']) { let n = 0; S.TEMARIO[m].forEach((x, i) => x.temas.forEach(t => { for (let k = 0; k < 6; k++) {
    const q = S.preguntaDeGuia(m, i + 1, t[2], []), H = G.completarDe(q, Math.ceil((i + 1) / 2)); if (!H) continue; n++;
    const banco = [...H.banco], huecos = H.celdas.filter(c => c.hueco); assert.ok(huecos.length && huecos.length < H.celdas.length && banco.length > 1, q.prompt); if (H.letras) assert.ok(!H.celdas[0].hueco);
    for (const c of huecos) { const j = banco.indexOf(c.t); assert.ok(j >= 0, q.prompt); banco.splice(j, 1); }
    assert.ok(!/undefined/.test(G.completarHtml(H)));
  } })); assert.ok(n > 200, m); }
});
test('la ayuda sale al empezar y tras un fallo, y se retira cuando el tema va bien', () => {
  const e = (...r) => ({ n: 0, r: r.map(x => [x, 1, 1]) });
  assert.ok(G.tocaGuiar(e()) && G.tocaGuiar(e(1, 1)) && G.tocaGuiar(e(1), [true])); assert.ok(G.tocaGuiar(e(1, 1, 1), [], .1) && !G.tocaGuiar(e(1, 1, 1), [], .9)); assert.ok(!G.tocaGuiar(e(1, 1, 1), [true]));
  assert.ok(G.tocaGuiar(e(1, 1, 1, 1, 0))); assert.ok(!G.tocaGuiar({ n: 1, r: [] }) && G.tocaGuiar({ n: 1, r: [] }, [false]));
});
test('con decimales, «el número más grande» siempre enseña entre cuáles se elige', async () => {
  const { formaSola } = await import('../js/formas.js'); for (let i = 0; i < 20; i++) { const q = S.preguntaDeGuia('maths', 9, 'decMayor', []); if (/número más/.test(q.prompt)) assert.equal(formaSola(q, 5), ''); }
});
