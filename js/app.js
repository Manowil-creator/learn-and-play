import { load, save, cursoActual, localDay, semana, perfiles, perfilActual, elegirPerfil, planHoy, parteHoy, faltoParte, PREMIO_PLAN, tiempoFs, noPuede, revisaReto } from './progress.js';
import { sessionGame } from './session.js';
import { characterArt } from './characters.js';
import { PESTANAS, panelHtml, panelActivo, quienJuega, ficha, personajeDe } from './panel.js';
import { medallas, MATERIAS, lecciones } from './logros.js';
import { decir, paraVoz } from './speech.js';
import { ponVoz, avisa, JUSTO } from './voz.js';
import { pruebaGame, filaPrueba } from './prueba-juego.js';
import { seOfrece } from './prueba.js';
import { anotaDiplomas } from './destrezas.js';
import { storyGame, phonicsGame } from './stories.js';
import { zonaHtml, pestanasIngles, ZONAS } from './zona-ingles.js';
import { capituloActual, capitulo, marcha } from './viaje.js';
import { viajeHtml, capituloGame, cuentoGame } from './viaje-juego.js';
import { temaGame } from './games/mezcla.js';
import { lecturaGame } from './lectura-juego.js';
import { menteGame } from './mente-juego.js';
import { inglesGame, mathsGame, lenguaGame, naturaGame, socialesGame, repasoGame, learnState, startLevel, TEMARIO } from './subjects.js';
import { tallerGame } from './taller.js';
import { copaScreen } from './copa.js';
import { LUGARES, valleHoy, valleMapa, calleHtml, lucesNuevas, fraseLuces, materiaDeHoy } from './valle.js';
import { cosasNuevas } from './casa.js';
import { feriaHtml } from './feria.js';
import { ganaHtml, textoTiempo, fraseGana } from './gana.js';
import { avisoRegalo, abreRegalo, retoHtml } from './regalos.js';
import { ponSiguiente } from './final.js';
import { caminoHtml, caminoActivo } from './camino.js';
import { familiaHtml, familiaActiva, alEntrar, enCuenta, recuerdaJugador, devuelveJugador } from './familia-panel.js';
import { pausas } from './pausa.js';
import { MINUTOS, segundosHoy } from './sesion.js';
import * as nube from './nube.js';
import { modoElegido, eligeModo } from './modo.js';
import { errorTexto } from './cuenta.js';
import { apuntaTodos, punto } from './buzon.js';
import { cerrado, entra, sal } from './cerrojo.js';
import { icon } from './art.js';
import { sfx } from './audio.js';
import { fruitSlice, bubbles, emojiMemory, simon, cutRope, ballSort, game2048, penalties, hillMoto, bridgeRace } from './fun.js?v=4.87.0';
import { carreras } from './coches-juego.js';
import { damas } from './damas-juego.js';
import { ajedrez } from './ajedrez-juego.js';
import { modaGame } from './moda-juego.js';
import { temaDe, ponTema } from './temas.js';
import { robotGame } from './robot-juego.js';
import { tiendaGame } from './tienda-juego.js';
import { enigmasGame } from './enigmas-juego.js';
import { internetGame } from './internet-juego.js';
import { inventosGame } from './inventos-juego.js';
import { musicaGame } from './musica-juego.js';
import { vigila, avisoHtml, avisoActivo } from './version.js';
import './encaja.js';

const APP_VERSION = '4.87.0';
const app = document.getElementById('app');
const DIBUJO = { // tema de palabras: su icono
  animals: 'lion', food: 'pizza', heroes: 'hero', family: 'family', school: 'school', colors: 'rainbow', body: 'muscle',
  weather: 'sun', house: 'home', transport: 'train', clothes: 'shirt', jobs: 'teacher', sports: 'soccer', nature: 'tree',
  city: 'city', time: 'calendar', farm: 'cow', space: 'rocket', feelings: 'happy', music: 'guitar', sea: 'dolphin',
  christmas: 'christmas', actions: 'run', opposites: 'opposites', life: 'seedling',
  travel: 'luggage', technology: 'laptop', health: 'ambulance', planet: 'volcano', cooking: 'cooking', mystery: 'castle',
};
const ageOf = c => +c <= 2 ? '7-8' : +c <= 4 ? '9-10' : '11-12'; // los juegos usan 3 tramos
let curso = cursoActual();
let age = ageOf(curso);
// Dónde está el niño: pestaña (home, learn, games, yo), ganar (tiempo de juego, dentro de Jugar) o la zona de familia; materia abierta en Aprender y parte de Inglés
let irAlPlan = () => {};
addEventListener('lp-plan', () => irAlPlan()); // desde las preguntas entre partidas
let irA = () => {};
addEventListener('lp-ve', e => irA(e.detail)); // desde la pantalla de parar de un juego: 'home' o 'ganar'
const CALLE = 'calle'; // la calle de los talleres se abre dentro de Aprender, como una materia más
let view = 'home', materia = '', zona = 'viaje', pestana = 'casa';
const abiertos = new Set(); // los «Ver más» que se han dejado abiertos

const ajuste = k => localStorage.getItem('lp-' + k) === '1';

async function loadTheme(name) {
  const res = await fetch(`data/${name}.json`);
  return res.json();
}

// clave: [nombre corto, juego, icono, nombre completo, color]
const JUEGAS = {
  ingles: ['Inglés', inglesGame, 'ingles', 'Inglés', 'ingles'], maths: ['Mates', mathsGame, 'mates', 'Mates', 'mates'],
  lengua: ['Lengua', lenguaGame, 'lengua', 'Lengua', 'lengua'],
  natura: ['Naturaleza', naturaGame, 'natura', 'Ciencias de la Naturaleza', 'natura'], sociales: ['Sociales', socialesGame, 'sociales', 'Ciencias Sociales', 'sociales'],
};
// [clave, juego, dibujo, nombre, qué se hace, color]
// Los seis talleres viven en su calle del valle (Aprender); desde Jugar solo hay una señal que lleva allí
const TALLERES = [
  ['programar', (el, back) => robotGame(el, back, curso), 'robot', 'El robot Tuerca', 'Programa su camino', 'teal'],
  ['dinero', (el, back) => tiendaGame(el, back, curso), 'tienda', 'Mi tienda', 'Compra, vende y ahorra', 'orange'],
  ['enigmas', (el, back) => enigmasGame(el, back, curso), 'mansion', 'La mansión de los enigmas', 'Pistas, luces y misterios', 'purple'],
  ['internet', (el, back) => internetGame(el, back, curso), 'escudo', 'Escudo en la red', 'Que no te líe el mapache', 'blue'],
  ['inventos', (el, back) => inventosGame(el, back, curso), 'taller', 'Taller de inventos', 'Monta máquinas y pruébalas', 'orange'],
  ['musica', (el, back) => musicaGame(el, back, curso), 'musica', 'Música y flauta', 'Lee notas y toca canciones', 'purple'],
];
const PENSAR = [
  ['moda', (el, back) => modaGame(el, back, curso), 'moda', 'Taller de moda', 'Diseña ropa y lee en inglés', 'purple'],
  ['ajedrez', ajedrez, 'ajedrez', 'Ajedrez', 'Lecciones, retos y 5 rivales', 'blue'],
  ['damas', damas, 'damas', 'Damas', 'Piensa, salta y corona', 'purple'],
  ['2048', game2048, 'numbers', '2048', 'Suma iguales', 'green'],
  ['memory', emojiMemory, 'brain', 'Memoria', 'Encuentra las parejas', 'orange'],
  ['simon', simon, 'music', 'Simón dice', 'Repite los colores', 'purple'],
  ['sort', ballSort, 'tube', 'Ordena las bolas', 'Un color en cada tubo', 'blue'],
];
const ACCION = [
  ['bridge', bridgeRace, 'bridge', 'Carrera de puentes', 'Haz tu puente y cruza', 'orange'],
  ['fruit', fruitSlice, 'watermelon', 'Corta la fruta', 'Cuidado con las bombas', 'blue'],
  ['rope', cutRope, 'candy', 'Alimenta a la rana', 'Corta la cuerda', 'green'],
  ['penalties', penalties, 'soccer', 'Penaltis', 'Chuta y marca gol', 'green'],
  ['moto', hillMoto, 'moto', 'Motocross', 'Equilibrio y saltos', 'orange'],
  ['traffic', carreras, 'car', 'Carreras de coches', 'Derrapes, saltos y turbo', 'blue'],
  ['bubbles', bubbles, 'bubbles', 'Burbujas', 'Explota las estrellas', 'purple'],
];
// Los juegos que usan los campeonatos
const LAUNCH = { fruit: fruitSlice, bubbles, memory: emojiMemory, simon, rope: cutRope, sort: ballSort, g2048: game2048, penalties, moto: hillMoto, traffic: carreras, bridge: bridgeRace, damas };
// Minutos de juego que puede gastar hoy (con el límite de la familia, si lo hay) y los que tiene en total
const minutos = p => Math.ceil(tiempoFs(p).hoy), guardados = p => { const t = tiempoFs(p); return Math.ceil(t.guardados + t.regalo); }, min = n => `${n} ${n === 1 ? 'minuto' : 'minutos'}`;

// Una lección a medias, por su nombre: 'mision', 'sesion', 'repaso', 'maths' o 'maths:3'
const nombrePausa = id => id === 'mision' ? 'la misión de inglés' : id === 'sesion' ? 'la parte de Mates' : id === 'lectura' ? 'la Lectura' : id === 'repaso' ? 'el repaso' : `la lección de ${JUEGAS[id.split(':')[0]][0]}`;
// La materia de la parada de lección: la que ha hecho hoy o, si no, la que menos ha tocado
const lugarDeHoy = p => materiaDeHoy(p) || [...MATERIAS.slice(1), MATERIAS[0]].sort((a, b) => lecciones(p, a) - lecciones(p, b))[0];
// Lo que queda de la sesión de hoy, en minutos, de cinco en cinco
const quedan = () => Math.max(5, Math.round((MINUTOS - segundosHoy() / 60) / 5) * 5);
// Lo que se dejó a medias, antes que nada lo de la sesión, si esa parte sigue sin hacer
const aMedias = plan => { const l = pausas().filter(x => x.id === 'mision' ? !plan.mision : !['sesion', 'lectura'].includes(x.id) || !plan.sesion); return l.find(x => ['mision', 'sesion', 'lectura'].includes(x.id)) || l[0]; };
// Un solo botón grande en Hoy con lo que toca ahora: lo que dejó a medias, la sesión (misión de inglés y, después, Mates o Lectura con el repaso) y, al acabarla, jugar
function siguientePaso(p) {
  const plan = planHoy(p), m = minutos(p), media = !plan.hecho && aMedias(plan), lee = parteHoy(p) === 'lectura';
  if (media) return { t: `${media.dia === localDay() ? 'Dejaste' : media.dia === localDay(-1) ? 'Ayer dejaste' : 'El otro día dejaste'} a medias ${nombrePausa(media.id)}. ¿Seguimos?`, b: '▶ Seguir', ir: 'sigue:' + media.id };
  // La última vez hizo la misión y no llegó a la segunda parte: se sigue por ahí, sin repetir la misión
  if (!plan.mision && !plan.sesion && faltoParte(p)) return { t: `${p.lastSessionDay === localDay(-1) ? 'Ayer' : 'El otro día'} te faltó ${lee ? 'la Lectura' : 'Mates'}. ¡Vamos a acabar!`, dura: true, b: '▶ Seguir la sesión', ir: 'sesion' };
  // El inglés es el área principal: va siempre lo primero
  if (!plan.mision && !plan.hecho) { const c = capituloActual(p, curso); return { t: plan.sesion ? lee ? '¡Lectura, hecha! Ahora, al faro. ¡Misión de inglés!' : '¡Mates, hechas! Ahora, al faro. ¡Misión de inglés!' : 'Primero, al faro. ¡Misión de inglés!', cap: c, dura: true, b: plan.sesion ? '▶ Seguir la sesión' : '▶ Empezar la sesión', ir: 'mision' }; }
  if (!plan.sesion && !plan.hecho) return { t: lee ? '¡Inglés, hecho! Ahora, a la biblioteca. ¡Hoy toca Lectura!' : '¡Inglés, hecho! Ahora, a la torre. ¡Vamos con Mates!', dura: true, b: '▶ Seguir la sesión', ir: 'sesion' };
  const por = noPuede(p);
  if (por === 'tope') return { t: '¡Sesión de hoy hecha! Y ya has jugado el tiempo de hoy. ¿Vamos a los talleres?', b: '▶ Ir a los talleres', ir: 'calle' };
  if (por) return { t: '¡Sesión de hoy hecha! ¿Ganamos tiempo para jugar?', b: '▶ Ganar tiempo', ir: 'ganar' };
  return { t: `¡Sesión de hoy hecha! Tienes ${min(m)} para jugar.`, b: '▶ Jugar', ir: 'games' };
}

// ---------- Las cuatro pestañas ----------
const NAV = [['home', 'hoy', 'Hoy'], ['learn', 'aprender', 'Aprender'], ['games', 'jugar', 'Jugar'], ['yo', 'yo', 'Yo']];

function hoyHtml({ p, yo, nombre, personaje, paso, nuevas, luces }) {
  const plan = planHoy(p);
  const paradas = [{ hecho: plan.mision, ir: 'mision', n: 'Inglés', ic: 'ingles', m: 'ingles', grande: true }, { hecho: plan.sesion, ...(parteHoy(p) === 'lectura' ? { ir: plan.sesion ? 'camino:lengua' : 'sesion', n: 'Lectura', ic: 'lengua', m: 'lengua' } : { ir: plan.sesion ? 'camino:maths' : 'sesion', n: 'Mates', ic: 'mates', m: 'maths' }) }, { hecho: false, ir: 'games', n: 'Jugar', ic: 'jugar' }];
  if (!plan.mision && !plan.sesion && ['sesion', 'sigue:sesion', 'sigue:lectura'].includes(paso.ir)) paradas.unshift(...paradas.splice(1, 1)); // sigue por la segunda parte
  const media = plan.hecho && pausas()[0]; // con el plan hecho no manda, pero se puede seguir
  const dias = semana(p), hechos = dias.filter(d => d[1]).length;
  return `<div class="hoy-p">${valleHoy({ p, curso, paradas, titulo: yo.conNombre ? `¡Hola, ${nombre}!` : '¡Hola!', heroe: characterArt(personaje, 'hero-art'), nuevas: luces })}
    <div class="hoy-lado">${avisoRegalo(p)}<section class="paso-ahora"><p class="paso">${paso.t} <button id="oir-paso" aria-label="Escuchar">${icon('speaker')}</button></p>${paso.cap ? `<p class="paso-cap">Capítulo ${paso.cap.n}: <b lang="en">${paso.cap.en}</b></p>` : ''}<button class="play-big" data-ir="${paso.ir}">${paso.b}</button>${paso.dura ? `<p class="paso-cap">${icon('stopwatch')} Unos ${quedan()} minutos</p>` : ''}</section>
    <section class="semana"><b>${plan.hecho ? '¡Sesión de hoy hecha!' : `Sesión de hoy: +${PREMIO_PLAN} ${icon('star', 'art-icon', 'estrellas')}`}</b><ol role="img" aria-label="Esta semana: ${hechos} ${hechos === 1 ? 'día' : 'días'}">${dias.map(([l, si, hoy]) => `<li class="${si ? 'si' : ''}${hoy ? ' hoy' : ''}">${si ? icon('check') : ''}<small>${l}</small></li>`).join('')}</ol>${retoHtml(p)}</section>
    ${media ? `<button data-ir="sigue:${media.id}" class="aviso-logros">${icon('book')}<span><b>Dejaste a medias ${nombrePausa(media.id)}</b><small>Toca para seguir</small></span><em>▶</em></button>` : ''}
    ${nuevas ? `<button data-ir="logros" class="aviso-logros hay">${icon('gift')}<span><b>${nuevas === 1 ? '¡Tienes una medalla nueva!' : `¡Tienes ${nuevas} medallas nuevas!`}</b><small>Toca para recoger tu premio</small></span><em>▶</em></button>` : ''}</div></div>`;
}

const aprenderHtml = ({ p, personaje, luces }) => valleMapa({ p, curso, medias: new Set(pausas().map(x => x.id.split(':')[0])), donde: lugarDeHoy(p), heroe: characterArt(personaje, 'hero-art'), nuevas: luces });
function materiaHtml({ p, themes, personaje }) {
  if (materia === CALLE) return calleHtml(TALLERES);
  const [, , ic, t] = JUEGAS[materia], ingles = materia === 'ingles', enCamino = !ingles || zona === 'camino', enViaje = ingles && zona === 'viaje';
  return `<section class="camino"><div class="mat-cab"><button data-ir="learn" class="ghost">◀ Mapa</button><h2>${icon(ic)} ${t}</h2></div>${ingles ? pestanasIngles(zona) : ''}
    <div ${ingles ? 'role="tabpanel"' : ''}>${enViaje ? viajeHtml(p, curso, abiertos, pausas().some(x => x.id === 'mision')) : enCamino ? caminoHtml(p, curso, materia, filaPrueba(p, materia, curso) + (materia === 'lengua' ? `<button class="fila-b" data-ir="lectura">${icon('book')}<span><b>Lectura</b><small>Leer de un vistazo, un texto y ortografía</small></span><em>▶</em></button>` : '') + (materia === 'lengua' || ingles ? `<button class="fila-b" data-ir="taller:${materia}">${icon('pencil')}<span><b>Escribir y hablar</b><small>Dictados, textos y hablar en voz alta. Si te apetece</small></span><em>▶</em></button>` : ''), characterArt(personaje, 'mini')) : zonaHtml(zona, themes, curso, id => DIBUJO[id], abiertos)}</div></section>`;
}

const jugarHtml = ({ p }) => feriaHtml({ p, tiempo: textoTiempo(p), por: noPuede(p), accion: ACCION, pensar: PENSAR, hecho: planHoy(p).hecho });

const PARTES = { home: hoyHtml, learn: c => materia ? materiaHtml(c) : aprenderHtml(c), games: jugarHtml, ganar: ({ p }) => ganaHtml(p, TALLERES), yo: c => panelHtml(c.p, c.nombre, pestana, c.themes.flatMap(t => t.words)), family: c => familiaHtml({ ...c, version: APP_VERSION }) };
// Lo que se dice al llegar a cada sitio
const VISTAS = {
  home: (p, paso) => ['Hoy.', paso.t], games: p => ['Jugar.', `${textoTiempo(p)}.`], ganar: p => [`${textoTiempo(p)}.`, fraseGana(p)], yo: () => pestana === 'casa' ? ['Esta es tu casa.'] : [`${PESTANAS.find(x => x[0] === pestana)[2]}.`], family: () => [],
  learn: () => !materia ? ['Este es el valle. Toca un lugar para aprender.'] : materia === CALLE ? ['Calle de los talleres. Elige uno.'] : materia === 'ingles' ? [`${ZONAS.find(z => z[0] === zona)[2]}.`] : [`${JUEGAS[materia][3]}. Toca Empezar.`],
};
let temas = null, encendido = ''; // lo que se acaba de encender en el valle, para decirlo

// Los diplomas que se completan fuera de una lección (la misión de inglés, los ejercicios entre partidas) se apuntan al volver
const diplomasNuevos = p => { const D = learnState(p).dom; return Object.keys(D).flatMap(m => anotaDiplomas(p, D, m)).length; };

async function home() {
  if (view !== 'family') { devuelveJugador(); curso = cursoActual(); age = ageOf(curso); if (aQuien || !perfiles().some(x => x.usado)) return empieza(aQuien); if (cerrado()) return empieza(true); entra(); }
  apuntaTodos();
  const themes = temas = temas || await Promise.all(Object.keys(DIBUJO).map(loadTheme));
  const p = load(), jugadores = perfiles(), yo = jugadores.find(x => x.id === perfilActual()), nombre = yo.nombre, personaje = personajeDe(p);
  if (diplomasNuevos(p) | (view !== 'family' && revisaReto(p))) save(p);
  ponTema(view === 'family' ? 'valle' : temaDe(p)); // los colores del jugador
  const paso = siguientePaso(p), nuevas = medallas(p).filter(m => m.nueva).length + cosasNuevas(p).length, ganadas = medallas(p).reduce((s, m) => s + m.rango, 0);
  const luces = view === 'home' || (view === 'learn' && !materia) ? lucesNuevas(p) : {};
  encendido = fraseLuces(luces);
  const en = view === 'ganar' ? 'games' : view; // la pestaña encendida
  app.innerHTML = `
    ${view === 'family' ? '' : `<div class="topbar"><button id="jugador" aria-label="${nombre}. Cambiar de jugador">${characterArt(personaje, 'mini')}<b>${nombre}</b><i>▼</i></button><span title="Estrellas">${icon('star','art-icon','Estrellas')} ${p.stars}</span><span class="t-medallas" title="Medallas">${icon('medal','art-icon','Medallas')} ${ganadas}</span><span title="Minutos de juego">${icon('stopwatch','art-icon','Minutos de juego')} ${guardados(p)}</span><button id="familia" aria-label="Familia, para los mayores">${icon('family')}<small>Familia</small>${punto()}</button></div>`}
    ${avisoHtml()}
    ${['games', 'ganar'].includes(view) ? avisoRegalo(p) : ''}${PARTES[view]({ p, themes, jugadores, yo, nombre, personaje, paso, nuevas, luces })}
    ${view === 'family' ? '' : `<nav class="bottom-nav" aria-label="Navegación principal">${NAV.map(([id,ic,label])=>`<button data-nav="${id}" class="${en===id?'active':''}" ${en===id?'aria-current="page"':''}><span>${icon(ic)}</span>${label}${id==='yo'&&nuevas?`<i class="punto" aria-label="${nuevas} por recoger">${nuevas}</i>`:''}</button>`).join('')}</nav>`}`;
  if (view !== 'family') ponVoz(app);
  avisoActivo(app); miraVersion();
  if (encendido) { sfx('win'); avisa([encendido, view === 'home' && paso.t], JUSTO); }
  const toca = (s, f) => app.querySelectorAll(s).forEach(b => { b.onclick = e => { e.preventDefault(); f(b); }; });
  const cambia = () => { curso = cursoActual(); age = ageOf(curso); home(); };
  // Va a una pestaña desde el principio y dice dónde está
  const ve = (v, m = '') => { view = v; materia = m; home().then(() => { window.scrollTo({ top: 0 }); if (!app.querySelector('.quien') && !encendido) avisa(VISTAS[v](load(), siguientePaso(load())), v === 'home' ? JUSTO : undefined); }); };
  irAlPlan = () => ve('home'); irA = ve;
  const juega = f => noPuede(load()) ? ve('ganar') : f(); // sin tiempo, o con la sesión por delante, no se abre ningún juego
  // Vuelve a pintar lo mismo sin mover la página, y deja el foco donde estaba
  const repinta = foco => { const y = window.scrollY; return home().then(() => { window.scrollTo(0, y); const b = foco && app.querySelector(foco); if (b) b.focus({ preventScroll: true }); }); };
  const vuelve = () => home().then(() => window.scrollTo({ top: 0 }));
  // La primera lección de Mates o de Inglés: antes se propone la prueba de nivel, una sola vez
  const prueba = (s, quieta) => pruebaGame(app, s, { quieta, back: vuelve, leccion: () => leccion(s) });
  const leccion = (s, nivel) => { if (!nivel && !pausas().some(x => x.id === s) && seOfrece(load(), s, curso)) return prueba(s); JUEGAS[s][1](app, vuelve, curso, nivel); window.scrollTo({ top: 0 }); };
  const todas = () => themes.flatMap(t => t.words);
  // La misión de inglés: si el capítulo es nuevo, empieza por su cuento; después, sus palabras y, al completarlas, hablar
  const mision = volver => {
    const c = capituloActual(load(), curso), practica = () => { sessionGame(app, themes, vuelve, curso, volver, () => mision(volver)); window.scrollTo({ top: 0 }); };
    c && !marcha(load(), c).cuento && !pausas().some(x => x.id === 'mision') ? cuentoGame(app, c, { fin: practica, salir: vuelve }) : practica();
  };
  // La segunda parte de la sesión, el día de Mates, que abre con memoria y lógica. La primera vez se propone la prueba de nivel, igual que en una lección
  const sesion = () => { const va = () => { menteGame(app, vuelve, curso); window.scrollTo({ top: 0 }); }; return !pausas().some(x => x.id === 'sesion') && seOfrece(load(), 'maths', curso) ? pruebaGame(app, 'maths', { back: vuelve, leccion: va }) : va(); };
  // Destinos de los botones «ir a…»
  const ir = d => {
    const [a, b, c] = d.split(':');
    if (a === 'sigue') return ['mision', 'sesion', 'repaso', 'lectura'].includes(b) ? ir(b) : leccion(b, c ? +c : undefined);
    if (a === 'mision') return mision(b ? 'Volver a Inglés' : 'Volver a Hoy');
    if (a === 'lectura') { lecturaGame(app, vuelve, curso); return window.scrollTo({ top: 0 }); }
    if (a === 'sesion') return parteHoy(load()) === 'lectura' && !pausas().some(x => x.id === 'sesion') ? ir('lectura') : sesion();
    if (a === 'capitulo') return capituloGame(app, capitulo(b), todas(), vuelve);
    if (a === 'repaso') { repasoGame(app, vuelve, curso); return window.scrollTo({ top: 0 }); }
    if (a === 'materia') return leccion(b);
    if (a === 'prueba') return prueba(b, true);
    if (a === 'regalo') return abreRegalo(vuelve);
    if (a === 'calle') return ve('learn', CALLE);
    if (a === 'taller') return tallerGame(app, vuelve, b, curso);
    if (a === 'camino') { zona = b === 'ingles' ? 'viaje' : 'camino'; return ve('learn', b); }
    if (a === 'stories') { zona = 'cuentos'; return ve('learn', 'ingles'); }
    if (a === 'copa') return juega(() => copaScreen(app, LAUNCH, vuelve));
    if (a === 'ajedrez') return juega(() => ajedrez(app, vuelve));
    if (a === 'programar') return robotGame(app, vuelve, curso);
    if (a === 'dinero') return tiendaGame(app, vuelve, curso);
    if (a === 'enigmas') return enigmasGame(app, vuelve, curso);
    if (a === 'internet') return internetGame(app, vuelve, curso);
    if (a === 'inventos') return inventosGame(app, vuelve, curso);
    if (a === 'musica') return musicaGame(app, vuelve, curso);
    if (a === 'damas') return juega(() => damas(app, vuelve));
    if (a === 'logros') { pestana = 'medallas'; return ve('yo'); }
    ve(a);
  };
  ponSiguiente(() => { const s = siguientePaso(load()); return { b: s.b, ir: () => ir(s.ir) }; });
  if (view !== 'family') { app.querySelector('#jugador').onclick = () => quienJuega(app, () => { view = 'home'; materia = ''; pestana = 'casa'; cambia(); }, home, () => familia(true)); app.querySelector('#familia').onclick = () => familia(); }
  toca('[data-nav]', b => { if (b.dataset.nav === 'yo') pestana = 'casa'; ve(b.dataset.nav); });
  if (view === 'yo') return panelActivo(app, { ir, materia: s => ir('camino:' + s), pinta: home, editar: () => ficha(app, yo.id, cambia, home, { conCurso: false }), pestana: t => { pestana = t; ve('yo'); } });
  toca('[data-ir]', b => ir(b.dataset.ir));
  if (view === 'home') app.querySelector('#oir-paso').onclick = () => decir([paraVoz(paso.t)]);
  if (view === 'games') toca('[data-juego]', b => juega(() => [...PENSAR, ...ACCION].find(j => j[0] === b.dataset.juego)[1](app, home)));
  if (view === 'learn' && materia && materia !== CALLE) {
    caminoActivo(app, materia, curso, nivel => leccion(materia, nivel));
    toca('[data-zona]', b => { zona = b.dataset.zona; home().then(() => { const t = app.querySelector(`[data-zona=${zona}]`); if (t) t.focus({ preventScroll: true }); avisa(VISTAS.learn()); }); });
    toca('[data-tema]', b => temaGame(app, themes.find(t => t.theme === b.dataset.tema), home, age, curso));
    toca('[data-story]', b => { storyGame(app, home, b.dataset.story); window.scrollTo({ top: 0 }); });
    toca('[data-cap]', b => ir('capitulo:' + b.dataset.cap));
    toca('#phonics', () => { phonicsGame(app, home); window.scrollTo({ top: 0 }); });
    app.querySelectorAll('[data-mas]').forEach(d => { d.ontoggle = () => { d.open ? abiertos.add(d.dataset.mas) : abiertos.delete(d.dataset.mas); }; });
  }
  // La cuenta: sube lo de aquí y trae lo de los demás dispositivos. En Familia no se vuelve a pintar encima de lo que se está escribiendo o acaba de decir
  miraNube = () => nube.alLlegar(() => enMenu() || enFamilia()).then(r => {
    if (!r || !(r.cambia || r.buzon)) return;
    if (enMenu()) { curso = cursoActual(); age = ageOf(curso); return repinta(); }
    if (enFamilia() && !app.querySelector('input:focus,textarea:focus') && ![...app.querySelectorAll('.parents [role=status]')].some(x => x.textContent)) repinta();
  }).catch(() => {});
  miraNube();
  if (view === 'family') familiaActiva(app, { themes, jugadores, yo, nombre, vuelve, aplica: pintaAjustes, prueba: s => prueba(s, true), pinta: repinta,
    cambia: foco => { curso = cursoActual(); age = ageOf(curso); return repinta(foco); }, sinNadie: () => { view = 'home'; vuelve(); } });
}

// Familia se abre con el código de adultos. Si aún no hay, ahí mismo se crea y se entra.
// desde: si se abre desde «¿Quién juega?» o la bienvenida, donde se va a configurar: empieza por Jugadores y al salir vuelve allí
let aQuien = false;
async function familia(desde = false) {
  if (!await window.LPPadres.pedir('Para ver el progreso, los jugadores y los ajustes.')) return;
  recuerdaJugador(); alEntrar(desde ? 'jugadores' : 'progreso'); aQuien = desde; view = 'family'; await home(); window.scrollTo({ top: 0 });
}
// Con cuenta desde la primera pantalla: el código de adultos, Google y, al volver, Familia. Si ya había entrado, directo a Familia
async function conCuenta() {
  if (!await window.LPPadres.pedir('Para usar la app con una cuenta de Google.')) return;
  if (!nube.sesion()) return nube.conGoogle();
  recuerdaJugador(); enCuenta(); aQuien = true; view = 'family'; await home(); window.scrollTo({ top: 0 });
}
// Lo primero que se ve: cómo se va a usar la app, si aún no se ha elegido; después, la bienvenida si no hay nadie, «¿Quién juega?» si hay varios o, si no, Hoy
function arranca() { if (sessionStorage.getItem('lp-ir')) { view = 'ganar'; sessionStorage.removeItem('lp-ir'); } sessionStorage.setItem('lp-quien', '1'); curso = cursoActual(); age = ageOf(curso); home(); }
function empieza(pregunta) {
  aQuien = false; view = 'home'; materia = ''; pestana = 'casa'; const n = perfiles().filter(x => x.usado).length;
  if (!modoElegido()) return eligeModo(app, { local: () => empieza(pregunta), cuenta: conCuenta, error: errorTexto });
  if (!n) ficha(app, perfilActual(), arranca, null, { bienvenida: true, familia: () => familia(true) });
  else if ((n > 1 && pregunta) || cerrado()) quienJuega(app, arranca, null, () => familia(true));
  else arranca();
}
let miraVersion = () => {}; // al entrar en un menú, por si hay versión nueva
const enMenu = () => !!app.querySelector('.bottom-nav'), enFamilia = () => !!app.querySelector('.parents');
let miraNube = () => {};
// Con un menú a la vista se mira cada medio minuto, y al volver a la app: así llega lo que se ha hecho en otro dispositivo, como un regalo de la familia
const miraSiToca = () => { if (!document.hidden && (enMenu() || enFamilia())) miraNube(); };
setInterval(miraSiToca, 30000);
document.addEventListener('visibilitychange', miraSiToca);
// Si el móvil se queda un rato con Familia abierta, al volver se cierra
let desde = 0;
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { desde = Date.now(); return; }
  // Un jugador con código, tras un rato en segundo plano, vuelve a pedirlo: al momento en los menús y, si está a mitad de algo, al acabar
  if (desde && Date.now() - desde > 900000) { sal(); if (view !== 'family' && enMenu() && cerrado()) return empieza(true); }
  if (desde && view === 'family' && Date.now() - desde > 300000) { view = 'home'; if (app.querySelector('.parents')) home(); }
});

// Ajustes del dispositivo: se recuerdan al volver a abrir la app
function pintaAjustes() { document.body.classList.toggle('big-text', ajuste('texto')); document.body.classList.toggle('reduce-motion', ajuste('quieto')); }

// Primera vez: apodo y curso. Con varios jugadores se pregunta quién juega, una vez por visita.
pintaAjustes();
const vuelve = await nube.vuelta().catch(() => null); // de Google o de un correo: se sigue en Familia, donde estaba el adulto
if (vuelve && (vuelve.mia || nube.pideClave())) { view = 'family'; recuerdaJugador(); enCuenta(); aQuien = true; }
else devuelveJugador(); // la app se cerró con Familia abierta
addEventListener('online', () => { if (enMenu() && view !== 'family') home(); });
if (view === 'family') home(); else empieza(sessionStorage.getItem('lp-quien') !== '1');
// Versión nueva: se pone sola en los menús, y nunca encima de una ventana abierta o de algo a medio escribir
const nadaAbierto = () => enMenu() && !document.querySelector('[role=dialog],dialog[open],input:focus,textarea:focus');
miraVersion = vigila(APP_VERSION, nadaAbierto, () => { if (nadaAbierto()) home(); });
