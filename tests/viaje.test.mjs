// v4.12.0 «El inglés, lo primero»: el viaje por capítulos, sus palabras, los sellos y el inglés como primer paso del plan
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
const mem = new Map();
globalThis.localStorage = { getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
const { CAPITULOS, capitulosDe, GENTE } = await import('../js/temario/viajes.js'), V = await import('../js/viaje.js'), J = await import('../js/viaje-juego.js'), P = await import('../js/progress.js');
const { cursoPalabra, elegirPalabras } = await import('../js/temario/ingles.js'), { INGLES } = await import('../js/guias/ingles.js'), { artPath } = await import('../js/art.js'), { valleMapa, valleHoy } = await import('../js/valle.js'), { fusion } = await import('../js/fusion.js');
const raiz = new URL('..', import.meta.url).pathname, palabras = [...new Map(readdirSync(raiz + 'data').flatMap(f => JSON.parse(readFileSync(`${raiz}data/${f}`, 'utf8')).words).map(w => [w.en, w])).values()];
const nuevo = o => P.sanitize(o || null), acierta = (p, cap) => { cap.palabras.forEach(w => { p.mastery[w] = { level: 1, ok: 1, ko: 0, due: Date.now() + 9e8 }; }); };

test('seis capítulos por curso, y cada palabra del curso está en uno y solo en uno', () => {
  for (const c of [1, 2, 3, 4, 5, 6]) {
    const l = capitulosDe(c); assert.equal(l.length, 6);
    assert.deepEqual(l.flatMap(x => x.palabras).sort(), palabras.filter(w => cursoPalabra(w.en) === c).map(w => w.en).sort(), `${c}.º`);
  }
  assert.equal(new Set(CAPITULOS.map(c => c.id)).size, 36); assert.equal(new Set(CAPITULOS.map(c => c.en)).size, 36);
});

test('cada capítulo está completo: diálogo con traducción, tres frases del niño, guía, dibujos y preguntas con su respuesta en el texto', () => {
  for (const c of CAPITULOS) {
    assert.ok(c.dialogo.length >= 7 && c.dialogo.length <= 8, c.id); assert.ok(INGLES[c.guia], `${c.id}: ${c.guia}`); assert.ok(c.puedo.length > 8);
    for (const l of c.dialogo) { assert.ok(GENTE[l.quien] && l.en && l.es, `${c.id}: ${l.en}`); assert.ok(!/[«»]/.test(l.en), l.en); }
    const mias = c.dialogo.filter(l => l.quien === 'S'); assert.ok(mias.length >= 3 && new Set(mias.map(l => l.es)).size === mias.length, c.id); assert.notEqual(c.dialogo[0].quien === 'S' && c.id === '1a', true);
    for (const d of c.dibujos) assert.ok(existsSync(raiz + artPath(d)), `${c.id}: ${d}`);
    assert.equal(c.preguntas.length, 2);
    for (const q of c.preguntas) { assert.equal(new Set(q.options).size, 3); const cita = q.why.match(/«([^»]+)»/)[1].replace(/[.!?]$/, '').toLowerCase(); assert.ok(c.dialogo.some(l => l.en.toLowerCase().includes(cita)), `${c.id}: ${cita}`); }
  }
});

test('un capítulo se sella con el cuento, todas sus palabras y el diálogo; después se abre el siguiente', () => {
  mem.clear(); const p = nuevo(), [a, b] = capitulosDe(2);
  assert.equal(V.capituloActual(p, '2'), a); assert.ok(!V.abierto(p, b, '2')); assert.ok(V.abierto(p, capitulosDe(1)[3], '2'));
  assert.equal(V.apuntaCuento(p, a.id), 2); assert.equal(V.apuntaCuento(p, a.id), 0); assert.ok(!V.marcha(p, a).listo);
  acierta(p, a); assert.ok(V.marcha(p, a).listo);
  assert.equal(V.ponSello(p, a.id), 5); assert.equal(V.ponSello(p, a.id), 0); assert.equal(p.stars, 7);
  assert.equal(V.capituloActual(p, '2'), b); assert.ok(V.abierto(p, b, '2')); assert.equal(V.sellos(p, '2').length, 1);
});

test('al acabar su curso sigue con el siguiente, y en 6.º el viaje termina', () => {
  mem.clear(); const p = nuevo(); capitulosDe(5).forEach(c => V.ponSello(p, c.id)); assert.equal(V.capituloActual(p, '5').id, '6a');
  capitulosDe(6).forEach(c => V.ponSello(p, c.id)); assert.equal(V.capituloActual(p, '6'), null); assert.deepEqual(V.palabrasDelViaje(p, '6'), []);
  for (const c of '56') assert.ok(!/undefined|NaN/.test(J.viajeHtml(p, c, new Set())));
});

test('la misión trae las palabras del capítulo de ahora, y deja sitio al repaso', () => {
  mem.clear(); const p = nuevo(), cap = capitulosDe(3)[0], l = elegirPalabras(palabras, {}, 3, 7, Date.now(), V.palabrasDelViaje(p, '3'));
  assert.ok(l.every(w => cap.palabras.includes(w.en)));
  const viejas = Object.fromEntries(palabras.filter(w => cursoPalabra(w.en) < 3).map(w => [w.en, { level: 1, ok: 1, ko: 0, due: 0 }])), m = elegirPalabras(palabras, viejas, 3, 7, Date.now(), V.palabrasDelViaje(p, '3')).map(w => w.en);
  assert.ok(m.filter(w => cap.palabras.includes(w)).length >= 2); assert.ok(m.some(w => viejas[w]));
});

test('lo guardado se valida y se une entre dos dispositivos', () => {
  assert.deepEqual(V.estadoViaje({ viaje: { '1a': { c: '2026-12-26', s: '<b>' }, zz: { c: '2026-12-26' }, '1b': 3 } }), { '1a': { c: '2026-12-26' } }); assert.deepEqual(V.estadoViaje({ viaje: [] }), {});
  const u = fusion({ p: {} }, { p: { viaje: { '1a': { c: '2026-12-26' } } } }, { p: { viaje: { '1a': { c: '2026-12-25', s: '2026-12-25' }, '1b': { c: '2026-12-26' } } } }).p.viaje;
  assert.ok(u['1a'].s && u['1a'].c && u['1b'].c);
});

test('el inglés va primero: plan de hoy, mapa y familia', () => {
  mem.clear(); P.guardarCurso('2'); const p = nuevo(), app = readFileSync(raiz + 'js/app.js', 'utf8');
  assert.match(P.textoPlan(p), /haz la misión de inglés/);
  assert.ok(app.indexOf("if (!plan.mision") < app.indexOf("if (!plan.sesion")); assert.ok(/\$\{inglesFamiliaHtml[^]*\$\{semanaHtml/.test(readFileSync(raiz + 'js/familia-panel.js', 'utf8')));
  const h = valleMapa({ p, curso: '2', medias: new Set(), donde: 'maths', heroe: '', nuevas: {} }); assert.match(h, /class="lugar ingles grande"/); assert.equal(h.split(' grande"').length, 2);
  assert.match(valleHoy({ p, curso: '2', paradas: [{ ir: 'mision', n: 'Inglés', ic: 'ingles', m: 'ingles', grande: true }, { ir: 'x', n: 'x', ic: 'mates' }, { ir: 'games', n: 'Jugar', ic: 'jugar' }], titulo: '', heroe: '', nuevas: {} }), /lugar grande ahora/);
  for (const c of '123456') for (const q of [p, (x => { V.apuntaCuento(x, capitulosDe(c)[0].id); V.ponSello(x, capitulosDe(c)[0].id); return x; })(nuevo())]) for (const t of [J.viajeHtml(q, c, new Set()), J.inglesFamiliaHtml(q, 'Ana', c)]) assert.ok(!/undefined|NaN/.test(t));
});
