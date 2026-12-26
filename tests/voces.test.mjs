// v3.39.0 «Voz natural»: cómo se dice cada texto, qué grabaciones hacen falta y cuánto lee la app
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync, readdirSync, statSync } from 'node:fs';
const mem = new Map(); globalThis.localStorage = { getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
const H = await import('../js/habla.js'), Sp = await import('../js/speech.js'), V = await import('../js/voz.js'), P = await import('../js/progress.js'), S = await import('../js/subjects.js');
const dice = t => H.partir(t).map(f => f.dicho).join(' ');

test('números, dinero, medidas y signos se dicen con palabras', () => {
  for (const [t, v] of [
    ['12 + 8 = ?', 'doce más ocho'], ['1 canica, 21 canicas y 1 lápiz', 'una canica, veintiuna canicas y un lápiz'], ['201 galletas', 'doscientas una galletas'],
    ['Algo cuesta 12,61 €', 'Algo cuesta doce euros con sesenta y uno'], ['1,00 €', 'un euro'], ['0,50 €', 'cincuenta céntimos'], ['5 m = ___ cm', 'cinco metros son ¿cuántos centímetros?'],
    ['¿Cuánto es 3/4 de 20?', '¿Cuánto es tres cuartos de veinte?'], ['25 000', 'veinticinco mil'], ['3,05', 'tres coma cero cinco'], ['Son las 16:15', 'Son las dieciséis y quince'],
    ['El 2.º y el 11.º', 'El segundo y el undécimo'], ['La letra «m»', 'La letra eme'], ['8 + ___ = 10', 'ocho más cuánto igual a diez'], ['ven-ta-na', 'ven, ta, na'], ['A 1 del centro', 'A uno del centro'],
    ['★ + ★ = 12. ¿Cuánto vale ★?', 'estrella más estrella igual a doce. ¿Cuánto vale la estrella?'], ['¿Cuánto es 2⁵?', '¿Cuánto es dos a la quinta?'], ['¿Cuánto es √49?', '¿Cuánto es la raíz cuadrada de cuarenta y nueve?'],
    ['¿Cuántos g son 3 kg?', '¿Cuántos gramos son tres kilos?'], ['escala 1:500', 'escala uno a quinientos'], ['Está entre el siglo V y el XV.', 'Está entre el siglo cinco y el quince.'], ['Felipe II', 'Felipe segundo'], ['¿Qué es el ADN?', '¿Qué es el a de ene?'],
  ]) assert.equal(dice(t), v, t);
  assert.equal(dice(Sp.paraVoz('12 000 kg = ? t')), 'doce mil kilos son ¿cuántas toneladas?'); assert.equal(dice(Sp.paraVoz('56 + 48 = ?')), 'cincuenta y seis más cuarenta y ocho');
});

test('en inglés: libras, horas, números largos y siglas', () => {
  const d = t => H.partir(t, true).map(f => f.dicho).join(' ');
  for (const [t, v] of [['A juice is £1.50.', 'A juice is 1 pound 50.'], ['It is £7.', 'It is 7 pounds.'], ['100 000', '100000'], ['The bus goes at 8.30.', 'The bus goes at 8 30.'], ['She was born in 1799.', 'She was born in 17 99.'], ['The war in 1500.', 'The war in 15 hundred.'], ['In 1901.', 'In 19 oh 1.'], ['since 2015', 'since 20 15'], ['We have P.E. on Monday.', 'We have P E on Monday.'], ['How do you say the year 1995?', 'How do you say this year?']]) assert.equal(d(t), v, t);
});

test('cada pregunta de inglés la dice la voz de su idioma, y bien rellena', async () => {
  const G = await import('../js/guias/index.js'), ES = /[áéíóúñ¿¡]|(?<!\p{L})(el|la|los|las|que|un|una|en|con|es|se|por|para|y|muy|cuando|pasar|pedir)(?!\p{L})/iu;
  S.TEMARIO.ingles.forEach((n, i) => n.temas.forEach(t => { for (let k = 0; k < 40; k++) for (const q of [S.preguntaDeGuia('ingles', i + 1, t[2], []), G.retoDe('ingles', t[2], t[0]), G.medioDe('ingles', t[2], t[0])]) {
    if (!q || !q.idioma) continue;
    const [e, l] = S.enunciadoVoz(q), en = [q.decir, l === 'en-GB' && e].filter(Boolean).flatMap(x => H.dosIdiomas(x)).filter(x => x[1] === 'en-GB').map(x => x[0]);
    for (const x of en) assert.ok(!ES.test(x.replace(/«[^»]*»/g, '')), `Emma no lee español: ${x}`);
    if (q.decir && /_.*[^_]_/.test(q.prompt)) { const r = q.correct.split(', '); assert.ok(r.length < 2 || !q.decir.includes(q.correct), q.decir); }
  } }));
});

test('una frase con números se puede montar con trozos, y los números escritos con letras también', () => {
  assert.deepEqual(H.partir('Hugo tiene 4 canicas y pierde 2.')[0].piezas.map(p => p.n), ['hugo tiene,', 'cuatro,', 'canicas y pierde,', 'dos.']);
  assert.deepEqual(H.partir('¿Qué número es «dos mil trescientos siete»?')[0].piezas.map(p => p.n), ['qué número es,', 'dos,', 'mil,', 'trescientos,', 'siete?']);
  const cuarto = H.huellaVoz('vera', 'cuatro,'), hay = new Set(['hugo tiene,', 'cuatro,', 'canicas.'].map(n => H.huellaVoz('vera', n)));
  assert.equal(Sp.grabaciones([['Hugo tiene 4 canicas.', 'es-ES']], 'vera', h => hay.has(h)).length, 3); assert.ok(hay.has(cuarto));
  assert.equal(Sp.grabaciones([['Hugo tiene 5 canicas.', 'es-ES']], 'vera', h => hay.has(h)), null); // si falta un trozo, no suena a medias
});

test('cuánto lee: nada, al tocar, lo justo o todo, y lo guardado antes sigue valiendo', () => {
  mem.clear(); P.guardarCurso('1'); assert.equal(V.nivelVoz(), V.JUSTO); P.guardarCurso('4'); assert.equal(V.nivelVoz(), V.NADA);
  for (const n of [0, 1, 2, 3]) { V.ponNivelVoz(n); assert.equal(V.nivelVoz(), n); assert.equal(V.conVoz(), n > 0); }
  mem.set('lp-voz', '1'); assert.equal(V.nivelVoz(), V.JUSTO); mem.set('lp-voz', '0'); assert.equal(V.nivelVoz(), V.NADA);
});

test('de reserva, la voz más natural del dispositivo', () => {
  const v = (name, lang) => ({ name, lang, voiceURI: name });
  assert.equal(Sp.mejorVoz([v('Paulina', 'es-MX'), v('Mónica (compacta) compact', 'es-ES'), v('Mónica (mejorada)', 'es-ES'), v('Daniel', 'en-GB')], 'es-ES').name, 'Mónica (mejorada)');
  assert.equal(Sp.mejorVoz([v('Anna', 'de-DE')], 'es-ES'), null);
});

test('un hueco dentro de una palabra se dice con la palabra entera', () => {
  assert.equal(S.paraDecir({ prompt: '¿Qué falta en m_sa?', correct: 'e' }), '¿Qué falta en mesa?');
  assert.equal(S.paraDecir({ prompt: 'El sol ___ hoy.', correct: 'sale' }), 'El sol … hoy.');
});

test('grabaciones: el índice cuadra con los archivos y están las de los seis cursos', async () => {
  const dir = new URL('../voces/', import.meta.url), j = JSON.parse(readFileSync(new URL('indice.json', dir))), mapa = Sp.leeIndice(j);
  assert.deepEqual(j.archivos.map(x => x[0]).sort(), readdirSync(dir).filter(f => f.endsWith('.ogg')).sort());
  for (const [a, l] of j.archivos) assert.equal(l.split(' ').filter((_, i) => i % 2).reduce((s, n) => s + parseInt(n, 36), 0), statSync(new URL(a, dir)).size, a);
  globalThis.Worker ||= class {}; vm.runInThisContext(readFileSync(new URL('../vendor/opus-decoder.min.js', import.meta.url), 'utf8')); const { OpusDecoder } = globalThis['opus-decoder'], d = new OpusDecoder({ channels: 1, sampleRate: 24000 }); await d.ready;
  for (const [, [a, en, n]] of [...mapa].filter((_, i) => i % 400 === 0)) { const s = Sp.abre(d, readFileSync(new URL(a, dir)).subarray(en, en + n)); assert.ok(s.length > 4000 && s.some(x => x > .1), a); } // se abren y suenan
  const hay = h => mapa.has(h); let total = 0; const faltan = [];
  for (const [m, niveles] of Object.entries(S.TEMARIO)) niveles.forEach((n, i) => n.temas.forEach(t => {
    for (let k = 0; k < 25; k++) { const q = S.preguntaDeGuia(m, i + 1, t[2], []); total++; if (!Sp.grabaciones([[S.paraDecir(q), q.idioma || 'es-ES']], 'vera', hay)) faltan.push(`${m} ${i + 1} ${t[2]}: ${S.paraDecir(q)}`); }
  }));
  assert.ok(faltan.length < total * .01, `${faltan.length} de ${total} preguntas sin grabar (ver tools/voces/README.md): ${faltan.slice(0, 12).join(' | ')}`);
});
