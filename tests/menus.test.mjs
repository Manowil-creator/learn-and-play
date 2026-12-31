// v3.21.0 «Menús sencillos»: cuatro pestañas, inglés junto, «Lo que ya sé» y curso solo en Familia
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const mem = new Map();
globalThis.localStorage = { getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
const P = await import('../js/progress.js'), S = await import('../js/subjects.js'), Z = await import('../js/zona-ingles.js'), Pa = await import('../js/panel.js');
const { cuentosDe, STORIES } = await import('../js/stories.js'), { juegosDe } = await import('../js/games/mezcla.js'), { caminoHtml } = await import('../js/camino.js'), { MEDALLAS } = await import('../js/logros.js');
const temas = fs.readdirSync('data').map(f => JSON.parse(fs.readFileSync(`data/${f}`, 'utf8'))), app = fs.readFileSync('js/app.js', 'utf8');

test('palabras y cuentos: a cada curso le salen los suyos y no se pierde ninguno', () => {
  for (const c of '123456') {
    const { suyos, repasar, luego } = Z.temasDe(temas, c), todos = [...suyos, ...repasar, ...luego];
    assert.ok(suyos.length >= 6 && suyos.length <= 8, `${c}.º: ${suyos.length}`);
    assert.equal(new Set(todos).size, temas.length); assert.equal(todos.length, temas.length);
    const [a, b] = cuentosDe(c); assert.ok(a.length); assert.equal(a.length + b.length, STORIES.length);
    for (const [z] of Z.ZONAS.slice(1)) assert.ok(!/undefined|NaN/.test(Z.zonaHtml(z, temas, c, () => 'star', new Set())), z);
  }
});

test('un tema mezcla sus cinco juegos; en 1.º todavía sin ordenar frases', () => {
  assert.equal(juegosDe('2').length, 5); assert.deepEqual(juegosDe('1').map(j => j.id), ['listen', 'memory', 'balloons', 'catcher']);
});

test('camino: el nivel de ahora se puede empezar sin buscarlo', () => {
  mem.clear(); P.guardarCurso('6');
  const h = caminoHtml(P.sanitize(null), '6', 'maths');
  assert.ok(h.indexOf('data-l="11"') < h.indexOf('cm-path')); assert.match(h, /▶ Empezar/);
});

test('lo que ya sé: solo cuenta los niveles pasados en la app, también los de otro curso', () => {
  mem.clear(); P.guardarCurso('4');
  assert.deepEqual(S.superados(S.learnState(P.sanitize(null)), 'maths'), []);
  const p = P.sanitize({ learn: { niv: { 3: { maths: 6 }, 4: { maths: 9, lengua: 6 } } }, mastery: { cat: { level: 5, due: 2 }, dog: { level: 3, due: 9 } } }), L = S.learnState(p);
  assert.deepEqual(S.superados(L, 'maths'), [5, 7, 8]); assert.deepEqual(S.superados(L, 'lengua'), []);
  const palabras = temas.flatMap(t => t.words); assert.deepEqual(Pa.palabrasSabidas(p, palabras).map(w => w.en), ['cat']);
  assert.ok(Pa.PESTANAS.some(x => x[0] === 'sabe')); assert.ok(!/undefined|NaN/.test(Pa.panelHtml(p, 'Ana', 'sabe', palabras)));
});

test('el curso solo se cambia en Familia, y Familia pide el código', () => {
  assert.ok(!app.includes('data-curso="')); assert.equal(fs.readFileSync('js/familia-panel.js', 'utf8').split('<button class="age ${curso === c').length, 2);
  assert.equal(app.split("view = 'family'").length, 4); // Familia, elegir cuenta en la primera pantalla y, ya dentro, al volver de Google
  assert.equal((app.match(/if \(!await window\.LPPadres\.pedir\([^)]*\)\) return;\n(  if \(!nube\.sesion\(\)\) return nube\.conGoogle\(\);\n)?[^\n]*view = 'family'/g) || []).length, 2);
});

test('medallas: todos los botones «Ir» llevan a un sitio que existe', () => {
  for (const m of MEDALLAS) assert.ok(['mision', 'learn', 'stories', 'games', 'copa', 'ajedrez', 'damas', 'programar', 'dinero', 'enigmas', 'internet', 'inventos', 'musica'].includes(m.ir), m.ir);
});
