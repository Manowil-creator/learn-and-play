// v3.26.0 «Familias»: resumen de la semana, límite diario de Friends Stars y contar solo lo comprobado
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const mem = new Map();
globalThis.localStorage = { getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
const P = await import('../js/progress.js'), S = await import('../js/subjects.js'), D = await import('../js/dominio.js'), F = await import('../js/familia.js');
const { TEMARIO } = await import('../js/temario/index.js'), { CASA, casaDe } = await import('../js/guias/casa.js'), { alParar } = await import('../js/premio.js'), { familyReport, consejo } = await import('../js/camino.js'), { guardarEjercicio } = await import('../js/entre.js');
const limpio = h => assert.doesNotMatch(h, /undefined|NaN|null|\[object/);

// Hace avanzar el reloj
const Real = Date; let extra = 0;
globalThis.Date = class extends Real { constructor(...a) { a.length ? super(...a) : super(Real.now() + extra); } static now() { return Real.now() + extra; } };
const pasan = d => { extra += d * 86400000; };

test('en casa: cada tema del temario tiene su nombre y su idea, y no sobra ninguna', () => {
  for (const [m, niveles] of Object.entries(TEMARIO)) {
    const ids = new Set(niveles.flatMap(n => n.temas.map(t => t[2])));
    for (const id of ids) { const c = casaDe(m, id); assert.ok(c && c.que && c.idea, `${m}:${id}`); assert.match(c.idea, /[.?]$/, id); assert.ok(c.que.length <= 70 && c.idea.length <= 160, id); assert.doesNotMatch(c.que + c.idea, /[<>|]/, id); }
    assert.deepEqual(Object.keys(CASA[m]).filter(id => !ids.has(id)), []);
  }
  assert.equal(casaDe('maths', 'constructor'), null); assert.equal(casaDe('nada', 'x'), null);
});

test('límite: quien no toca nada sigue sin límite, y solo valen los de la lista', () => {
  mem.clear();
  const p = P.sanitize({ playMinutes: 41, stars: 9 });
  assert.deepEqual(P.tiempoFs(p), { guardados: 41, limite: 0, jugados: 0, regalo: 0, hoy: 41, tope: false });
  P.gastaFs(p, 41); assert.equal(P.tiempoFs(p).hoy, 0); assert.equal(P.tiempoFs(p).tope, false);
  for (const x of [7, -20, '20', NaN, 1e9, {}]) assert.equal(P.limiteFs(P.sanitize({ limiteFs: x })), 0);
  assert.equal(P.sanitize({ limiteFs: 20 }).limiteFs, 20);
  F.ponLimite(p, 30); assert.equal(p.limiteFs, 30); F.ponLimite(p, 0); assert.ok(!('limiteFs' in p));
});

test('límite: para al llegar, guarda lo que sobra y al día siguiente vuelve a dejar jugar', () => {
  mem.clear(); let p = P.sanitize({ playMinutes: 41 }); F.ponLimite(p, 20); P.save(p);
  for (let i = 0; i < 120; i++) { p = P.load(); assert.ok(P.tiempoFs(p).hoy > 0, `paso ${i}`); P.gastaFs(p, 1 / 6); P.save(p); } // 20 minutos de 10 en 10 segundos
  let t = P.tiempoFs(P.load()); assert.equal(t.hoy, 0); assert.ok(t.tope); assert.equal(Math.ceil(t.guardados - .01), 21);
  assert.match(alParar(t).texto, /para otro día/); assert.doesNotMatch(alParar(t).texto, /gana/);
  pasan(1); t = P.tiempoFs(P.load()); assert.equal(t.jugados, 0); assert.equal(t.hoy, 20);
  p = P.load(); p.playMinutes = 0; assert.equal(P.tiempoFs(p).tope, false); assert.match(alParar(P.tiempoFs(p)).texto, /gana más minutos/);
  assert.match(alParar({ guardados: 0, tope: true }).texto, /Mañana/);
});

test('límite: un jugador nuevo empieza con el más corto de los demás', () => {
  mem.clear(); assert.equal(P.limiteHeredado(), 0);
  P.save({ ...P.load(), listo: true, limiteFs: 45 }); P.elegirPerfil('perfil-2'); P.save({ ...P.load(), listo: true, limiteFs: 15 });
  assert.equal(P.limiteHeredado(), 15);
});

test('diario: apunta cada cosa en su día, guarda catorce y no admite basura', () => {
  mem.clear(); P.completeSession(5, 8); guardarEjercicio('maths', 1, 2, []);
  assert.deepEqual(P.diario(P.load())[P.localDay()], { mision: 1, entre: 1 });
  for (let i = 0; i < 20; i++) { pasan(1); const p = P.load(); P.anota(p, 'maths'); P.save(p); }
  assert.equal(Object.keys(P.load().diario).length, 14);
  assert.deepEqual(P.diario({ diario: { hoy: { fs: 3 }, '2026-01-01': { fs: 'x', maths: -1, raro: 4 }, '2026-01-02': null } }), { '2026-01-01': {} });
});

test('palabras: aprendida es acertarla en dos días distintos; lo de antes se conserva por confirmar', () => {
  mem.clear(); let m;
  for (let i = 0; i < 6; i++) m = P.recordAnswer('cat', true);
  assert.equal(m.level, 3); assert.equal(P.masteryStats().mastered, 0);
  pasan(4); m = P.recordAnswer('cat', true); assert.equal(m.level, 4); assert.equal(P.masteryStats().mastered, 1);
  P.save(P.sanitize({ mastery: { dog: { level: 5, ok: 6, ko: 0, due: 1 }, sun: { level: 4, ok: 4, ko: 0, due: 1 } } }));
  assert.deepEqual([P.masteryStats().mastered, P.masteryStats().porConfirmar], [0, 2]);
  assert.equal(P.recordAnswer('dog', true).level, 5); // no pierde nivel al acertarla
  assert.deepEqual([P.masteryStats().mastered, P.masteryStats().porConfirmar], [1, 1]);
});

test('temas: los de niveles pasados antes salen por confirmar hasta que los acierta', () => {
  mem.clear(); P.guardarCurso('3');
  const p = P.sanitize({ learn: { niv: { 3: { maths: 6 } } } }), L = S.learnState(p), total = D.cuantosSabe(L.dom, 'maths');
  assert.ok(total > 0); assert.equal(D.cuantosComprobados(L.dom, 'maths'), 0);
  p.learn = L; assert.match(familyReport(p), new RegExp(`${total} por confirmar`)); assert.doesNotMatch(familyReport(p), /aprendidos?</);
  const [k] = Object.keys(L.dom.maths), x = D.temaPorClave('maths', k); L.dom.maths[k].dia = P.localDay();
  D.anotaRespuesta(L.dom, 'maths', { prompt: 'a', correct: 1, options: [1, 2], guia: x.id, nivel: x.nivel }, true, 1);
  assert.equal(D.cuantosComprobados(L.dom, 'maths'), 1); assert.equal(D.cuantosSabe(L.dom, 'maths'), total);
});

test('semana: dice qué ha aprendido, qué le cuesta y qué hacer en casa', () => {
  mem.clear(); P.guardarCurso('2');
  const p = P.load(), L = S.learnState(p), q = id => ({ ...S.preguntaDeGuia('maths', 3, id, []), guia: id, nivel: 3 });
  for (let i = 0; i < 40 && !D.aprendido(L.dom, 'maths', D.temaPorClave('maths', '3:reloj2')); i++) D.anotaRespuesta(L.dom, 'maths', q('reloj2'), true, 1000 + i);
  S.anotaRepaso(L, 'maths', [q('restar100'), q('restar100'), q('restar100')], new Set());
  p.learn = L; p.learn.hist[P.localDay()] = 2; P.marcarDia(p); P.anota(p, 'maths', 2); P.save(p);
  const s = F.semanaDe(P.load());
  assert.deepEqual(s.aprendidos.map(x => x.id), ['reloj2']); assert.equal(s.cuesta[0].id, 'restar100'); assert.deepEqual([s.dias, s.lecciones, s.materias.maths], [1, 2, 2]);
  const h = F.semanaHtml(P.load(), 'Ana', consejo(P.load(), 'Ana')); limpio(h);
  assert.match(h, /La semana de Ana/); assert.ok(h.includes(CASA.maths.restar100.idea)); assert.ok(h.includes('Leer la hora en punto y media'));
  pasan(8); assert.equal(F.semanaDe(P.load()).aprendidos.length, 0);
});

test('semana: sin actividad, recién llegado o con datos raros, se lee bien', () => {
  mem.clear();
  for (const p of [P.sanitize(null), P.sanitize({ streak: 3, lastSessionDay: P.localDay(-1), learn: { hist: { [P.localDay(-1)]: 2 } } }), P.sanitize({ diario: 7, desde: 'x', learn: { rep: { maths: [{}] }, dom: { maths: { '3:reloj2': { n: 1, dia: 'x', a: '<b>', v: 5 } } } } })]) {
    const h = F.semanaHtml(p, 'Leo', consejo(p, 'Leo')) + F.limiteHtml(p, 'Leo') + familyReport(p); limpio(h); assert.doesNotMatch(h, /<b>'/);
  }
  assert.match(F.semanaHtml(P.sanitize(null), 'Leo', consejo(P.sanitize(null), 'Leo')), /aún no ha hecho lecciones/);
  assert.match(F.limiteHtml(P.sanitize(null), 'Leo'), /Sin límite<\/b>/);
});

test('un fallo suelto no es una dificultad, ni lo es algo que acaba de aprender', () => {
  mem.clear(); const L = S.learnState(P.load()), q = { ...S.preguntaDeGuia('maths', 3, 'sumar100', []), guia: 'sumar100', nivel: 3 };
  S.anotaRepaso(L, 'maths', [q], new Set()); assert.equal(F.leCuesta(L).length, 0);
  L.miss.lengua = ['El plural de «pez» es…|peces', 'El plural de «luz» es…|luces']; assert.deepEqual(F.leCuesta(L).map(x => x.id), ['plurales']);
  assert.equal(F.leCuesta(L, new Set(['lenguaplurales'])).length, 0);
});

test('Friends Stars usa el reloj común y las dos partes no se borran la copia sin conexión', () => {
  const html = fs.readFileSync('friends-stars/index.html', 'utf8'), fsw = fs.readFileSync('friends-stars/sw.js', 'utf8'), sw = fs.readFileSync('sw.js', 'utf8');
  assert.match(html, /<script type="module" src="\.\.\/js\/premio\.js"><\/script>/); assert.doesNotMatch(html, /lp-lock/);
  for (const f of ['premio.js', 'progress.js', 'padres.js']) assert.ok(fsw.includes(`'../js/${f}'`), f);
  assert.match(fsw, /startsWith\('learn-and-play-friends-stars-'\)/); assert.match(sw, /startsWith\("learn-and-play-v"\)/);
});
