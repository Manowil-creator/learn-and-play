// Lista de todo lo que hay que grabar. node tools/voces/textos.mjs textos.json
// Saca los textos de los mismos módulos que usa la app y los parte con js/habla.js. Las frases con números que cambian (más de TOPE variantes)
// no se graban enteras: se graban sus trozos y los números sueltos. extra.json trae las frases que solo se ven jugando (lo llena captura.mjs).
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
const raiz = new URL('../../', import.meta.url), m = f => import(new URL('js/' + f, raiz)), leer = f => readFileSync(new URL(f, raiz), 'utf8');
const { partir, trozosNumero, dosIdiomas } = await m('habla.js'), { paraVoz } = await m('speech.js');
const { TEMARIO } = await m('temario/index.js'), S = await m('subjects.js'), G = await m('guias/index.js'), R = await m('retos.js');
const TOPE = 3, MUESTRAS = +process.env.MUESTRAS || 1500;

const frases = new Map(); // voz|nombre|trozos («1 kilo son» y «Un kilo son» suenan igual, pero se parten distinto) -> { voz, grupo, f, mezcla }
function pon(grupo, texto, voz = 'vera', { mezcla = false, trozos = false } = {}) {
  if (!texto || !/[\p{L}\d]/u.test(texto)) return;
  if (voz === 'emma') { const l = dosIdiomas(texto); if (l.length > 1) return l.forEach(([t, i]) => pon(grupo, t, i === 'es-ES' ? 'vera' : 'emma')); }
  for (const f of partir(texto, voz === 'emma')) { const k = [voz, f.entera, ...f.piezas.map(p => p.n)].join('|'); if (!frases.has(k)) frases.set(k, { voz, grupo, f, mezcla, trozos }); }
}
const partes = (grupo, l, voz, o) => l.filter(Boolean).forEach(x => Array.isArray(x) ? pon(grupo, x[0], x[1] === 'es-ES' ? voz : 'emma') : pon(grupo, x, voz, o));

// Lo fijo y lo de los menús
for (const x of ['Esta pantalla es para un adulto. Pídele ayuda.', '¡Eso es!', 'Casi.', 'Una pista.', 'Ejemplo.', 'Ordena las palabras.', 'Palabra nueva.', 'Palabras nuevas.', 'Escucha y elige la palabra.', 'Toca el dibujo de:', '¿Es verdad?', 'Escucha y repite en voz alta.', 'Ordena la frase.', 'Casi. La frase es:', '¡Muy bien! Ahora, otro juego.', '¡Subes de nivel!', '¡Subes de nivel en Inglés!', '¡Tema aprendido!', '¡Temas aprendidos!', 'Te quito una. Escúchala otra vez.', 'Te quito una que no es. Léela otra vez con calma.', 'Mira la parte marcada del texto.']) pon('comun', x);
// Lo que se dejó a medias (js/pausa.js y siguientePaso en js/app.js)
for (const x of ['En pausa.', 'Descansa lo que quieras. Tu sitio está guardado.', 'A medias. Toca para seguir', 'Toca para seguir', ...['la misión de inglés', 'la parte de Mates', 'la Lectura', 'el repaso', ...['Inglés', 'Mates', 'Lengua', 'Naturaleza', 'Sociales'].map(m => `la lección de ${m}`)].flatMap(n => [...['Dejaste', 'Ayer dejaste', 'El otro día dejaste'].map(d => `${d} a medias ${n}. ¿Seguimos?`), `Dejaste a medias ${n}`]), ...['Ayer', 'El otro día'].flatMap(d => ['Mates', 'la Lectura'].map(n => `${d} te faltó ${n}. ¡Vamos a acabar!`))]) pon('comun', x);
// La Lectura diaria: lo que hay que hacer y las preguntas. El texto no se graba: leerlo es el ejercicio
for (const x of ['Lee la palabra. Se irá enseguida.', 'Lee la frase. Se irá enseguida.', 'Toca cuando quieras empezar.', 'Lee el texto con calma. Después te pregunto.', '¡Lectura, hecha! Ahora, al faro. ¡Misión de inglés!', '¡Inglés, hecho! Ahora, a la biblioteca. ¡Hoy toca Lectura!', 'Lectura', 'Leer de un vistazo, un texto y ortografía']) pon('comun', x);
(await m('temario/lecturas-largas.js')).LARGAS.forEach((l, i) => l.forEach(t => t.preguntas.forEach(q => { pon(`lengua-${i + 1}`, paraVoz(q.prompt)); if (i < 2) pon(`lengua-${i + 1}`, paraVoz(G.pistaDe('lengua', { ...q, lee: t.parrafos.join(' '), guia: 'lectura' }).texto)); })));
// Memoria y lógica: lo que hay que hacer, las pistas y todas las frases de quién hace más
const MT = await m('mente.js'); for (const x of ['Mira dónde está cada cosa.', 'Mira bien estas cosas.', 'Mira qué casillas se encienden.', '¿Cuál falta?', 'Toca las que se han encendido.', ...MT.COSAS.map(c => MT.dondeEstaba(c.n))]) pon('comun', x);
for (let n = 1; n <= 10; n++) for (let k = 0; k < 400; k++) for (const x of MT.logicas(n, 3)) for (const t of [...(x.frases || []), x.prompt, x.pista]) pon('comun', t);
// Las lecciones, tema a tema
for (const [mat, niveles] of Object.entries(TEMARIO)) niveles.forEach((n, i) => n.temas.forEach(t => {
  const curso = Math.ceil((i + 1) / 2), g = `${mat}-${curso}`, voz = 'vera', o = { mezcla: mat === 'ingles' }, guia = G.guia(mat, t[2]);
  const una = q => {
    if (!q) return;
    if (q.idioma) { const [t, l] = S.enunciadoVoz(q); pon(g, q.decir, 'emma'); pon(g, q.lee, 'emma'); if (l === 'es-ES') pon(g, t, voz, o); else pon(g, t, 'emma'); (q.pasos || []).forEach(x => pon(g, paraVoz(x), voz, o)); }
    else if (q.guiada) [S.enunciadoVoz(q)[0], ...q.pasos.map(paraVoz)].forEach(x => pon(g, x, voz, o)); // la app los dice uno a uno
    else pon(g, S.paraDecir(q), voz, o);
    if (q.ordena && /^¿Cómo se dice/.test(q.prompt)) pon(g, paraVoz(q.prompt), voz, o);
    if (!q.idioma && curso <= 1 && mat !== 'maths') pon(g, paraVoz(q.why || ''), voz, o); // la explicación, donde la app la lee (conPorque en js/subjects.js)
    if (curso <= 2) pon(g, paraVoz(G.pistaDe(mat, q).texto), voz, o);
  };
  if (guia) { partes(g, G.ejemploVoz(guia), voz, o); guia.ej.pasos.forEach(x => pon(g, paraVoz(x), voz, o)); // los pasos se dicen uno a uno (js/explica.js)
    una(G.medioDe(mat, t[2], t[0])); }
  for (let k = 0; k < MUESTRAS; k++) una(S.preguntaDeGuia(mat, i + 1, t[2], []));
  if (guia) for (let k = 0; k < 200; k++) { if (guia.facil) una({ ...guia.facil(), guia: t[2], tema: t[0] }); for (let j = 0; j < (mat === 'ingles' ? 5 : 1); j++) una(G.retoDe(mat, t[2], t[0])); }
}));
// Clasificar y unir (js/formas-juego.js): lo que se pide y el enunciado que comparten las del grupo, que en inglés no se lee
const { formaDe } = await m('formas.js');
for (const x of Object.values((await m('formas-juego.js')).TITULO)) pon('comun', x);
for (const [mat, niveles] of Object.entries(TEMARIO)) if (mat !== 'ingles') niveles.forEach((n, i) => n.temas.forEach(t => {
  const curso = Math.ceil((i + 1) / 2), una = () => S.preguntaDeGuia(mat, i + 1, t[2], []), otras = Array.from({ length: 60 }, una);
  for (let k = 0; k < 60; k++) { const { grupo } = formaDe(una(), curso, () => otras.slice().sort(() => Math.random() - .5).slice(0, 30)); if (grupo?.titulo) pon(`${mat}-${curso}`, paraVoz(grupo.titulo)); }
}));
// Cuentas en columna: el porqué de cada fallo, que se lee como pista en 2.º (js/columna.js)
const K = await m('columna.js');
TEMARIO.maths.slice(0, 4).forEach((n, i) => n.temas.forEach(t => { for (let k = 0; k < MUESTRAS; k++) { const c = K.cuentaDe(S.preguntaDeGuia('maths', i + 1, t[2], [])); if (!c) continue; const e = K.estadoNuevo(c), al = Math.floor(Math.random() * c.celdas.length); c.celdas.forEach((x, j) => { e.v[j] = j === al ? [null, (x.x + 1) % 10, (x.x + 9) % 10, Math.floor(Math.random() * 10)][k % 4] : x.x; }); if (c.op === '−' && k % 3 === 0) c.celdas.forEach((x, j) => { const A = Math.floor(c.a / 10 ** j) % 10, B = Math.floor(c.b / 10 ** j) % 10; e.v[j] = Math.abs(A - B); }); const d = K.diagnostico(c, e); if (d && !d.falta) pon('maths-2', paraVoz(d.t)); } }));
for (const c of ['decenas', 'centenas', 'millares']) pon('maths-2', `Te falta escribir la que te llevabas. Va delante, en ${c === 'millares' ? 'los' : 'las'} ${c}.`);
// Ejercicios guiados: qué hay que hacer y qué se dice al fallar, que se lee en 1.º y 2.º (js/guiado.js)
const GU = await m('guiado.js');
for (const x of [...Object.values(GU.ROTULO), K.LLEVA_MAL]) pon('comun', x);
TEMARIO.maths.slice(0, 4).forEach((n, i) => n.temas.forEach(t => { for (let k = 0; k < Math.min(MUESTRAS, 300); k++) {
  const q = S.preguntaDeGuia('maths', i + 1, t[2], []), c = GU.cuentaGuiada(q), T = !c && GU.pasosDe(q);
  if (T) for (const e of T.slice(0, -1)) { const r = typeof e === 'string' && GU.cuentaAntes(e); if (r) pon('maths-2', paraVoz(GU.OTRA_VEZ(r))); }
  if (c) { const e = K.estadoNuevo(c.C); for (let j = 0; j < 60; j++) { if (K.toca(c.C, e) >= 0) pon('maths-2', paraVoz(K.falloGuiado(c.C, e, (K.toca(c.C, e) + 1 + k % 9) % 10))); if (K.avanza(c.C, e)) break; } }
} }));
// La mesa de cuentas: qué se puede hacer ahora
for (const x of Object.values((await m('mesa.js')).TEXTOS)) pon('comun', x);
// «Aún no lo he dado»
for (const x of (await m('aplaza-panel.js')).FRASES) pon('comun', x);
// La prueba de nivel
for (const x of ['Prueba de nivel', 'Unas diez preguntas para buscar tu sitio', '¿Buscamos tu sitio?', 'Son unas diez preguntas.', 'Si no sabes una, toca «Aún no lo sé».', 'Ya sabes mucho. Te salto lo que ya dominas.', 'Empezamos por lo de antes, paso a paso.', 'Estás justo donde toca.', '¡Ya tengo tu sitio!']) pon('comun', paraVoz(x));
// El mapa de destrezas y los diplomas
for (const x of (await m('panel.js')).PESTANAS) pon('comun', `${x[2]}.`);
const { DESTREZAS } = await m('destrezas.js');
for (const l of Object.values(DESTREZAS)) for (const d of l) pon('comun', `${d.n}.`), pon('comun', d.n);
for (const x of ['¡Has ganado un diploma!', 'Diploma', 'Mis diplomas']) pon('comun', x);
for (const n of ['Inglés', 'Mates', 'Lengua', 'Naturaleza', 'Sociales']) { pon('comun', paraVoz(`Ir a ${n}`)); for (let c = 1; c <= 6; c++) { pon('comun', paraVoz(`${n} · ${c}.º`)); pon('comun', paraVoz(`Tus destrezas de ${c}.º. Sube cada barra aprendiendo sus temas.`)); } }

// Los cuentos que explican cada tema (js/cuentos)
const Q = await m('cuentos/index.js');
for (const [mat, l] of Object.entries(Q.CUENTOS)) for (const c of l) partes('explica', Q.textosCuento(c), 'vera', { mezcla: mat === 'ingles' });
// Palabras en inglés: ella, su ejemplo y su significado
const { cursoPalabra } = await m('temario/ingles.js');
for (const a of readdirSync(new URL('data/', raiz))) {
  const T = JSON.parse(leer('data/' + a));
  pon('palabras', `¡Tema terminado! Hoy has practicado palabras de ${T.title_es}.`); pon('palabras', `Vas a practicar ${T.words.length} palabras.`); pon('palabras', T.title_es);
  for (const w of T.words) {
    const g = 'palabras'; pon(g, w.en, 'emma'); pon(g, w.example, 'emma'); pon(g, w.es);
    pon(g, `¿Cómo se dice ${w.es} en inglés?`); pon(g, `significa ${w.es}`); pon(g, `es ${w.es}.`);
    if (cursoPalabra(w.en) <= 2) pon(g, `En español empieza por «${w.es[0]}».`); if (cursoPalabra(w.en) <= 2) pon(g, `Empieza por «${w.en[0]}» y tiene ${w.en.replace(/ /g, '').length} letras.`);
  }
}
for (const j of [['Escucha', 'Escucha y elige la palabra.'], ['Memoria', 'Une cada dibujo con su palabra.'], ['Globos', 'Explota el globo correcto.'], ['Frases', 'Pon las palabras en orden.'], ['Atrapa', 'Toca solo la palabra correcta.']]) pon('palabras', `${j[0]}. ${j[1]}`);
// Lo que el niño dice en voz alta: cada palabra suelta, para repetir la que no se ha entendido (js/pronuncia.js)
const suelta = t => t.replace(/["“”]/g, '').split(/\s+/).map(w => w.replace(/^[^a-z0-9]+|[^a-z0-9']+$/gi, '')).filter(Boolean).forEach(w => pon('palabras', w, 'emma'));
for (const a of readdirSync(new URL('data/', raiz))) JSON.parse(leer('data/' + a)).words.forEach(w => suelta(w.example));
(await m('temario/viajes.js')).CAPITULOS.forEach(c => c.dialogo.filter(l => l.quien === 'S').forEach(l => suelta(l.en)));
for (const x of (await m('pronuncia.js')).PRUEBAS) { pon('palabras', x, 'emma'); suelta(x); }
for (const { 0: q } of Object.entries((await m('temario/viajes.js')).GENTE).map(([k, v]) => [v[0], k])) pon('comun', `Escucha a ${q} y contesta.`);
for (const x of 'red blue green yellow animals food clothes colours'.split(' ')) pon('palabras', x, 'emma');
for (let k = 0; k < 300; k++) for (const c of [1, 2, 3, 4, 5, 6]) { const r = R.reglaPalabras(c); if (r.materia === 'ingles') { pon('palabras', r.si(), 'emma'); pon('palabras', r.no(), 'emma'); } }
// Cuentos, sonidos y taller
const { STORIES, PHONICS } = await m('stories.js');
for (const s of STORIES) { [...s.pages, s.question].forEach(x => pon('cuentos', x, 'emma')); s.pages.join(' ').split(' ').forEach(w => pon('cuentos', w.replace(/[^a-zA-Z']/g, ''), 'emma')); }
// El viaje del inglés: títulos, diálogos, preguntas y lo que se sabe al final
const { CAPITULOS } = await m('temario/viajes.js');
for (const c of CAPITULOS) { const g = 'viaje'; for (const x of [c.en, ...c.dialogo.map(l => l.en.replace(/"/g, ''))]) pon(g, x, 'emma'); c.preguntas.forEach(q => pon(g, q.prompt, c.curso <= 2 ? 'vera' : 'emma')); pon(g, `Ya sé ${c.puedo}, en inglés.`); }
for (const x of ['¡Has entendido un cuento en inglés!', '¡Sello nuevo!', '¡Muy bien hablado!']) pon('viaje', x);
for (const p of PHONICS) pon('palabras', p.example, 'emma');
const { TALLER } = await m('temario/taller.js');
for (const [mat, cursos] of Object.entries(TALLER)) cursos.forEach(c => [...c.escribir, ...c.hablar].forEach(t => {
  const v = mat === 'ingles' ? 'emma' : 'vera'; if (t.frase) pon('taller', t.frase, v); if (t.modelo && t.tipo !== 'texto') pon('taller', t.modelo, v);
  if (t.tipo === 'dictado') t.frase.split(' ').forEach(w => pon('taller', w, v));
}));
// Ajedrez en inglés
const { LECCIONES, PIEZAS } = await m('ajedrez.js');
LECCIONES.forEach(l => pon('cuentos', l.en, 'emma')); ['Check!', 'Checkmate!'].forEach(x => pon('cuentos', x, 'emma'));
// Los juegos de pensar: los textos de sus módulos y los literales de su pantalla
const parece = x => /[a-záéíóúñ]{2,}[ ,.!?]/i.test(x + ' ') && / |[.!?]$/.test(x) && !/=>|[{}]|\/>|^\.|^#|px|var\(|stroke|[a-z]-[a-z]+ |rgb|^[a-z]+(-[a-z]+)+$|^[MLHVQ]\d|^h1,|^Lilita|\.\p{L}/u.test(x) && /^[\p{L}¿¡«\d]/u.test(x);
const hojas = (v, f, h = 0) => { if (typeof v === 'string') f(v); else if (v && typeof v === 'object' && h < 9) for (const x of Object.values(v)) hojas(x, f, h + 1); };
const literales = t => [...t.matchAll(/'((?:[^'\\\n]|\\.)*)'|`([^`$\\]*)`/g)].map(x => (x[1] ?? x[2]).replace(/\\'/g, "'"));
for (const [juego, voz] of [['robot', 'hugo'], ['tienda', 'hugo'], ['inventos', 'hugo'], ['enigmas', 'hugo'], ['internet', 'vera'], ['musica', 'vera']]) {
  const l = new Set();
  for (const a of juego === 'robot' ? ['robot', 'robot-niveles'] : [juego]) hojas({ ...await m(a + '.js') }, x => l.add(x));
  literales(leer(`js/${juego}-juego.js`)).forEach(x => l.add(x));
  for (const x of l) if (parece(x)) pon(juego, paraVoz(x), voz);
}
// Los enigmas: las pistas de todos los niveles y del enigma del día de dos años, y lo que dicen las pistas en cada sala
const E = await m('enigmas.js'), cuenta = (...l) => l.forEach(x => pon('enigmas', paraVoz(x), 'hugo'));
const deEnigma = v => {
  const P = E.hazNivel(v), L = n => `${n} ${n === 1 ? 'litro' : 'litros'}`; (P.pistas || []).forEach(p => cuenta(p.t));
  if (P.t) cuenta(P.t, ...(P.mal || []).map(x => `${x[2]} Volvemos atrás: prueba otra cosa.`));
  if (P.c) { cuenta(`${P.grifo ? 'Llena, vacía o pasa agua de una jarra a otra' : 'Pasa agua de una jarra a otra'} hasta que en una queden justo ${L(P.meta)}. Para pasarla, toca una jarra y luego la otra.`, `¡Justo ${L(P.meta)}!`); for (const a of P.c) { cuenta(`Llena la jarra de ${L(a)}.`, `Vacía la jarra de ${L(a)}.`); for (const b of P.c) if (a !== b) cuenta(`Pasa el agua de la jarra de ${L(a)} a la de ${L(b)}.`); } }
};
cuenta((await m('pistas.js')).SIN_PISTAS);
E.NIVELES.forEach(deEnigma);
for (let d = 0; d < 730; d++) for (const c of [1, 3, 5]) deEnigma(E.delDia(new Date(Date.UTC(2025, 11, 25 + d)).toISOString().slice(0, 10), c));
E.SALAS.forEach(x => cuenta(`Has encendido la ventana ${('de ' + x.n.toLowerCase()).replace('de el ', 'del ')}.`));
cuenta('Hay más lobos que ovejas en una orilla, y las ovejas se asustan. Volvemos atrás: prueba otra cosa.');
for (const n of [3, 4]) cuenta(`En cada fila${n > 3 ? ', en cada columna y en cada recuadro' : ' y en cada columna'} tiene que haber una cosa de cada. Toca una casilla vacía y elige.`);
for (const f of ['su fila y su columna', 'su fila, su columna y su recuadro']) cuenta(`Mira ${f}.`); for (const [n] of E.COSAS) cuenta(`En la casilla marcada va: ${n}.`);
for (let k = 1; k <= 6; k++) cuenta(`Falla la pista ${k}. Cámbialos de silla.`, `No ha sido este: no cumple la pista ${k}. Toca los tachados para quitarles la cruz.`, `Tacho a uno: no cumple la pista ${k}.`);
for (let k = 2; k <= 6; k++) cuenta(`Fallan ${k} pistas. Cámbialos de silla.`, `No ha sido este: con este serían mentira ${k} pistas, y solo lo es una. Toca los tachados para quitarles la cruz.`, `Tacho a uno: con este serían mentira ${k} pistas, y solo lo es una.`);
cuenta('No ha sido este: con este todas serían verdad, y una es mentira.', 'Tacho a uno: con este todas serían verdad, y una es mentira.', 'Toca la ventana marcada. Desde aquí se puede en 1 toque.');
for (let k = 2; k <= 12; k++) cuenta(`Desde aquí se puede en ${k} toques.`);
for (const { n } of E.INVITADOS) for (let k = 1; k <= 6; k++) cuenta(`Siento ${('a ' + n).replace(/^a el /, 'al ')} en la silla ${k}.`);
const BARCA = { dog: 'al perro', cat: 'al gato', fox: 'al zorro', duck: 'al pato', ball: 'al balón', rabbit: 'al conejo', carrot: 'a la zanahoria', mouse: 'a un ratón', cheese: 'al queso', elephant: 'a un elefante', ovejita: 'a una oveja', wolf: 'a un lobo' };
for (const { x } of E.SALAS.find(s => s.id === 'rio').niveles) x.l.forEach((a, i) => { cuenta(`Sube a la barca ${BARCA[a.i]}, y a remar.`); if (x.cap > 1) x.l.slice(i + 1).forEach(b => cuenta(`Sube a la barca ${BARCA[a.i]} y ${BARCA[b.i]}, y a remar.`)); });
// Internet: cada mensaje, ventana y conversación, tal como se leen
const N = await m('internet.js'), dilo = (...l) => l.forEach(x => pon('internet', paraVoz(x), 'vera')), llano = x => Array.isArray(x) ? x[0] : x;
for (const { zona, x } of N.NIVELES) {
  if (zona === 'buzon') [x].flat().forEach(y => y.p && dilo(`Mensaje de ${llano(y.de)}. ${y.p.map(llano).join(' ')}`));
  if (zona === 'ventanas') for (const w of [x].flat()) if (w.b) dilo(`Ventana: ${w.t}. ${w.x || ''} Botones: ${w.b.map(b => b[0] === '✕' ? 'cerrar' : b[0]).join(', ')}.`);
  if (zona === 'chat') for (const [dice, ...ops] of x.p) { dilo(`${x.de} dice: ${dice}`); for (const o of ops) dilo(`Puedes contestar: ${o[0]}`, `O bien: ${o[0]}`); }
  if (zona === 'clave') { dilo(`Crea una clave para Nico con ${x.n} fichas o más${x.signo ? ', y con algún número o signo' : ''}. El mapache intentará adivinarla.`); if (x.sabe) dilo(`El mapache sabe esto: ${x.sabe}`); if (x.preguntas) dilo(`¿A quién le puede decir Nico su clave? ${x.preguntas.map(q => q[0]).join('. ')}`); }
}
N.ZONAS.forEach(z => dilo(z.oro, z.regla));
// Música: cómo se toca cada nota, dónde va, qué dedo falta y lo que dice cada pregunta. Va con las de internet, que también lee Vera
const U = await m('musica.js'), canta = (...l) => l.forEach(x => pon('musica', paraVoz(x), 'vera')), notas = Object.entries(U.NOTAS);
for (const [k, n] of notas) { canta(`${n.n} va ${n.donde}.`, `Mira bien: está ${n.donde}.`, `Así se toca ${n.n}.`, `Pon los dedos para tocar ${n.n}.`, `¡Eso es ${n.n}!`, `¿Cuál es ${n.n}?`, `Ahora toca ${n.n}.`, `Busca ${n.n}.`, `${n.n}.`); for (const a of [false, true]) { const d = U.dedos(k, a); d.forEach((_, i) => canta(U.pistaDedos(d.slice(0, i), k, a))); for (let i = 0; i < 8; i++) canta(U.pistaDedos([...d, i], k, a)); } }
for (const x of U.CANCIONES) { const ks = U.notasDe(x); canta(`Escúchala primero. Usa ${ks.length} notas: ${ks.map(k => U.NOTAS[k].n).join(', ')}.`); }
const T = globalThis.structuredClone(U.NIVELES.filter(v => v.zona !== 'canciones').map(v => ({ zona: v.zona, x: v.x })));
for (let i = 0; i < 60; i++) for (const { zona, x } of T) for (const q of zona === 'pentagrama' ? U.preguntasPentagrama(x) : zona === 'oido' ? U.preguntasOido(x) : []) canta(q.t, q.por, q.pista || '', ...q.ops.map(o => o.t ? `${o.t}.` : ''));
for (const x of U.ZONAS) { canta(x.oro, `${x.n}, completo.`); for (const v of x.niveles) (v.x.pre || []).forEach(q => canta(q.p, q.por, ...[q.bien, ...q.mal].map(t => `${t}.`))); }
canta('¡Las canciones, completas!', '¡Canciones, completas!', '¡La flauta, completa!', '¡El pentagrama, completo!', '¡El ritmo, completo!', '¡El oído, completo!', 'Sopla más flojito: ha sonado muy aguda.');
// Inventos y Tuerca: las pistas que se forman jugando
const I = await m('inventos.js'), monta = (...l) => l.forEach(x => pon('inventos', paraVoz(x), 'hugo'));
for (const [n, , , d] of Object.values(I.COSAS)) monta(`${n}: ${d}. Va en el hueco marcado.`, `${n}, ${d}.`, `${n}: se inventó antes. Prueba más atrás.`, `${n}: se inventó después. Prueba más adelante.`);
for (const n of [...Object.values(I.PIEZAS), 'Pared']) monta(`${n}. Toca dónde va.`, `${n}: para moverla, elígela abajo y toca otro sitio.`, `He puesto una pieza en su sitio: ${n.toLowerCase()}. Sigue tú.`, `He puesto una pieza en su sitio: ${n.toLowerCase()}. ¡Suelta la bola!`);
for (const x of I.NIVELES) { if (x.meta) monta(`${x.meta}.`, x.si); if (x.orden) monta(x.orden); (x.filas || []).map(I.aparato).filter(Boolean).forEach(a => monta(a.va ? `${a.n} no funciona. Busca dónde se corta su camino.` : `${a.n} no tenía que funcionar. Corta su camino.`)); (x.cargas || []).forEach(c => monta(`${c.n}, al piso ${c.h}.`, '¡Muy bien! Ahora, otra carga.')); if (x.sal) monta(...x.sens.flatMap(s => [I.SENSORES[s][0], I.SENSORES[s][2]]), `${x.sal[1]} tenía que funcionar.`, `${x.sal[1]} no tenía que funcionar.`); }
for (const o of Object.values(I.OBJETOS)) monta(`${o[0]}. Toca dónde va.`);
monta('Elige el sensor y si hace falta el NO.', 'Elige el sensor del chip.', 'Elige los sensores, Y u O, y dónde hace falta el NO.', 'Elige los sensores, y si va una Y o una O.', 'Tienen que cumplirse las dos cosas: va una Y.', 'Basta con una de las dos cosas: va una O.', 'Aquí hace falta el NO, porque es justo al revés.', 'Aquí sobra el NO.', 'Pongo un sensor en su sitio. Sigue tú.', 'Cambio un interruptor. ¡Pruébalo!', 'Ya está arreglado. ¡Pruébalo!', 'Ya está listo. ¡Pruébalo!', 'Se ha quedado corta. Tira de más cuerda.', 'Se ha pasado de piso. Tira de menos cuerda.', 'Espera a que pare la carga.', 'Ya está lista. ¡Tira!', '¡Cortocircuito! La corriente se escapa por el cable pelado. Tápalo con cinta aislante.', 'Ya no quedan objetos. Toca uno puesto para quitarlo.', 'Al final, dale al interruptor.', 'Todavía no pasa la corriente: el camino está cortado en algún sitio.', 'Pesa demasiado y no se mueve. Pon otra polea.', 'Con 1 polea puedes con la carga. Ahora calcula la cuerda.', 'Tiene que girar como la flecha.'); for (const n of [1, 2, 3, 4]) { if (n > 1) monta(`Con ${n} poleas puedes con la carga. Ahora calcula la cuerda.`); for (const h of [1, 2, 3, 4]) if (n * h <= 12) monta(`Para subir ${h} ${h === 1 ? 'piso' : 'pisos'} con ${n} ${n === 1 ? 'polea' : 'poleas'} hay que tirar ${n * h} ${n * h === 1 ? 'metro' : 'metros'}. ¡Tira!`); }
for (const n of ['pequeña', 'mediana', 'grande']) monta(`Pongo una rueda ${n} en su eje. Sigue tú.`);
for (let k = 1; k <= 8; k++) pon('robot', `¡Mapa ${k} superado! Ahora, el mapa ${k + 1}…`, 'hugo');
for (const x of (await m('robot-niveles.js')).MUNDOS) pon('robot', `¡Mundo «${x.n}» superado!`, 'hugo');
// Las tarjetas de los menús de esos juegos las lee Vera
for (const x of [...(await m('robot-niveles.js')).MUNDOS, ...E.SALAS, ...N.ZONAS, ...I.BANCOS, ...U.ZONAS]) { for (const t of Object.values(x)) if (typeof t === 'string' && parece(t)) pon('comun', paraVoz(t)); for (const v of x.niveles) if (v.t) { pon('comun', paraVoz(v.t)); pon('comun', paraVoz(`${x.n}: ${v.t}`)); } if (x.lema) pon('comun', paraVoz(`${x.n}: ${x.lema}`)); }
// La tienda, producto a producto, y sus cuentas
const { PRODUCTOS, euros } = await m('tienda.js'), tr = { trozos: true };
for (const x of PRODUCTOS) {
  const un = x.g === 'f' ? 'una' : 'un';
  for (const t of [`Ponme ${un} ${x.n}, por favor.`, `Pues ponme ${un} ${x.n}, por favor.`, `Ha pedido ${un} ${x.n}.`, `Ha pedido 1 ${x.n}.`, `No quedan ${x.nn}.`, `Quería ${un} ${x.n}.`]) pon('tienda', t, 'hugo');
  for (const t of [`Ponme 2 ${x.nn}, por favor.`, `Pues ponme 2 ${x.nn}, por favor.`, `Ha pedido 2 ${x.nn}.`, `¿${euros(300)} por ${un} ${x.n}?`, `¿${euros(350)} por ${un} ${x.n}?`, `¿${euros(100)} por ${un} ${x.n}?`]) pon('tienda', t, 'hugo', tr);
}
for (const c of [50, 100, 150, 300, 350]) { const e = euros(c), z = c < 100 ? `${c} céntimos` : e; for (const t of [`Son ${e}.`, `Son ${e}: haz tú la cuenta.`, `Te da ${e}.`, `Faltan ${e}.`, `Falta ${e}.`, `Sobran ${e}.`, `Sobra ${e}.`, `Te deja ${e} de propina.`, `Tienes que llegar a ${e}.`, `Llevas ${e}.`, `Recuerda: esta noche tienes que pagar ${e}.`, `Cuenta desde ${e} hasta ${e}: ${e}, ${e}.`, `Cuenta desde ${z} hasta ${z}: ${z}.`, `${e} y sigue sumando.`]) pon('tienda', t, 'hugo', tr); }
// Finales de lección y plan de hoy
for (const n of [1, 5, 10]) for (const t of [`Hoy has practicado ${n} y te han salido todas.`, `Hoy has practicado ${n}.`, `Ya te salen ${n} y otro día repasamos las otras.`, `Ya te salen ${n} y otro día repasamos la otra.`, `Te quedan ${n} minutos de`, `Vas a practicar ${n} palabras.`]) pon('comun', t, 'vera', tr);
for (const t of ['¡Lección terminada!', '¡Repaso terminado!', '¡Misión terminada!', 'Ya te sale 1 y otro día repasamos las otras.', 'Ya te sale 1 y otro día repasamos la otra.', 'Otro día las repasamos.', '¡Sesión de hoy hecha!', '¡Sesión terminada!', 'Esta misión era difícil.', '¿La hacemos otra vez?', ...['la misión de inglés', 'la parte de Mates', 'la misión de inglés y la parte de Mates'].map(x => `Para acabar la sesión de hoy, haz ${x}.`)]) pon('comun', t);
// El tiempo de juego (js/gana.js, js/premio.js y siguientePaso en js/app.js)
for (const n of [2, 5, 10]) for (const t of [`Tienes ${n} minutos para jugar.`, `Te quedan ${n} minutos.`, `Te quedan ${n} minutos hoy.`, `Te quedan ${n} minutos para otro día.`, `Guardas ${n} minutos para otro día.`]) pon('comun', t, 'vera', { trozos: true });
for (const t of ['Tienes 1 minuto para jugar.', 'Te queda 1 minuto.', 'Te queda 1 minuto hoy.', 'Te queda 1 minuto para otro día.', 'Guardas 1 minuto para otro día.', '¡Sesión de hoy hecha! Y ya has jugado el tiempo de hoy. ¿Vamos a los talleres?', '¡Sesión de hoy hecha! ¿Ganamos tiempo para jugar?', 'La sesión de hoy', 'Gana tiempo']) pon('comun', t);
// Los regalos de la familia y el reto de la semana (js/regalos.js)
for (const n of [5, 10, 15, 30, 60, 90]) pon('comun', `Tienes ${n} minutos más para jugar.`, 'vera', { trozos: true });
for (const t of ['Coge las fichas azules y haz tu puente.', '¡Tienes un regalo!', 'Toca para abrirlo', '¡Un regalo de tu familia!', '¡Premio conseguido!', ...Object.values((await m('regalos.js')).POR).map(x => x[1])]) pon('comun', t);
{ const { alParar } = await m('premio.js'); for (const x of [{ sesion: true }, {}, { tope: true }]) { const { titulo, texto } = alParar(x); pon('comun', titulo); pon('comun', texto); } }
for (const x of ['Primero, la sesión de hoy.', 'No te queda tiempo.', 'Por hoy ya está.', 'Cuando la acabes, ¡a jugar!', 'Lo que ganes ahora se guarda para otro día.', 'La sesión de hoy es lo que más tiempo da.', 'Elige un taller y gana tiempo para jugar.', 'Los talleres', 'Cada nivel nuevo da de 1 a 3 minutos.', 'Batallas en equipo', 'La feria', 'El estadio', 'Primero, al faro.', 'Elige uno.', 'Elige un juego.']) pon('comun', x);
// Las tarjetas de los juegos y los talleres: [clave, juego, dibujo, nombre, qué se hace, color]
for (const [, n, que] of leer('js/app.js').matchAll(/, '[\w-]+', '([^']+)', '([^']+)', '(?:teal|orange|purple|blue|green)'\],/g)) { pon('comun', n); pon('comun', que); }
// El valle (js/valle.js): carteles, títulos y los faroles del sendero (los de Inglés llevan palabras inglesas)
for (const x of ['Repaso', 'Inglés', 'Mates', 'Lengua', 'Naturaleza', 'Sociales', 'Jugar', '¿Adónde vamos hoy?', 'Toca un farol para ver cómo se hace.', 'Calle de los talleres', 'A medias', ...[1, 2, 3, 4, 5, 6].map(c => `${c}.º de primaria`)]) pon('comun', paraVoz(x));
for (const [mat, niveles] of Object.entries(TEMARIO)) niveles.forEach(n => n.temas.forEach(t => pon('comun', paraVoz(t[0].replace(/\p{L}/u, l => l.toUpperCase())), 'vera', { mezcla: mat === 'ingles' })));
literales(leer('js/voz.js')).concat(literales(leer('js/mapa.js')), literales(leer('js/app.js')), literales(leer('js/logros.js')), literales(leer('js/panel.js')), literales(leer('js/valle.js')), literales(leer('js/entradas.js')), literales(leer('js/coches-escuela.js')), literales(leer('js/moto-escuela.js')), literales(leer('js/feria.js')), literales(leer('js/casa.js'))).filter(parece).forEach(x => pon('comun', paraVoz(x)));
// El taller de moda (js/moda.js): todas las prendas con todos los colores, en inglés, y lo que se dice en sus pantallas. Y las paletas
for (const x of (await m('moda.js')).frases()) pon('moda', x, 'emma');
for (const x of literales(leer('js/moda-juego.js')).filter(parece)) pon('comun', paraVoz(x));
for (const x of ['Taller de moda', 'Encargos', 'Lee en inglés qué quieren y prepara el desfile', 'Diseño libre', 'Inventa la ropa que quieras', '¿Qué quiere? Toca una frase si no la entiendes.', 'Toca la ropa, el color y el dibujo. ¡Como tú quieras!', 'Casi. Mira la frase marcada y cámbialo.', 'Ponle algo de ropa antes de guardarlo.', '¡Qué desfile! El público aplaude tus diseños.', '¡Guardado en tu álbum!', 'Este diseño es tuyo.', 'Mi álbum', '¿Con quién quieres jugar?', 'Elige tus colores.', 'Falta 1 encargo para abrir otra prenda', ...(await m('temas.js')).TEMAS.map(t => t.n)]) pon('comun', x);
for (const n of [2, 3, 6]) pon('comun', `Faltan ${n} encargos para abrir otra prenda`, 'vera', { trozos: true });
// Lo que solo se ve jugando
try { for (const [voz, l] of Object.entries(JSON.parse(leer('tools/voces/extra.json')))) for (const x of l) pon({ hugo: 'juegos', emma: 'palabras' }[voz] || 'comun', x, voz, { trozos: /\d/.test(x), mezcla: voz === 'vera' }); } catch {}

// Enteras o en trozos
const clips = {}, veces = new Map(), molde = f => f.piezas.map(p => /^\p{L}/u.test(p.t) && NUM.has(p.t) ? '#' : p.t.replace(NOMBRES, '@')).join(' ');
const NOMBRES = /(?<!\p{L})(Ana|Eva|Hugo|Iker|Leo|Lucía|Marta|Nora|Omar|Pablo|Sara|canicas|cromos|galletas|conchas|pegatinas|casa|flor|sol|robot)(?!\p{L})/giu;
const NUM = new Set([...Array(1000).keys()].flatMap(n => [...trozosNumero(n), ...trozosNumero(n, 'f'), ...trozosNumero(n, 'm')]).concat('mil', 'coma', 'millones', 'millón'));
for (const { voz, f } of frases.values()) { const k = voz + '|' + molde(f); veces.set(k, (veces.get(k) || 0) + 1); }
const pide = (voz, grupo, n, t, mezcla) => { const c = clips[voz] = clips[voz] || {}; if (!c[n]) c[n] = { t, g: grupo, ...(mezcla ? { mezcla: 1 } : {}) }; };
for (const { voz, grupo, f, mezcla, trozos } of frases.values()) {
  const lista = /(mil|cient[oa]s?) /.test(f.dicho.toLowerCase()) && f.piezas.some(p => NUM.has(p.t) && !/\d/.test(p.t)) || f.piezas.length > 3 && /^(El orden es|En la fila van|Ordena)/.test(f.dicho), abierta = trozos || lista || f.piezas.length > 1 && voz !== 'emma' && veces.get(voz + '|' + molde(f)) > TOPE;
  if (!abierta) pide(voz, grupo, f.entera, f.dicho, mezcla);
  else f.piezas.forEach(p => pide(voz, NUM.has(p.t) ? 'numeros' : grupo, p.n, p.t, mezcla));
}
// Todos los números de 0 a 100 y los cientos, en medio y al final de la frase
for (const v of ['vera', 'hugo']) for (const fin of [',', '.', '?']) for (const t of NUM) if (v === 'vera' || (fin !== '?' && !/tas$/.test(t))) pide(v, 'numeros', t + fin, t);
writeFileSync(process.argv[2], JSON.stringify(clips));
for (const v in clips) { const g = {}; for (const c of Object.values(clips[v])) { const x = g[c.g] = g[c.g] || [0, 0]; x[0]++; x[1] += c.t.length; } console.log(v, Object.keys(clips[v]).length, Object.values(clips[v]).reduce((s, c) => s + c.t.length, 0), JSON.stringify(g)); }
