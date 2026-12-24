// v3.13.0: frases por tema, créditos pendientes, racha con todas las materias, repaso de fallos y temas del informe
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const mem = new Map();
globalThis.localStorage = { getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
const { load, save, completeSession, sumarCreditos, marcarDia, totalDias, sanitize, localDay } = await import('../js/progress.js');
const { inglesQ, mathQ, lenQ, naturaQ, socialesQ, temaDe, learnState, anotaRepaso, paraRepasar, clave } = await import('../js/subjects.js');
const { guardarEjercicio } = await import('../js/entre.js');
const { familyReport } = await import('../js/camino.js');
const { frases } = await import('../js/games/sentence.js');

test('Frases: cada tema tiene al menos 6 frases propias para ordenar', () => {
  const vistas = new Set();
  for (const f of fs.readdirSync('data')) {
    const l = frases(JSON.parse(fs.readFileSync(`data/${f}`, 'utf8')));
    assert.ok(l.length >= 6, `${f}: ${l.length}`);
    l.forEach(x => vistas.add(x.frase));
  }
  assert.ok(vistas.size > 200);
});

test('créditos: sin haber abierto Friends Stars quedan apuntados y no se pierden', () => {
  mem.clear();
  assert.equal(completeSession(4, 8).coins, 8);
  sumarCreditos(5);
  assert.equal(mem.get('fs_pendiente'), '13');
  mem.set('learn-and-play-profile', 'perfil-2'); sumarCreditos(3);
  assert.equal(mem.get('fs_pendiente-perfil-2'), '3');
  assert.equal(mem.get('fs_pendiente'), '13');
});

test('días: vale cualquier materia, una vez al día, y conserva los de versiones anteriores', () => {
  mem.clear();
  const p = sanitize({ streak: 4, lastSessionDay: localDay(-1) });
  assert.equal(totalDias(p), 4); marcarDia(p); assert.equal(p.diasTotal, 5);
  marcarDia(p); assert.equal(p.diasTotal, 5);
  const q = sanitize({ streak: 4, bestStreak: 9, lastSessionDay: localDay(-3) });
  marcarDia(q); assert.equal(q.diasTotal, 10); // un hueco no quita nada
});

test('repaso: lo fallado se guarda, se quita al recordarlo tres días distintos y no admite HTML importado', () => {
  for (const [s, g] of [['ingles', inglesQ], ['maths', mathQ], ['lengua', lenQ], ['natura', naturaQ], ['sociales', socialesQ]]) for (let l = 1; l <= 12; l++) for (let i = 0; i < 150; i++) {
    const q = g(l); assert.ok(paraRepasar(q), q.prompt); assert.ok(temaDe(s, q.prompt), q.prompt);
  }
  mem.clear();
  const q = mathQ(6); guardarEjercicio('maths', 6, 2, [q.prompt], [q]);
  const L = learnState(load());
  assert.equal(L.rep.maths.length, 1); assert.equal(clave(L.rep.maths[0]), clave(q));
  anotaRepaso(L, 'maths', [], new Set([clave(q)])); assert.equal(L.rep.maths.length, 1); // acertarla el mismo día no basta
  for (let i = 0; i < 3; i++) { assert.equal(L.rep.maths.length, 1); L.rep.maths[0].dia = localDay(); anotaRepaso(L, 'maths', [], new Set([clave(q)])); }
  assert.equal(L.rep.maths.length, 0);
  const malo = { prompt: 'a', correct: '<img src=x>', options: ['<img src=x>', 'b', 'c', 'd'], why: '' };
  assert.equal(learnState({ learn: { rep: { maths: [malo, null, 3] } } }).rep.maths.length, 0);
});

test('informe: dice temas, sin código ni preguntas sueltas', () => {
  const html = familyReport({ learn: { miss: { maths: ['<img class="art-icon" src="x.svg"> Hay 3 cajas con 3 lápices cada una.', '54 − 39 = ?', '32 − 13 = ?'], lengua: ['El plural de «pez» es…'] } } });
  assert.match(html, /Restas/); assert.match(html, /Problemas/); assert.match(html, /Plurales/);
  assert.doesNotMatch(html, /&#60;|54 −/);
});

test('privacidad: Friends Stars no carga nada de Google ni crea cuentas sin permiso', () => {
  const s = fs.readFileSync('friends-stars/index.html', 'utf8');
  assert.doesNotMatch(s, /fonts\.googleapis/);
  assert.match(s, /if\(!cloudPermiso\(\)\)\{refreshAccUI\(\);return;\}/);
});
