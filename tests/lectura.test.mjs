// v4.34.0 «Lectura»: leer de un vistazo, un texto con preguntas y ortografía, un día sí y otro no
import { test } from 'node:test';
import assert from 'node:assert/strict';
const mem = new Map();
globalThis.localStorage = { getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
const P = await import('../js/progress.js'), S = await import('../js/subjects.js'), X = await import('../js/sesion.js'), R = await import('../js/lectura.js'), F = await import('../js/familia.js'), D = await import('../js/dominio.js'), G = await import('../js/guias/index.js');
const { LARGAS } = await import('../js/temario/lecturas-largas.js'), { PALABRAS, FRASES } = await import('../js/temario/velocidad.js');

test('los textos largos: seis por curso, cada vez más largos y con preguntas bien hechas', () => {
  const media = l => l.reduce((s, t) => s + R.palabrasDe(t.parrafos.join(' ')), 0) / l.length; let larga = 0, n = 0;
  assert.equal(LARGAS.length, 6); LARGAS.forEach((l, i) => { assert.equal(l.length, 6); if (i) assert.ok(media(l) > media(LARGAS[i - 1])); });
  for (const t of LARGAS.flat()) {
    const lee = t.parrafos.join(' ').toLowerCase(); assert.ok(t.titulo && t.preguntas.length >= 4);
    for (const q of t.preguntas) {
      n++; assert.equal(new Set(q.options).size, 4, q.prompt); assert.equal(q.options[0], q.correct); assert.ok(q.why && q.options.every(o => o.length <= 80), q.prompt); assert.ok(!/[<>]/.test(q.prompt + q.why));
      if (q.options.slice(1).every(o => o.length < q.correct.length)) larga++;
      for (const [, c] of q.why.matchAll(/«([^»]*)»/g)) assert.ok(lee.includes(c.replace(/\.$/, '').toLowerCase()), `«${c}» no está en ${t.titulo}`);
    }
  }
  assert.ok(larga / n < .5, 'la buena no es siempre la más larga');
});
test('de un vistazo: grupos sin repetir, y diez ejercicios con su respuesta', () => {
  for (const g of PALABRAS) for (const l of g) assert.equal(new Set(l).size, 4, l.join(' ')); for (const g of FRASES) for (const f of g) assert.equal(new Set(f.options).size, 3, f.frase);
  for (let c = 1; c <= 6; c++) for (let k = 0; k < 30; k++) { const l = R.vistazos(c); assert.equal(l.length, R.VISTAZOS); assert.equal(l.filter(x => x.clase === 'm').length, 2); for (const x of l) if (x.clase === 'm') continue; else if (x.tipo === 'busca') { assert.equal(x.casillas.length % 3, 0); assert.equal(x.casillas.filter(y => y === x.correct).length, c === 1 ? 3 : 4); } else { assert.ok(x.options.includes(x.correct)); if (x.tipo === 'palabra') assert.equal(x.muestra, x.correct); } }
});
test('el tiempo en pantalla se ajusta: menos si acierta, más si falla, y nunca se dispara', () => {
  assert.ok(R.duracion(4, 'casa') > R.duracion(12, 'casa')); assert.ok(R.duracion(8, 'transporte') > R.duracion(8, 'sol'));
  assert.ok(R.ajustaV(10, true) > 10 && R.ajustaV(10, false) < 10); let v = 10; for (let i = 0; i < 200; i++) v = R.ajustaV(v, false); assert.ok(R.duracion(v, 'casa') < 3000); for (let i = 0; i < 200; i++) v = R.ajustaV(v, true); assert.ok(R.duracion(v, 'casa') > 300);
});
test('el texto de hoy: por turnos uno largo y uno corto, sin repetir hasta leerlos todos, y más fácil si le cuesta', () => {
  for (const c of [1, 4]) {
    const p = P.sanitize(null), { largos, cortos } = R.textosDe(c), v = []; for (let i = 0; i < 12; i++) { const t = R.textoDeHoy(p, c); v.push(t.id); assert.deepEqual(R.textoPorId(t.id).preguntas, t.preguntas); R.anotaTexto(p, c, t.id, 90, 4, 5); }
    assert.equal(new Set(v).size, 12); v.forEach((id, i) => assert.equal(id[0], i % 2 ? 'n' : 'c')); assert.equal(largos.length, 6); assert.ok(cortos.length >= 14);
    assert.equal(R.textoDeHoy(p, c).id, v[0], 'después, el que hace más que leyó');
  }
  const p = P.sanitize(null); R.anotaTexto(p, 4, 'c4.0', 90, 1, 5); R.anotaTexto(p, 4, 'n7.0', 90, 1, 3); assert.match(R.textoDeHoy(p, 4).id, /^n[56]\./);
  for (const mal of ['c7.0', 'n0.1', 'n13.1', 'x', null, 'c1.99']) assert.equal(R.textoPorId(mal), null);
});
test('un día Mates y otro Lectura', () => {
  const hoy = P.localDay(), ayer = P.localDay(-1), parte = learn => P.parteHoy(P.sanitize({ learn }));
  assert.equal(parte(undefined), 'mates'); assert.equal(parte({ sdia: ayer }), 'lectura'); assert.equal(parte({ sdia: ayer, sque: 'lectura' }), 'mates'); assert.equal(parte({ sdia: hoy }), 'mates'); assert.equal(parte({ sdia: hoy, sque: 'lectura' }), 'lectura');
  assert.equal(P.textoPlan(P.sanitize({ lastSessionDay: hoy, learn: { sdia: ayer } })), 'Para acabar la sesión de hoy, haz la parte de Lectura.');
  assert.equal(S.learnState(P.sanitize({ learn: { sdia: hoy, sque: 'lectura' } })).sque, 'lectura');
});
test('la parte de Lengua: siempre hay qué preguntar, la ortografía sale más y nunca la lectura, que ya se ha hecho', () => {
  for (let c = 1; c <= 6; c++) {
    mem.clear(); P.guardarCurso(String(c)); const p = P.sanitize(null), L = S.learnState(p), base = X.bases(p);
    const juega = () => { const { nuevas, temas, faciles } = S.temasSesion(L, c, 'lengua'), G2 = X.guionNuevo(L, nuevas, 'lengua'), n = X.cuantos(p, c, 500, 'lengua'), l = []; assert.ok(n >= X.MIN_LENGUA && n <= 10); for (let i = 0; i < n; i++) { const hoy = nuevas.filter(x => (G2.vistas || []).includes(x.id)).map(({ id, nivel }) => ({ mat: 'lengua', clase: 'marcha', x: D.temasDeNivel('lengua', nivel).find(t => t.id === id) })); const x = X.siguiente(G2, { L, base, temas: [...temas, ...hoy], faciles, i, total: n }); assert.ok(x, `curso ${c}`); l.push(x); if (x.p) X.aprendeDe(G2, x.mat, x.id || '', x.p, true); } return l; };
    const l = juega(); assert.ok(l.every(x => x.mat === 'lengua' && x.id !== 'lectura' && G.guia('lengua', x.id)));
    // con temas a medias de las dos clases
    const nivel = S.startLevel('lengua', String(c)), ids = S.porEnsenar(L, 'lengua', nivel); S.anotaGuias(L, 'lengua', ids); const { temas } = S.temasSesion(L, c, 'lengua'), cl = id => temas.find(t => t.x.id === id).clase;
    let o = 0, n = 0; for (let k = 0; k < 40; k++) for (const x of juega()) { n++; if (cl(x.id) === 'orto') o++; } const hay = temas.filter(t => t.clase === 'orto').length / temas.length; if (hay > 0 && hay < 1) assert.ok(o / n > hay, `curso ${c}: ${o}/${n} con ${hay}`);
  }
});
test('lo guardado se comprueba y la familia lo ve', () => {
  const hoy = P.localDay(), p = P.sanitize({ lectura: { v: 'x', k: -3, leidos: { 'c1.0': 2, malo: 1, 'n3.1': 'a' }, medidas: [[hoy, 9999, 9, 5], ['ayer', 1, 1, 1], 3] } }), l = R.lectura(p, 2);
  assert.deepEqual(l, { v: 6, k: 0, leidos: { 'c1.0': 2 }, medidas: [[hoy, 400, 5, 5]] });
  assert.equal(R.ritmoLectura(120, 60), 120); assert.equal(R.ritmoLectura(120, 2), 0); assert.equal(R.ritmoLectura(120, 4000), 0);
  assert.equal(F.lecturaHtml(P.sanitize(null), hoy), ''); const q = P.sanitize(null); [60, 62, 64, 80, 82, 84].forEach((x, i) => R.anotaTexto(q, 3, `c3.${i}`, x, 4, 5));
  assert.match(F.lecturaHtml(q, hoy), /6 textos.*80 %.*82 palabras por minuto.*eran 62/);
});
