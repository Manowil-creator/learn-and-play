// v3.25.0: Naturaleza y Sociales por separado sin perder progreso, 48 lecturas, construir frases, escribir palabras y el taller
import test from 'node:test';
import assert from 'node:assert/strict';
const mem = new Map();
globalThis.localStorage = { getItem: k => mem.has(k) ? mem.get(k) : null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };
const P = await import('../js/progress.js'), S = await import('../js/subjects.js'), D = await import('../js/dominio.js'), G = await import('../js/logros.js'), R = await import('../js/retos.js');
const { TEM, separaMedio } = await import('../js/migra.js'), O = await import('../js/temario/ordenar.js'), W = await import('../js/taller.js'), { TALLER } = await import('../js/temario/taller.js');
const { familyReport } = await import('../js/camino.js'), copia = x => JSON.parse(JSON.stringify(x)), NUEVAS = ['natura', 'sociales'];

// Los temas aprendidos de la 3.24, con sus claves de entonces
const VIEJAS = '1:sentidos 1:vivos 1:estaciones 2:diaria 3:animales 3:comida 3:plantas 4:agua 4:reciclaje 5:cuerpo 5:tierra 5:salud 6:municipio 7:comunidades 7:ecosistemas 7:relieve 8:fuerzas 8:antigua 8:edades 9:solar 9:aparatos 9:media 9:celulas 10:gobierno 10:mapa 10:edades 11:moderna 11:cuerpo6 11:edades 12:electricidad 12:energia 12:planeta'.split(' ');
const sabido = i => ({ n: 1 + i % 4, dia: P.localDay(i + 1), v: 5 + i, r: [] });
const de324 = () => ({ lvl: { medio: 8 }, niv: { 4: { medio: 8, lengua: 8 }, 3: { medio: 6 } }, alto: { 4: { medio: 9 } }, guias: { medio: ['diaria', 'relieve', 'planeta', 'fuerzas'] }, vis: { medio: [4, 5] }, hist: {}, rdia: '',
  dom: { medio: Object.fromEntries(VIEJAS.map((k, i) => [k, sabido(i)])), lengua: { '2:lectura': sabido(1), '6:lectura': sabido(2), '9:lectura': sabido(3) }, maths: {}, ingles: {} },
  rep: { medio: [{ prompt: '¿Qué río pasa por Sevilla?', correct: 'El Guadalquivir', options: ['El Guadalquivir', 'El Ebro'], why: 'x', tema: 'ríos y montañas', guia: 'relieve', nivel: 7, n: 2, dia: '2026-12-30' }, { prompt: '¿Qué une un hueso con otro?', correct: 'Las articulaciones', options: ['Las articulaciones', 'Las venas'], why: 'x' }, { prompt: '¿Qué tipo de animal es: atún?', correct: 'Pez', options: ['Pez', 'Ave'], why: 'x', tema: 'los animales', guia: 'animales', nivel: 3 }, { prompt: '¿Cuándo pueden cruzar los peatones?', correct: 'Con el muñeco verde', options: ['Con el muñeco verde', 'Si van corriendo'], why: 'x', tema: 'vida diaria', guia: 'diaria', nivel: 2 }] },
  miss: { medio: ['§vida diaria§¿Qué es mejor beber cuando tienes sed?|Agua', '§comunidades autónomas§¿En qué ciudad está el gobierno de Aragón?|Zaragoza', '¿Qué hace el corazón?|Bombea la sangre'] } });

test('al separar: mismos niveles en las dos, y cada tema aprendido sigue aprendido, con su fecha y sus veces', () => {
  mem.clear(); P.guardarCurso('4');
  const viejo = de324(), antes = copia(viejo), L = S.learnState({ learn: viejo });
  assert.deepEqual(viejo, antes, 'no cambia lo guardado'); assert.equal(L.tem, TEM);
  for (const m of NUEVAS) { assert.equal(L.niv[4][m], 8); assert.equal(L.niv[3][m], 6); assert.equal(L.alto[4][m], 9); assert.deepEqual(L.vis[m], [4, 5]); }
  // Cada uno de los 32 temas de antes está aprendido al menos en una materia, con el mismo estado
  const ahora = NUEVAS.flatMap(m => Object.entries(L.dom[m]).map(([k, e]) => ({ k, e: JSON.stringify(e) })));
  VIEJAS.forEach((k, i) => assert.ok(ahora.some(x => x.e === JSON.stringify(sabido(i))), k));
  assert.ok(L.dom.natura['11:electricidad'] && L.dom.natura['11:planeta'] && L.dom.sociales['12:cambio'] && L.dom.sociales['1:vial'] && L.dom.sociales['1:familia'] && L.dom.natura['1:higiene'] && L.dom.sociales['5:tiempo'] && L.dom.sociales['10:edades']);
  assert.ok(!L.dom.sociales['7:region'] && !L.dom.natura['7:calor'], 'lo nuevo no se da por sabido');
  assert.ok(L.dom.lengua['3:lectura'] && L.dom.lengua['8:lectura']); assert.ok(!L.dom.lengua['11:lectura'], 'aún no había llegado al nivel 11');
  assert.deepEqual(L.guias.natura.sort(), ['fuerzas', 'higiene', 'planeta']); assert.deepEqual(L.guias.sociales.sort(), ['cambio', 'familia', 'relieve', 'vial']);
});

test('al separar: los repasos y los fallos van a su materia y conservan veces y fecha', () => {
  const L = S.learnState({ learn: de324() });
  assert.deepEqual(L.rep.sociales.map(q => [q.guia, q.n, q.dia]), [['relieve', 2, '2026-12-30'], ['vial', undefined, undefined]]);
  assert.deepEqual(L.rep.natura.map(q => q.guia), ['aparatos', 'animales']);
  assert.deepEqual(L.miss.natura, ['§hábitos sanos§¿Qué es mejor beber cuando tienes sed?|Agua', '¿Qué hace el corazón?|Bombea la sangre']);
  assert.deepEqual(L.miss.sociales, ['§comunidades autónomas§¿En qué ciudad está el gobierno de Aragón?|Zaragoza']);
  for (const m of NUEVAS) for (const q of L.rep[m]) assert.ok(D.temasDeNivel(m, q.nivel).some(x => x.id === q.guia), q.prompt);
  // Guardar y volver a abrir da lo mismo: se hace una sola vez
  const otra = S.learnState({ learn: copia(L) }); assert.deepEqual(copia(otra), copia(L)); assert.equal(separaMedio(L), L);
});

test('al separar: medallas, lecciones y retos anteriores siguen contando', () => {
  mem.clear(); P.guardarCurso('4');
  const p = P.sanitize({ stars: 90, played: { ingles: 6, maths: 7, lengua: 5, medio: 5 }, medallas: { materias: 2, lecciones: 1 }, juegos: { medio: { ok: 8, n: 10 }, maths: { ok: 14, n: 20 } }, learn: de324() }), m = id => G.medallas(p).find(x => x.id === id);
  assert.equal(m('materias').valor, 5); assert.equal(m('materias').rango, 2); assert.equal(m('lecciones').valor, 23); assert.equal(m('retos').valor, 22); assert.equal(m('variedad').valor, 0); assert.equal(p.stars, 90);
  assert.equal(R.juegos(p).medio.ok, 8); assert.match(familyReport(p), /cuando iban juntas: <b>8<\/b>/); assert.doesNotMatch(familyReport(p), /undefined|NaN/);
});

test('al separar: datos raros de una copia no rompen', () => {
  for (const learn of [{ niv: { 4: { medio: 'x' } }, dom: { medio: [1], lengua: 'z' }, rep: { medio: [null, 3, { prompt: '<img>', options: 4 }] }, miss: { medio: [4, '§§', '§a'] }, guias: { medio: ['constructor', '__proto__', 5] }, vis: { medio: 'x' } }, { dom: { medio: { constructor: { n: 1 }, '9:toString': { n: 1 }, x: 3 } } }, { niv: 3, alto: [], rep: [], miss: 'x', dom: null, tem: 'a' }]) {
    const L = S.learnState({ learn }); for (const m of NUEVAS) assert.deepEqual(L.dom[m], {}); assert.doesNotMatch(JSON.stringify(L), /[<>]/);
  }
});

test('lecturas: 88 en Lengua, cuatro por nivel, siete en los de 3.º y 4.º, ocho en los de 2.º y catorce en los de 1.º, y 48 en inglés; caben al guardarlas y la frase citada está en el texto', () => {
  let total = 0;
  for (const n of S.TEMARIO.lengua) { const t = n.temas.filter(x => x[2] === 'lectura'); assert.equal(t.length, 1, n.nombre); const textos = new Set(t[0][1].fichas.map(x => x.at(-1))); assert.equal(textos.size, [14, 14, 8, 8, 7, 7, 7, 7][S.TEMARIO.lengua.indexOf(n)] || 4, n.nombre); total += textos.size; assert.ok([...textos].every(x => x.length <= 500)); }
  assert.equal(total, 88);
  const en = new Set(); for (const n of S.TEMARIO.ingles) for (const t of n.temas.filter(x => /^lectura/.test(x[2]))) for (let i = 0; i < 300; i++) { const q = t[1](); assert.ok(S.paraRepasar(q), q.prompt); en.add(q.lee); }
  assert.equal(en.size, 48);
});

test('plano: la figura, las casillas y los pasos cuadran', () => {
  const plano = S.TEMARIO.sociales[4].temas.find(t => t[2] === 'planos')[1], c = n => 'ABCD'[n % 4] + (Math.floor(n / 4) + 1), LUGAR = ['colegio', 'parque', 'museo', 'farmacia']; let pasos = 0;
  for (let i = 0; i < 3000; i++) {
    const q = plano(); if (!q.fig) continue; const d = q.fig.slice(1);
    const a = q.prompt.match(/^¿En qué casilla está (?:el|la) (\S+)\?/); if (a) assert.equal(q.correct, c(d[LUGAR.indexOf(a[1])]));
    const b = q.prompt.match(/^¿Qué hay en la casilla (..)\?/); if (b) assert.equal(q.correct.split(' ')[1], LUGAR[d.findIndex(x => c(x) === b[1])]);
    const m = q.prompt.match(/^Sales de(?:l| la) (\S+) y avanzas (\d) casillas? hacia el (\S+)\./); if (m) { pasos++; assert.equal(q.correct, c(d[LUGAR.indexOf(m[1])] + m[2] * { norte: -4, sur: 4, este: 1, oeste: -1 }[m[3]])); }
    if (/más al norte/.test(q.prompt)) { const f = d.map(x => Math.floor(x / 4)), k = LUGAR.indexOf(q.correct.split(' ')[1]); assert.ok(f.every((x, j) => j === k || x > f[k])); }
  }
  assert.ok(pasos > 100);
});

test('construir frases: vale cualquier orden posible, y no los imposibles; se guarda para repasar', () => {
  assert.ok(O.ordenOk('la niña/salta', 'salta la niña')); assert.ok(!O.ordenOk('la niña/salta', 'niña la salta')); assert.ok(O.ordenOk('=I like pizza.', 'I like pizza')); assert.ok(!O.ordenOk('=I like pizza.', 'pizza I like'));
  assert.deepEqual(O.palabrasDeFrase('¿Dónde está mi mochila?'), ['dónde', 'está', 'mi', 'mochila']); assert.deepEqual(O.palabrasDeFrase('Leo tiene un perro.')[0], 'Leo'); assert.deepEqual(O.palabrasDeFrase('I am six.')[0], 'I');
  let ingles = 0;
  for (const m of ['lengua', 'ingles']) for (const n of S.TEMARIO[m]) for (const t of n.temas) for (let i = 0; i < 80; i++) {
    const q = t[1](); if (!q.ordena) continue; if (m === 'ingles') ingles++;
    assert.ok(O.ordenOk(q.ordena, O.palabrasDeFrase(q.correct).join(' ')), q.correct); assert.ok(q.options.filter(o => O.ordenOk(q.ordena, o)).length === 1, q.options.join(' / '));
    assert.equal(S.paraRepasar(q).ordena, q.ordena, q.correct);
  }
  assert.ok(ingles > 50); assert.equal(S.paraRepasar({ prompt: 'a', correct: 'b c', options: ['b c', 'd'], ordena: '=otra cosa' }).ordena, undefined);
});

test('escribir la palabra: se comparan las tildes, pero no las mayúsculas ni los espacios', () => {
  assert.ok(S.igualPalabra(' Lápices ', 'lápices')); assert.ok(!S.igualPalabra('lapices', 'lápices')); assert.equal(S.sinTildes('lapices'), S.sinTildes('Lápices')); assert.notEqual(S.sinTildes('nino'), S.sinTildes('niño'));
  assert.ok(S.TEMARIO.lengua[2].temas.some(t => Array.from({ length: 40 }, t[1]).some(q => q.teclea)));
});

test('taller: cuatro tareas de escribir y tres de hablar por curso, y cada modelo cumple lo que se pide', () => {
  for (const m of Object.keys(TALLER)) for (let c = 1; c <= 6; c++) {
    const l = W.tareas(m, String(c)); assert.equal(l.filter(t => t.id[2] === 'e').length, m === 'lengua' || m === 'ingles' ? 4 : 0, `${m} ${c}`); assert.equal(l.filter(t => t.id[2] === 'h').length, 3, `${m} ${c}`);
    for (const t of l) { assert.ok(!/undefined/.test(JSON.stringify(t)) && t.titulo, t.id); if (t.tipo === 'texto') assert.deepEqual(W.revisa(t, t.modelo).filter(x => !x.ok).map(x => x.t), [], t.id); if (t.tipo === 'cuenta') assert.ok(t.puntos.length >= 3 && t.modelo, t.id); }
  }
});

test('taller: revisa sin inventar, corrige el dictado palabra a palabra y guarda sin colar nada raro', () => {
  const t = W.tareas('lengua', '2').find(x => x.titulo === 'Una nota para casa');
  assert.deepEqual(W.revisa(t, '').map(x => x.ok), [false, false, false, false, false]); assert.ok(W.revisa(t, 'estoy aquí').some(x => /voy/.test(x.t) && x.ok));
  assert.ok(W.corrige('La luna sale.', 'La luna sale.').bien); assert.deepEqual(W.corrige('La luna sale.', 'La sale.').palabras.map(x => x.ok), [true, false, true]); assert.ok(!W.corrige('La luna sale.', 'la luna sale').bien); assert.ok(!W.corrige('La luna sale.', 'La luna no sale.').bien);
  assert.ok(W.parecido('Hello! How are you?', 'hello how are you') === 1);
  mem.clear(); P.guardarCurso('2'); assert.equal(W.apuntaTaller('l2e1', 'Hola.'), 2); assert.equal(W.apuntaTaller('l2e1', 'Hola, mamá.'), 0);
  const p = P.load(); assert.equal(p.stars, 2); assert.equal(p.taller.textos.l2e1, 'Hola, mamá.'); assert.equal(p.played.taller, 1); assert.ok(!P.planHoy(p).leccion, 'no cuenta como la lección del plan'); assert.ok(P.diasDe(p).includes(P.localDay()));
  assert.deepEqual(W.estadoTaller({ taller: { textos: { l2e1: 4, x: 'a', l3e0: 'a'.repeat(900) }, hechos: { l2e1: '<b>', l3h1: '2026-12-01' } } }), { textos: { l3e0: 'a'.repeat(600) }, hechos: { l3h1: '2026-12-01' } });
  assert.equal(G.medallas(p).find(x => x.id === 'variedad').valor, 0, 'el taller no es un juego');
});
