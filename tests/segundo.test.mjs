// v3.35.0 «2.º completo»: objetivos (mínimo, deseable y extra), temas nuevos, figuras y qué pasa con quien ya iba por delante
import test from 'node:test';
import assert from 'node:assert/strict';
const mem = new Map();
globalThis.localStorage = { getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
const P = await import('../js/progress.js'), S = await import('../js/subjects.js'), D = await import('../js/dominio.js'), T = await import('../js/temario/segundo.js');
const { figura, figuraOk } = await import('../js/temario/figuras.js'), { paraVoz } = await import('../js/speech.js');
const M = Object.keys(S.TEMARIO), ORDEN = ['min', 'des', 'ext'];

test('2.º: cada tema lleva su objetivo, y van primero los mínimos, después los deseables y al final los extra', () => {
  for (const m of M) {
    S.TEMARIO[m].forEach((n, i) => n.temas.forEach(t => assert.equal(ORDEN.includes(t[3]), i < 12, `${m} ${i + 1} ${t[0]}`)));
    for (const i of [0, 1, 2, 3, 4, 5]) { const l = S.TEMARIO[m][i].temas.map(t => ORDEN.indexOf(t[3])); assert.deepEqual(l, [...l].sort(), `${m} ${i + 1}`); assert.ok(l.filter(x => !x).length >= 5, `${m} ${i + 1}`); }
    const ids = S.TEMARIO[m][3].temas.map(t => t[2]); assert.equal(new Set(ids).size, ids.length);
  }
});

test('extra: se enseña, pero no frena el paso de nivel', () => {
  const L = S.learnState({}), hecho = { n: 1, dia: '2999-01-01', v: 5, r: [] };
  for (const x of D.temasDeNivel('maths', 4)) if (x.t[3] !== 'ext') L.dom.maths[x.clave] = { ...hecho };
  assert.equal(D.nivelHecho(L.dom, 'maths', 4), false);
  for (const x of D.temasDeNivel('maths', 4)) if (x.t[3] === 'ext') L.dom.maths[x.clave] = { n: 0, dia: '', v: 2, r: [0, 0] };
  assert.equal(D.nivelHecho(L.dom, 'maths', 4), true);
  delete L.dom.maths['4:medios']; assert.equal(D.nivelHecho(L.dom, 'maths', 4), false);
});

test('quien ya iba por delante en 2.º también recibe los temas nuevos, empezando por los primeros', () => {
  mem.clear(); P.guardarCurso('2');
  const p = P.sanitize({ learn: { niv: { 2: { maths: 5 } } } }), L = S.learnState(p), nuevos = new Set(T.MATES3.map(t => t[2]));
  assert.ok(D.cuantosSabe(L.dom, 'maths') > 5); for (const k of Object.keys(L.dom.maths)) assert.ok(!nuevos.has(k.split(':')[1]), k);
  const plan = S.planLeccion(L, 'maths', 5, 2); assert.deepEqual(plan.nuevas, ['mental']); assert.equal(plan.pasos.length, 10);
  const paso = plan.pasos.find(x => x.tipo === 'tema' && x.id === 'mental'); assert.equal(paso.nivel, 3);
  assert.equal(S.preguntaDeGuia('maths', paso.nivel, paso.id).guia, 'mental');
  // Explicado y a medias: se sigue practicando aunque su nivel ya haya pasado
  S.anotaGuias(L, 'maths', ['mental']); L.dom.maths['3:mental'] = { n: 0, dia: '', v: 2, r: [1, 0] };
  assert.ok(S.planLeccion(L, 'maths', 5, 2).pasos.some(x => x.id === 'mental' && x.nivel === 3));
  // En otro curso no cambia nada
  mem.clear(); P.guardarCurso('3'); const L3 = S.learnState(P.sanitize({ learn: { niv: { 3: { maths: 6 } } } })); assert.ok(!nuevos.has(S.planLeccion(L3, 'maths', 6, 3).nuevas[0]));
});

test('números en letra y signos', () => {
  for (const [n, t] of [[16, 'dieciséis'], [21, 'veintiuno'], [31, 'treinta y uno'], [100, 'cien'], [101, 'ciento uno'], [555, 'quinientos cincuenta y cinco'], [716, 'setecientos dieciséis'], [999, 'novecientos noventa y nueve']]) assert.equal(T.enLetra(n), t);
  assert.match(paraVoz(`38 ${T.MENOR} 52`), /38\s+menor que\s+52/);
});

test('figuras: el calendario, los caminos y los votos cuadran con la respuesta', () => {
  const de = id => [...T.MATES3, ...T.MATES4, ...T.MATES4B].find(t => t[2] === id)[1], SEM = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
  for (let i = 0; i < 1500; i++) {
    let q = de('calendario')(), m = q.prompt.match(/es el (\d+)/); if (m) assert.equal(q.correct, SEM[(q.fig[1] + +m[1] - 1) % 7]);
    q = de('medir')(); if (q.fig) assert.equal(+q.correct, q.fig[1]);
    q = de('mover')(); m = q.prompt.match(/avanza (.+)\. ¿/); const [, r, ...s] = q.fig, i = m ? ['Casa', 'Flor', 'Sol'].indexOf(q.correct) : ['Casa', 'Flor', 'Sol'].indexOf(q.prompt.match(/«(.+)»/)[1]);
    let x = r % 5, y = Math.floor(r / 5); for (const [, k, d] of (m ? m[1] : q.correct).matchAll(/(\d) casillas? (?:a la |hacia )(\p{L}+)/gu)) { if (d === 'derecha') x += +k; if (d === 'izquierda') x -= k; if (d === 'abajo') y += +k; if (d === 'arriba') y -= k; } assert.equal(y * 5 + x, s[i], q.prompt);
    q = de('igualdad')(); m = q.prompt.match(/medio\? (\d+) ___ (\d+)/); if (m) assert.equal(q.correct, +m[1] > +m[2] ? T.MAYOR : +m[1] < +m[2] ? T.MENOR : '=');
    q = de('patrones')(); assert.ok(figuraOk(q.fig));
  }
  for (const f of [['regla', 13], ['mes', 7, 30], ['pictograma', '<b>', 2], ['pictograma', 'Pera', 9], ['patron', 'x'], ['simetria', 'cubo', 1], ['rejilla', 1, 1, 2, 3], ['rejilla', 1, 2, 3, 20]]) { assert.ok(!figuraOk(f), f.join()); assert.equal(figura(f), ''); }
});

test('Familia y camino: los objetivos se cuentan en los cursos comparados con el decreto, y el camino dice cuáles son extra', async () => {
  const { familyReport, caminoHtml } = await import('../js/camino.js');
  mem.clear(); P.guardarCurso('2'); const L = S.learnState({}), o = D.objetivos(L.dom, 2), total = M.reduce((n, m) => n + new Set([3, 4].flatMap(k => D.temasDeNivel(m, k)).map(x => x.clave)).size, 0);
  assert.equal(o.min[1] + o.des[1] + o.ext[1], total); assert.deepEqual([o.min[0], o.des[0], o.ext[0]], [0, 0, 0]);
  if (process.env.VER) console.log(o, total);
  assert.match(familyReport(P.load()), new RegExp(`Mínimos</b> .*: 0 de ${o.min[1]}`));
  const p = P.load(); p.learn = S.learnState(p); p.learn.lvl.maths = 4; assert.match(caminoHtml(p, '2', 'maths'), /son un extra: repartir, problemas de dos pasos/); p.learn.lvl.maths = 3; assert.doesNotMatch(caminoHtml(p, '2', 'maths'), /son un extra/);
  for (const c of ['1', '3', '4', '5', '6']) { P.guardarCurso(c); assert.ok(D.objetivos(L.dom, +c).min[1] > 60, c); assert.match(familyReport(P.load()), /Mínimos/); }
});
