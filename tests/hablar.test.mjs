// v4.31.0 «Inglés para hablar y entender»: preguntas que se escuchan, conversaciones y qué palabra repetir
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const mem = new Map();
globalThis.localStorage = { getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
const S = await import('../js/subjects.js'), { deOido, conEscucha } = await import('../js/temario/escucha.js'), { compara, modoMicro, PRUEBAS, BIEN, VALE } = await import('../js/pronuncia.js');
const { voz, limpiaAudio, a16k } = await import('../js/microfono.js');
const { charlaDe, capitulo } = await import('../js/viaje.js'), { CAPITULOS } = await import('../js/temario/viajes.js'), { formaSola } = await import('../js/formas.js');
const mal = (f, l) => compara(f, l).palabras.filter(x => !x.ok).map(x => x.t);

test('en cada nivel de Inglés se escucha al menos una de cada cinco preguntas, y se pueden guardar para repasarlas', () => {
  S.TEMARIO.ingles.forEach((n, i) => {
    let oye = 0, todas = 0;
    for (const t of n.temas) for (let k = 0; k < 60; k++) {
      const q = t[1](); todas++; if (!q.oir) continue; oye++;
      assert.ok(q.decir && q.options.includes(q.correct) && new Set(q.options).size === q.options.length, q.prompt);
      const r = S.paraRepasar(q); assert.ok(r && r.oir, q.prompt); assert.equal(r.leido, q.leido);
    }
    assert.ok(oye / todas >= .2, `nivel ${i + 1}: ${oye} de ${todas}`);
  });
});

test('lo que suena trae la respuesta, y el enunciado no la enseña', () => {
  for (const [i, n] of S.TEMARIO.ingles.entries()) for (const t of n.temas) for (let k = 0; k < 60; k++) {
    const q = t[1](); if (!q.leido) continue;
    if (q.prompt.startsWith('Escucha y completa')) { assert.ok(q.decir.toLowerCase().includes(q.correct.toLowerCase().replace(/[.!?]+$/, '')), q.decir); assert.match(q.prompt, /___/); assert.ok(!q.decir.includes('_'), q.decir); }
    else { assert.ok(!q.lee && !q.fig && !q.prompt.includes(q.decir), q.prompt); assert.equal(formaSola(q, S.cursoDeNivel(i + 1)), '', q.prompt); }
  }
});

test('sin voz en el navegador se lee la pregunta de siempre, que no da la respuesta', () => {
  const [, q] = deOido({ prompt: 'The cat is ______ the table.', correct: 'under', options: ['under', 'in', 'on'], decir: 'The cat is under the table.', why: '' }, 'x');
  assert.equal(q.prompt, 'Escucha y completa: The cat is ______ the table.'); assert.equal(S.enunciado(q), 'The cat is ______ the table.');
});

test('no se tocan las preguntas en español, las cartas ni lo que ya se escuchaba', () => {
  const b = { correct: 'a', options: ['a', 'b', 'c'], decir: 'It is a cat.', why: '' };
  for (const [q, id] of [[{ ...b, prompt: '¿Qué falta? It is ___ cat.' }, 'x'], [{ ...b, prompt: 'Read the letter', lee: 'Dear Tom' }, 'cartas4'], [{ ...b, prompt: 'Escucha.', oir: true }, 'x'], [{ ...b, prompt: 'It is ___ cat.', decir: '' }, 'x']]) assert.equal(deOido(q, id), null, q.prompt);
  const f = () => b; assert.equal(conEscucha(f, 'x'), conEscucha(f, 'x')); // el mismo tema en dos niveles es el mismo
});

test('compara: dice qué palabra hay que repetir y perdona el acento, los números y las palabras que suenan igual', () => {
  assert.deepEqual(mal('The cat is under the table.', ['the cat is under the table']), []);
  assert.deepEqual(mal('The cat is under the table.', ['the hat is under the table']), ['cat']);
  assert.deepEqual(mal("I'm seven years old.", ['I am 7 years old']), []);
  assert.deepEqual(mal('Can I have two apples, please?', ['can I have to apples please']), []);
  assert.deepEqual(mal('I can see the sea.', ['I can sea the see']), []);
  assert.deepEqual(mal('I like red apples.', ['I like bread', 'I like red apple']), []); // se queda con la mejor
  assert.deepEqual(mal('I like green apples.', ['like apples']), ['I', 'green']);
  const nada = compara('Hello, Star!', []); assert.equal(nada.parte, 0); assert.equal(nada.palabras.length, 2);
  assert.ok(compara('I like red apples.', ['banana']).parte < VALE && VALE < BIEN);
});

test('lo que dice el niño en los cuentos y en la prueba se entiende entero si lo dice bien', () => {
  for (const f of [...PRUEBAS, ...CAPITULOS.flatMap(c => c.dialogo.map(l => l.en))]) assert.equal(compara(f, [f.toLowerCase().replace(/[^a-z0-9' ]/g, ' ')]).parte, 1, f);
});

test('conversación de la misión: solo de cuentos ya oídos, y siempre le toca contestar a él', () => {
  assert.equal(charlaDe({ viaje: {} }, 3), null);
  const c = CAPITULOS.filter(x => x.curso === 3).slice(0, 2), p = { viaje: Object.fromEntries(c.map(x => [x.id, { c: '2026-12-01' }])) };
  for (let k = 0; k < 200; k++) { const [id, i] = charlaDe(p, 3); assert.ok(c.some(x => x.id === id)); const d = capitulo(id).dialogo; assert.notEqual(d[i].quien, 'S'); assert.equal(d[i + 1].quien, 'S'); }
});

test('el micrófono está apagado mientras no lo active un adulto, y la voz no sale del móvil', () => {
  assert.equal(modoMicro(), '');
  for (const f of ['js/pronuncia.js', 'js/microfono.js', 'js/taller.js', 'js/viaje-juego.js']) assert.doesNotMatch(readFileSync(new URL('../' + f, import.meta.url), 'utf8'), /SpeechRecognition|XMLHttp|sendBeacon|MediaRecorder|\bfetch\(/, f);
  const w = readFileSync(new URL('../oido/trabajador.js', import.meta.url), 'utf8'); assert.equal(w.match(/fetch\(/g).length, 1); assert.match(w, /await fetch\(nombre\)/); assert.doesNotMatch(w, /https?:/);
  assert.match(readFileSync(new URL('../privacidad.html', import.meta.url), 'utf8'), /la voz no se guarda ni se envía/);
});

test('micrófono: encuentra la voz entre el ruido, quita los silencios y pasa a 16.000 Hz', () => {
  const hz = 48000, x = Float32Array.from({ length: hz * 4 }, (_, i) => (Math.sin(i * 12.9898) * 43758.5453 % 1) * .002 + (i > hz * 1.5 && i < hz * 2.5 ? Math.sin(i / hz * 2 * Math.PI * 300) * .1 : 0)), v = voz(x, hz);
  assert.ok(Math.abs(v.desde - 1.5) < .11 && Math.abs(v.hasta - 2.5) < .11, JSON.stringify(v));
  const y = limpiaAudio(x, hz); assert.ok(Math.abs(y.length / 16000 - 1.55) < .15); assert.ok(Math.abs(Math.max(...y) - .6) < .05);
  assert.equal(voz(new Float32Array(hz * 2), hz), null); assert.equal(limpiaAudio(x.slice(0, hz), hz), null); assert.equal(a16k(new Float32Array(44100), 44100).length, 16000);
});

test('al callar la voz, el iPhone vuelve a dejar usar el micrófono', () => {
  const s = readFileSync(new URL('../js/speech.js', import.meta.url), 'utf8'), c = s.slice(s.indexOf('export function calla()'), s.indexOf('const espera')); assert.match(c, /sesion\('auto'\)/);
});
