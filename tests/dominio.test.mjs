// v3.24.0 «Repasar hasta dominar»: cuándo se aprende un tema, cuándo vuelve, cuándo se sube de nivel y qué pasa con el progreso anterior
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const mem = new Map();
globalThis.localStorage = { getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
// Reloj que se puede adelantar
const Real = Date; let salto = 0;
globalThis.Date = class extends Real { constructor(...a) { a.length ? super(...a) : super(Real.now() + salto * 864e5); } static now() { return Real.now() + salto * 864e5; } };
const P = await import('../js/progress.js'), S = await import('../js/subjects.js'), D = await import('../js/dominio.js'), G = await import('../js/logros.js');
const { panelHtml, PESTANAS } = await import('../js/panel.js'), { caminoHtml, familyReport } = await import('../js/camino.js');
const M = Object.keys(S.TEMARIO), nueva = c => { mem.clear(); salto = 0; P.guardarCurso(c); return S.learnState(P.sanitize(null)); };
const responde = (L, m, x, bien, veces = 1) => { let r = ''; for (let i = 0; i < veces; i++) { const q = S.preguntaDeGuia(m, x.nivel, x.id, L.vis[m] || []); S.anotaVistas(L, m, [q]); r = D.anotaRespuesta(L.dom, m, q, bien, S.huella(q)) || r; } return r; };

test('un tema se aprende con las 5 primeras seguidas u 8 de 10; con menos, no', () => {
  const L = nueva('3'), [a, b] = D.temasDeNivel('maths', 5), e = x => D.estadoTema(L.dom, 'maths', x);
  assert.equal(responde(L, 'maths', a, true, 4), ''); assert.equal(e(a).n, 0); assert.equal(responde(L, 'maths', a, true), 'aprendido'); assert.equal(e(a).dia, P.localDay(2));
  responde(L, 'maths', b, false, 3); responde(L, 'maths', b, true, 7); assert.equal(e(b).n, 0); assert.ok(D.avanceTema(e(b)) < 100);
  assert.equal(responde(L, 'maths', b, true), 'aprendido');
});

test('la misma pregunta repetida no cuenta, y hacen falta dos formas de preguntar si las hay', () => {
  const L = nueva('3'), [x] = D.temasDeNivel('maths', 5), q = S.preguntaDeGuia('maths', 5, x.id);
  for (let i = 0; i < 9; i++) D.anotaRespuesta(L.dom, 'maths', q, true, S.huella(q));
  assert.equal(L.dom.maths[x.clave].n, 0); assert.equal(L.dom.maths[x.clave].r.length, 1);
  const y = D.temasDeNivel('maths', 3).find(t => t.id === 'dobles'); let n = 0;
  for (let i = 0; i < 400 && n < 7; i++) { const d = S.preguntaDeGuia('maths', 3, 'dobles'); if (/doble/.test(d.prompt)) { n++; D.anotaRespuesta(L.dom, 'maths', d, true, n); } }
  assert.equal(L.dom.maths[y.clave].n, 0);
  for (let i = 0; i < 400; i++) { const d = S.preguntaDeGuia('maths', 3, 'dobles'); if (/mitad/.test(d.prompt)) { D.anotaRespuesta(L.dom, 'maths', d, true, 99); break; } }
  assert.equal(L.dom.maths[y.clave].n, 1);
});

test('todos los temas de todos los niveles se pueden aprender y llevan a pasar de nivel', () => {
  for (const m of M) for (let n = 1; n <= 12; n++) {
    const L = nueva(String(Math.ceil(n / 2))); L.lvl[m] = n;
    for (const x of D.temasDeNivel(m, n)) for (let i = 0; i < 60 && !D.aprendido(L.dom, m, x); i++) responde(L, m, x, true);
    assert.ok(D.nivelHecho(L.dom, m, n), `${m} ${n}`);
    assert.equal(S.subeNivel(L, m, String(Math.ceil(n / 2))), n < 12, `${m} ${n}`);
  }
});

test('repaso de temas: a los 2, 7, 14 y 30 días; si no se recuerda vuelve mañana y no se pierde', () => {
  const L = nueva('3'), [x] = D.temasDeNivel('maths', 5); responde(L, 'maths', x, true, 5);
  const e = L.dom.maths[x.clave], toca = () => D.pendientes(L, 'maths').length;
  assert.equal(toca(), 0); salto = 1; assert.equal(toca(), 0); responde(L, 'maths', x, true); assert.equal(e.n, 1); // antes de tiempo no cuenta
  salto = 2; assert.equal(toca(), 1); responde(L, 'maths', x, true); assert.equal(e.n, 2); assert.equal(e.dia, P.localDay(7)); assert.equal(toca(), 0);
  salto = 9; responde(L, 'maths', x, true); assert.equal(e.n, 3); assert.equal(e.dia, P.localDay(14)); assert.equal(D.cuantosSeguros(L.dom, 'maths'), 1);
  salto = 23; responde(L, 'maths', x, false); assert.equal(e.n, 1); assert.equal(e.dia, P.localDay(1)); assert.ok(D.aprendido(L.dom, 'maths', x));
});

test('preguntas falladas: vuelven a los 1, 4 y 10 días, también las guardadas sin fecha', () => {
  const L = nueva('3'), q = S.mathQ(5), k = new Set([S.clave(q)]); S.anotaRepaso(L, 'maths', [q]);
  for (const d of [1, 4, 10]) { assert.equal(L.rep.maths[0].dia, P.localDay(d)); assert.equal(D.pendientes(L, 'maths').length, 0); salto += d; assert.equal(D.pendientes(L, 'maths').length, 1); S.anotaRepaso(L, 'maths', [], k); }
  assert.equal(L.rep.maths.length, 0);
  const v = S.learnState({ learn: { rep: { lengua: [S.lenQ(5)] } } }); assert.equal(D.pendientes(v, 'lengua').length, 1);
});

test('repaso de hoy: hasta cinco, de varias materias, y entra en el plan', () => {
  const L = nueva('3');
  assert.equal(P.planHoy(P.sanitize(null)).conRepaso, false);
  for (const m of M) S.anotaRepaso(L, m, Array.from({ length: 4 }, () => S.preguntaNueva(m, 5)));
  salto = 1; const l = D.repasoDeHoy(L); assert.equal(l.length, 5); assert.equal(new Set(l.map(x => x.mat)).size, 5);
  const p = P.sanitize({ learn: L, lastSessionDay: P.localDay() }); p.learn.hist[P.localDay()] = 1;
  assert.deepEqual(P.planHoy(p), { conRepaso: true, repaso: false, mision: true, leccion: true, sesion: false, hecho: false }); assert.equal(P.cierraPlan(p), false); assert.match(P.textoPlan(p), /haz la parte de Mates\.$/);
  p.learn.rdia = P.localDay(); assert.equal(P.cierraPlan(p), true);
  const vacio = P.sanitize({ learn: { rep: { maths: [S.mathQ(5)] } } }); assert.equal(P.textoPlan(vacio), 'Para acabar la sesión de hoy, haz la misión de inglés y la parte de Mates.');
  assert.ok(P.planHoy(P.sanitize({ ...vacio, lastComboDay: P.localDay() })).hecho); // quien ya lo cerró antes de actualizar no lo pierde
});

test('nivel: una lección floja baja uno, y una buena lo devuelve sin repetir los temas', () => {
  const L = nueva('4');
  assert.deepEqual(S.cambiaNivel(L, 'maths', '4', 7, 3), { sube: false, baja: true }); assert.equal(L.lvl.maths, 6);
  const G2 = S.learnState({ learn: JSON.parse(JSON.stringify(L)) }); assert.deepEqual(G2.alto, { 4: { maths: 7 } });
  assert.deepEqual(S.cambiaNivel(G2, 'maths', '4', 6, 6), { sube: false, baja: false });
  assert.deepEqual(S.cambiaNivel(G2, 'maths', '4', 6, 7), { sube: true, baja: false }); assert.equal(G2.lvl.maths, 7); assert.deepEqual(G2.alto[4], {});
  const H = nueva('4'); for (const x of D.temasDeNivel('maths', 7)) H.dom.maths[x.clave] = { n: 1, dia: '2999-01-01', v: 5, r: [] };
  assert.ok(S.cambiaNivel(H, 'maths', '4', 7, 2).baja); // aunque los tuviera aprendidos, una floja no sube
  assert.deepEqual(S.cambiaNivel(G2, 'maths', '4', 7, 10), { sube: false, baja: false }); // diez aciertos de dos temas no pasan el nivel
});

test('un solo tema que se atasca no cierra el paso para siempre', () => {
  const L = nueva('3'), l = D.temasDeNivel('maths', 5);
  l.slice(1).forEach(x => { L.dom.maths[x.clave] = { n: 1, dia: '2999-01-01', v: 5, r: [] }; });
  responde(L, 'maths', l[0], false, 19); assert.ok(!D.nivelHecho(L.dom, 'maths', 5)); responde(L, 'maths', l[0], false); assert.ok(D.nivelHecho(L.dom, 'maths', 5));
  S.anotaGuias(L, 'maths', l.map(x => x.id)); assert.ok(S.planLeccion(L, 'maths', 6, 3).pasos.some(p => p.id === l[0].id && p.nivel === 5), 'y sigue saliendo');
});

// Un curso simulado: cuántas lecciones cuesta un nivel según lo que acierta a la primera
test('ritmo: un nivel no se pasa en un día ni se hace eterno', () => {
  const lecciones = (m, nivel, acierta) => {
    const curso = Math.ceil(nivel / 2), L = nueva(String(curso)); L.lvl[m] = nivel; let n = 0;
    while (n < 80) {
      n++; salto = n; const { pasos, nuevas } = S.planLeccion(L, m, nivel, curso); assert.equal(pasos.length, 10); S.anotaGuias(L, m, nuevas);
      for (const x of pasos) {
        if (x.tipo === 'medio') continue;
        const q = x.tipo === 'repaso' ? x.q : x.tipo === 'mezcla' ? S.preguntaVista(m, nivel, L.guias[m], L.vis[m]) : S.preguntaDeGuia(m, x.nivel || nivel, x.id, L.vis[m]), ok = Math.random() < acierta;
        S.anotaVistas(L, m, [q]); D.anotaRespuesta(L.dom, m, q, ok, S.huella(q)); S.anotaRepaso(L, m, ok ? [] : [q], new Set(ok ? [S.clave(q)] : []));
      }
      if (D.nivelHecho(L.dom, m, nivel)) return n;
    }
    return n;
  };
  // Todos los cursos tienen ya muchos temas por nivel: con un tema nuevo por lección, unas lecciones más que temas. Se prueban dos niveles (1 y 4)
  for (const n of [1, 4]) {
    const media = a => { const l = []; for (const m of M) for (let i = 0; i < 4; i++) l.push(lecciones(m, n, a)); return [l.reduce((x, y) => x + y) / l.length, Math.min(...l), Math.max(...l)]; };
    const [todo, bien, justo] = [1, .85, .65].map(media), temas = Math.max(...M.map(m => D.temasDeNivel(m, n).length));
    if (process.env.VER) console.log({ temas, todo, bien, justo });
    assert.ok(todo[1] >= 5 && todo[2] <= temas * 1.4, todo.join()); assert.ok(bien[0] < 30 && bien[2] < 80, bien.join()); assert.ok(justo[0] > bien[0], justo.join());
  }
});

test('actualizar desde la 3.23: no se pierde nada y lo ya pasado cuenta como aprendido, con su repaso repartido', () => {
  nueva('4');
  const rep = { maths: [S.mathQ(8)], medio: [{ ...S.socialesQ(7), guia: 'relieve', nivel: 7 }] }; delete rep.maths[0].nivel;
  const antes = { v: 1, nombre: 'Leo', personaje: 'fox', stars: 312, sessions: 14, played: { maths: 9, moto: 4 }, badges: ['first-mission', 'perfect'], medallas: { racha: 2, estrellas: 2 }, streak: 5, bestStreak: 8, lastLearnDay: P.localDay(-1), lastSessionDay: P.localDay(-1), comboDays: 3, playMinutes: 41, creditsEarned: 200, mastery: { cat: { level: 5, ok: 6, ko: 0, due: 1 } }, copas: { x: 1 }, ajedrez: { lec: ['a'] },
    learn: { niv: { 4: { maths: 9, lengua: 7, medio: 8 } }, guias: { maths: ['cifras', 'multiplicar'] }, hist: { [P.localDay(-1)]: 2 }, vis: { maths: [5] }, miss: { maths: ['§sumas§7 + 5 = ?|12'] }, rep, n: 3, day: '' } };
  mem.set('learn-and-play-progress', JSON.stringify(antes));
  const p = P.load(), L = S.learnState(p);
  for (const k of Object.keys(antes)) if (k !== 'learn') assert.deepEqual(p[k], antes[k], k);
  for (const k of ['guias', 'hist', 'vis', 'miss']) assert.deepEqual(L[k], antes.learn[k], k); assert.deepEqual(L.niv, { 4: { maths: 9, lengua: 7, natura: 8, sociales: 8 } });
  assert.equal(L.rep.maths.length, 1);
  assert.equal(D.cuantosSabe(L.dom, 'maths'), 15 /* los que había antes de la v3.40 */); assert.equal(D.cuantosSabe(L.dom, 'lengua'), 0); assert.deepEqual(Object.keys(L.dom.natura), ['7:ecosistemas']); assert.deepEqual(Object.keys(L.dom.sociales).sort(), ['7:comunidades', '7:relieve']);
  const dias = {}; for (const m of M) for (const e of Object.values(L.dom[m])) { assert.ok(e.dia > P.localDay()); dias[e.dia] = (dias[e.dia] || 0) + 1; } assert.ok(Math.max(...Object.values(dias)) <= 2);
  assert.deepEqual(G.medallas(p).filter(m => antes.medallas[m.id]).map(m => m.rango >= antes.medallas[m.id]), [true, true]);
  for (const [id] of PESTANAS) assert.doesNotMatch(panelHtml(p, 'Leo', id), /undefined|NaN/, id);
  for (const m of M) assert.doesNotMatch(caminoHtml(p, '4', m), /undefined|NaN/); assert.doesNotMatch(familyReport(p), /undefined|NaN/);
  // Guardar y volver a abrir da lo mismo, y cabe en una copia
  p.learn = L; P.save(p); assert.deepEqual(S.learnState(P.load()), JSON.parse(JSON.stringify(L))); assert.ok(P.parseProgress(mem.get('learn-and-play-progress')).stars === 312);
});

test('datos importados raros: no rompen ni cuelan HTML', () => {
  nueva('4');
  const x = D.temasDeNivel('maths', 7)[0].clave;
  const L = S.learnState({ learn: { dom: { maths: { [x]: { n: 99, dia: '<b>', v: 'x', r: 'z' }, '7:<img>': { n: 1 }, __proto__: { n: 1 } }, lengua: 4 }, alto: { 4: { maths: 99, x: 1 }, 9: 3 }, rdia: 4, rep: { maths: [{ ...S.mathQ(5), n: 9, dia: '<i>', nivel: 40 }] } } });
  assert.deepEqual(L.dom.maths, { [x]: { n: 4, dia: '', v: 0, r: [] } }); assert.deepEqual(L.dom.lengua, {}); assert.equal(L.rdia, '');
  assert.equal(L.rep.maths[0].nivel, undefined); assert.equal(L.rep.maths[0].dia, undefined); assert.equal(D.repasoDeHoy(L).length, 2);
});

test('premios: sin corazones, sin créditos a la vista del niño, y Friends Stars no da estrellas', () => {
  const lee = f => fs.readFileSync(f, 'utf8');
  assert.doesNotMatch(lee('js/session.js'), /hearts|corazon|créditos/); assert.doesNotMatch(lee('js/subjects.js'), /\+\$\{total \* 2\}|créditos/);
  assert.doesNotMatch(panelHtml(P.sanitize({ stars: 70 }), 'Ana', 'medallas'), /créditos|seguido|Insignias/); assert.doesNotMatch(lee('friends-stars/index.html'), /lp\.stars=/);
});

test('«Lo he dicho» sin micrófono es práctica: la palabra deja de ser nueva, pero no sube', () => {
  nueva('4'); P.recordPractice('cat'); assert.equal(P.load().mastery.cat.level, 0); P.recordAnswer('cat', true); P.recordPractice('cat'); assert.equal(P.load().mastery.cat.level, 1);
});

test('un tema que sale en dos niveles es uno solo, también con las preguntas de más, y se recupera lo que se guardó dos veces', () => {
  const clave = (m, id) => new Set(Array.from({ length: 12 }, (_, i) => D.temasDeNivel(m, i + 1)).flat().filter(x => x.id === id).map(x => x.clave));
  for (const [m, l] of [['ingles', ['saludos', 'puedoHay', 'preguntas3', 'reglasPasado', 'lectura3', 'pasadoPlanes', 'futuro']], ['lengua', ['sujeto', 'dichos', 'conectores']], ['natura', ['vivos', 'higiene', 'animales', 'plantas']]]) for (const id of l) assert.equal(clave(m, id).size, 1, id);
  const e = (n, v) => ({ n, dia: '2026-12-30', v, r: [] });
  assert.deepEqual(D.dominioOk({ ingles: { '2:saludos': e(1, 5) } }).ingles['1:saludos'], e(1, 5));
  assert.equal(D.dominioOk({ ingles: { '1:saludos': e(2, 9), '2:saludos': e(1, 5) } }).ingles['1:saludos'].n, 2);
  assert.equal(D.dominioOk({ ingles: { '1:saludos': e(0, 3), '2:saludos': e(1, 5) } }).ingles['1:saludos'].n, 1);
});
