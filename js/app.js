import { load, save, cursoActual, guardarCurso, masteryStats, parseProgress, localDay, semana, perfiles, perfilActual, elegirPerfil, planHoy, parteHoy, PREMIO_PLAN, tiempoFs } from './progress.js';
import { sessionGame } from './session.js';
import { characterArt } from './characters.js';
import { PESTANAS, panelHtml, panelActivo, quienJuega, ficha, personajeDe, CURSOS } from './panel.js';
import { medallas, MATERIAS, lecciones } from './logros.js';
import { decir, paraVoz } from './speech.js';
import { nivelVoz, ponNivelVoz, NIVELES_VOZ, ponVoz, avisa, JUSTO } from './voz.js';
import { pruebaGame, pruebaFamiliaHtml, filaPrueba } from './prueba-juego.js';
import { seOfrece } from './prueba.js';
import { mapaHtml } from './mapa.js';
import { anotaDiplomas } from './destrezas.js';
import { fichaImprimir } from './ficha-imprimir.js';
import { storyGame, phonicsGame } from './stories.js';
import { zonaHtml, pestanasIngles, ZONAS } from './zona-ingles.js';
import { capituloActual, capitulo, marcha } from './viaje.js';
import { viajeHtml, capituloGame, cuentoGame, inglesFamiliaHtml } from './viaje-juego.js';
import { temaGame } from './games/mezcla.js';
import { lecturaGame } from './lectura-juego.js';
import { menteGame } from './mente-juego.js';
import { inglesGame, mathsGame, lenguaGame, naturaGame, socialesGame, repasoGame, learnState, startLevel, TEMARIO } from './subjects.js';
import { tallerGame } from './taller.js';
import { copaScreen } from './copa.js';
import { LUGARES, valleHoy, valleMapa, calleHtml, lucesNuevas, fraseLuces, materiaDeHoy } from './valle.js';
import { cosasNuevas } from './casa.js';
import { feriaHtml } from './feria.js';
import { ponSiguiente } from './final.js';
import { caminoHtml, caminoActivo, familyReport, consejo } from './camino.js';
import { semanaHtml, limiteHtml, ponLimite, enLineaHtml, ponEnLinea } from './familia.js';
import { pausas, borraPausas } from './pausa.js';
import { probarMicro } from './pronuncia.js';
import { MINUTOS, segundosHoy } from './sesion.js';
import * as nube from './nube.js';
import { cuentaHtml, cuentaActiva } from './cuenta.js';
import { icon } from './art.js';
import { sfx } from './audio.js';
import { fruitSlice, bubbles, emojiMemory, simon, cutRope, ballSort, game2048, penalties, hillMoto, traffic, bridgeRace } from './fun.js?v=4.35.0';
import { damas } from './damas-juego.js';
import { ajedrez } from './ajedrez-juego.js';
import { robotGame } from './robot-juego.js';
import { tiendaGame } from './tienda-juego.js';
import { enigmasGame } from './enigmas-juego.js';
import { internetGame } from './internet-juego.js';
import { inventosGame } from './inventos-juego.js';

const APP_VERSION = '4.35.0';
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
// Dónde está el niño: pestaña (home, learn, games, yo) o la zona de familia; materia abierta en Aprender y parte de Inglés
let irAlPlan = () => {};
addEventListener('lp-plan', () => irAlPlan()); // desde las preguntas entre partidas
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
// Los cinco talleres viven en su calle del valle (Aprender); desde Jugar solo hay una señal que lleva allí
const TALLERES = [
  ['programar', (el, back) => robotGame(el, back, curso), 'robot', 'El robot Tuerca', 'Programa su camino', 'teal'],
  ['dinero', (el, back) => tiendaGame(el, back, curso), 'tienda', 'Mi tienda', 'Compra, vende y ahorra', 'orange'],
  ['enigmas', (el, back) => enigmasGame(el, back, curso), 'mansion', 'La mansión de los enigmas', 'Pistas, luces y misterios', 'purple'],
  ['internet', (el, back) => internetGame(el, back, curso), 'escudo', 'Escudo en la red', 'Que no te líe el mapache', 'blue'],
  ['inventos', (el, back) => inventosGame(el, back, curso), 'taller', 'Taller de inventos', 'Monta máquinas y pruébalas', 'orange'],
];
const PENSAR = [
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
  ['traffic', traffic, 'car', 'Esquiva el tráfico', 'Elige tu carril', 'blue'],
  ['bubbles', bubbles, 'bubbles', 'Burbujas', 'Explota las estrellas', 'purple'],
];
// Los juegos que usan los campeonatos
const LAUNCH = { fruit: fruitSlice, bubbles, memory: emojiMemory, simon, rope: cutRope, sort: ballSort, g2048: game2048, penalties, moto: hillMoto, traffic, bridge: bridgeRace, damas };
// Minutos de Friends Stars que puede gastar hoy (con el límite de la familia, si lo hay) y los que tiene en total
const minutos = p => Math.ceil(tiempoFs(p).hoy), guardados = p => Math.ceil(tiempoFs(p).guardados), min = n => `${n} ${n === 1 ? 'minuto' : 'minutos'}`;

// Una lección a medias, por su nombre: 'mision', 'sesion', 'repaso', 'maths' o 'maths:3'
const nombrePausa = id => id === 'mision' ? 'la misión de inglés' : id === 'sesion' ? 'la sesión de hoy' : id === 'lectura' ? 'la lectura de hoy' : id === 'repaso' ? 'el repaso' : `la lección de ${JUEGAS[id.split(':')[0]][0]}`;
// La materia de la parada de lección: la que ha hecho hoy o, si no, la que menos ha tocado
const lugarDeHoy = p => materiaDeHoy(p) || [...MATERIAS.slice(1), MATERIAS[0]].sort((a, b) => lecciones(p, a) - lecciones(p, b))[0];
// Lo que queda de la sesión de hoy, en minutos, de cinco en cinco
const quedan = () => Math.max(5, Math.round((MINUTOS - segundosHoy() / 60) / 5) * 5);
// Un solo botón grande en Hoy con lo que toca ahora: lo que dejó a medias, la sesión (misión de inglés y, después, Mates o Lectura con el repaso) y, al acabarla, jugar
function siguientePaso(p) {
  const plan = planHoy(p), m = minutos(p), media = !plan.hecho && pausas()[0], lee = parteHoy(p) === 'lectura';
  if (media) return { t: `Dejaste a medias ${nombrePausa(media.id)}. ¿Seguimos?`, b: '▶ Seguir', ir: 'sigue:' + media.id };
  // El inglés es el área principal: va siempre lo primero
  if (!plan.mision && !plan.hecho) { const c = capituloActual(p, curso); return { t: plan.sesion ? lee ? '¡Lectura, hecha! Ahora, al faro. ¡Misión de inglés!' : '¡Mates, hechas! Ahora, al faro. ¡Misión de inglés!' : 'Primero, al faro. ¡Misión de inglés!', cap: c, dura: true, b: plan.sesion ? '▶ Seguir la sesión' : '▶ Empezar la sesión', ir: 'mision' }; }
  if (!plan.sesion && !plan.hecho) return { t: lee ? '¡Inglés, hecho! Ahora, a la biblioteca. ¡Hoy toca Lectura!' : '¡Inglés, hecho! Ahora, a la torre. ¡Vamos con Mates!', dura: true, b: '▶ Seguir la sesión', ir: 'sesion' };
  if (m > 0 && p.lastFsDay !== localDay()) return { t: `¡Sesión de hoy hecha! Tienes ${min(m)} de Friends Stars.`, b: '▶ Ver mi premio', ir: 'reward' };
  return { t: '¡Sesión de hoy hecha! Ahora, a la feria.', b: '▶ Jugar', ir: 'games' };
}

// ---------- Las cuatro pestañas ----------
const NAV = [['home', 'hoy', 'Hoy'], ['learn', 'aprender', 'Aprender'], ['games', 'jugar', 'Jugar'], ['yo', 'yo', 'Yo']];

function hoyHtml({ p, yo, nombre, personaje, paso, nuevas, luces }) {
  const plan = planHoy(p);
  const paradas = [{ hecho: plan.mision, ir: 'mision', n: 'Inglés', ic: 'ingles', m: 'ingles', grande: true }, { hecho: plan.sesion, ...(parteHoy(p) === 'lectura' ? { ir: plan.sesion ? 'camino:lengua' : 'sesion', n: 'Lectura', ic: 'lengua', m: 'lengua' } : { ir: plan.sesion ? 'camino:maths' : 'sesion', n: 'Mates', ic: 'mates', m: 'maths' }) }, { hecho: false, ir: 'games', n: 'Jugar', ic: 'jugar' }];
  const media = plan.hecho && pausas()[0]; // con el plan hecho no manda, pero se puede seguir
  const dias = semana(p), hechos = dias.filter(d => d[1]).length;
  return `<div class="hoy-p">${valleHoy({ p, curso, paradas, titulo: yo.conNombre ? `¡Hola, ${nombre}!` : '¡Hola!', heroe: characterArt(personaje, 'hero-art'), nuevas: luces })}
    <div class="hoy-lado"><section class="paso-ahora"><p class="paso">${paso.t} <button id="oir-paso" aria-label="Escuchar">${icon('speaker')}</button></p>${paso.cap ? `<p class="paso-cap">Capítulo ${paso.cap.n}: <b lang="en">${paso.cap.en}</b></p>` : ''}<button class="play-big" data-ir="${paso.ir}">${paso.b}</button>${paso.dura ? `<p class="paso-cap">${icon('stopwatch')} Unos ${quedan()} minutos</p>` : ''}</section>
    <section class="semana"><b>${plan.hecho ? '¡Sesión de hoy hecha!' : `Sesión de hoy: +${PREMIO_PLAN} ${icon('star', 'art-icon', 'estrellas')}`}</b><ol role="img" aria-label="Esta semana: ${hechos} ${hechos === 1 ? 'día' : 'días'}">${dias.map(([l, si, hoy]) => `<li class="${si ? 'si' : ''}${hoy ? ' hoy' : ''}">${si ? icon('check') : ''}<small>${l}</small></li>`).join('')}</ol></section>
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

// Lo que puede jugar hoy a Friends Stars
function textoFs(p) {
  const t = tiempoFs(p), m = minutos(p), g = guardados(p), queda = n => `${n === 1 ? 'Te queda' : 'Te quedan'} ${min(n)}`;
  if (t.tope) return `Por hoy ya está.${g ? ` ${queda(g)} para otro día` : ' Mañana, más'}`;
  return m > 0 ? `${queda(m)}${t.limite ? ' hoy' : ''}` : 'Acierta preguntas y gana minutos';
}
const jugarHtml = ({ p }) => feriaHtml({ p, tiempo: textoFs(p), accion: ACCION, pensar: PENSAR, hecho: planHoy(p).hecho });

function familiaHtml({ p, yo, nombre, jugadores }) {
  return `<section class="parents"><div class="mat-cab"><button data-ir="home" class="ghost">◀ Salir</button><h2>${icon('family')} Familia</h2></div>
      <div class="hijos" role="group" aria-label="Elige de quién quieres ver el progreso">${jugadores.filter(x=>x.usado||x.id===yo.id).map(x=>`<button data-hijo="${x.id}" aria-pressed="${x.id===yo.id}">${characterArt(personajeDe(x.p, x.id ? 'captain' : undefined),'mini')} ${x.nombre}</button>`).join('')}<button id="hijo-mas">${icon('pencil')} Cambiar nombre</button>${jugadores.some(x=>!x.usado&&x.id!==yo.id)?'<button id="hijo-otro">+ Añadir otro niño o niña</button>':''}</div>
      ${inglesFamiliaHtml(p, nombre, curso)}
      ${semanaHtml(p, nombre, consejo(p, nombre))}
      ${limiteHtml(p, nombre, limiteAbierto)}
      ${enLineaHtml(p, nombre, lineaAbierta)}
      <details class="age-picker"><summary>${icon('school')} Curso de ${nombre}: <b>${curso}.º</b> <span>Cambiar</span></summary><div class="row">${CURSOS.map(([c, e]) => `<button class="age ${curso === c ? 'selected' : ''}" data-curso="${c}" aria-pressed="${curso === c}"><strong>${c}.º</strong><span>${e}</span></button>`).join('')}</div><p class="nota">Cada curso guarda su nivel: si vuelve a este, sigue donde estaba. Las estrellas y las medallas no cambian.</p></details>
      <details><summary>${icon('target')} ${nombre}, materia a materia</summary><p><b>Mapa de destrezas de ${curso}.º</b></p><p class="hint">Cada porcentaje son los temas del curso que ya ha demostrado saber, sin contar los extra. Toca una materia para ver sus destrezas y qué le falta. Al completar una gana un diploma, que está en su vitrina.</p>${mapaHtml(p, { familia: true })}${familyReport(p)}
      ${(() => { const m = masteryStats(), weak = Object.entries(p.mastery || {}).filter(([,m]) => m.level < 3).sort((a,b) => a[1].level - b[1].level).slice(0,6).map(([en]) => en); return `<p>Palabras de inglés: <strong>${m.mastered}</strong> ${m.mastered === 1 ? 'aprendida' : 'aprendidas'} de ${m.seen} vistas${m.porConfirmar ? ` · <strong>${m.porConfirmar}</strong> por confirmar` : ''} · <strong>${m.due}</strong> para repasar hoy</p>${weak.length ? `<p>Palabras a reforzar: <strong lang="en">${weak.join(', ')}</strong></p>` : ''}`; })()}
      <div class="row"><button id="print-sheet">${icon('printer')} Ficha para imprimir</button></div><p class="hint">Lleva lo que ${nombre} falló o le toca repasar, con soluciones.</p></details>
      <details ${p.sessions ? '' : 'open'}><summary>${icon('bulb')} Cómo funciona</summary><ol class="como"><li><b>Aprende.</b> El inglés es el área principal: cada día hay una sesión de unos 15 minutos con un solo botón. Empieza por una misión de inglés y sigue con Mates, con lo que toque repasar de cualquier materia. La app calcula qué ejercicios le van a costar un poco sin desanimarle: si falla dos seguidos, baja; si acierta varios, sube. Al completarla gana 10 estrellas. Lengua, Naturaleza y Sociales están en Aprender, para cuando quiera. Puede parar cuando quiera con el botón de pausa: su sitio queda guardado tres días.</li><li><b>Viaja en inglés.</b> Cada curso tiene un cuento de seis capítulos en el faro. En cada uno escucha un diálogo, aprende sus palabras y al final habla en la escena. Así gana un sello en su pasaporte por algo que ya sabe hacer en inglés.</li><li><b>Recuerda.</b> Un tema está aprendido cuando acierta a la primera las 5 primeras preguntas u 8 de 10. La app lo vuelve a preguntar a los 2 días y después cada vez más tarde. Sube de nivel al aprender todos sus temas. Una palabra de inglés está aprendida cuando la acierta varias veces y en días distintos.</li><li><b>Gana.</b> Las estrellas muestran lo que practica y abren personajes: 1 por acierto a la primera, 2 si es de repaso y menos si repite un nivel ya pasado. Las medallas y los trofeos celebran metas grandes. Los minutos se gastan en Friends Stars, y los demás juegos no los gastan. Si queréis, podéis poner un límite al día.</li><li><b>Juega.</b> Con la sesión de hoy hecha no hay más preguntas en todo el día. Si falta, salen dos cada cinco partidas; en ajedrez y damas, ninguna. Los juegos van sin cuentas ni preguntas: solo las llevan en su nivel experto, que se abre tras muchas partidas muy buenas y se puede apagar.</li></ol><p><b>Lo que la app no puede saber:</b> si alguien le ha ayudado, si tarda porque piensa o porque se ha distraído, cómo pronuncia cuando no usa el micrófono y si escribe bien los textos del taller.</p><p>Con la sesión de hoy es suficiente. Lo que falla vuelve a salir otro día. En Lengua e Inglés hay además un taller para escribir y hablar: es voluntario, y la app no corrige la ortografía, así que conviene que leáis juntos sus textos. En Programar guía a un robot con bloques y aprende a ordenar pasos, repetir, decidir y buscar errores. En Dinero lleva una tienda: compra, pone precios, da el cambio, ahorra y aprende a distinguir lo necesario del capricho y a reconocer engaños. Las dos son voluntarias y no cuentan para la sesión de hoy. Dentro de Friends Stars encontrará también créditos por lo que ha aprendido.</p></details>
      ${pruebaFamiliaHtml(p, nombre, curso)}
      ${cuentaHtml(cuentaAbierta)}
      <details ${ajustesAbiertos ? 'open' : ''}><summary>${icon('muscle')} Ajustes</summary><fieldset class="voz-n"><legend>${icon('speaker')} Cuánto lee la app en voz alta</legend>${NIVELES_VOZ.map(([n, t], i) => `<button data-voz="${i}" aria-pressed="${nivelVoz() === i}"><b>${n}</b><small>${t}</small></button>`).join('')}</fieldset><div class="row"><button id="toggle-text" aria-pressed="${ajuste('texto')}">Texto grande: ${ajuste('texto') ? 'sí' : 'no'}</button><button id="toggle-motion" aria-pressed="${ajuste('quieto')}">Menos movimiento: ${ajuste('quieto') ? 'sí' : 'no'}</button><button id="toggle-mic" aria-pressed="${localStorage.getItem('lp-micro') === '1'}">${icon('microphone')} Micrófono: ${localStorage.getItem('lp-micro') === '1' ? 'sí' : 'no'}</button>${localStorage.getItem('lp-micro') === '1' ? `<button id="probar-mic">${icon('headphone')} Probar el micrófono</button>` : ''}</div>
      <p class="nota">En 1.º y 2.º viene puesto «Lo justo». Se cambia para cada jugador. Las voces son grabaciones hechas por ordenador y van dentro de la app: no se envía nada.</p><p class="nota">El micrófono entiende lo que dice en inglés y le marca qué palabra repetir; en español, se graba y se oye. Todo pasa dentro del móvil: la voz no se guarda ni se envía. La primera vez se descargan unos 40 MB. Con «Probar el micrófono» se ve si le entiende bien. Activarlo vuelve a pedir el código de adultos.</p></details>
      <details><summary>${icon('lock')} Datos y copia de seguridad</summary><p>Sin cuenta de familia, el progreso vive solo en este navegador. También puedes guardar una copia y abrirla en otro móvil.</p><div class="row"><button id="export-progress">${icon('export')} Guardar copia de ${nombre}</button><label class="import-label">${icon('import')} Abrir una copia<input id="import-progress" type="file" accept="application/json" hidden></label><button id="delete-progress">${icon('trash')} Borrar datos de ${nombre}</button></div><p class="nota">Abrir una copia y borrar vuelven a pedir el código de adultos. </p></details>
      <p class="row"><button id="share-app">${icon('share')} Compartir con otra familia</button></p><p><a href="privacidad.html">Privacidad y seguridad para familias</a> · <a href="terminos.html">Condiciones de uso</a></p></section>
    <footer><p>Sin publicidad. La cuenta es opcional: sin ella, el progreso se guarda solo en este navegador.</p><p class="version">Learn and Play v${APP_VERSION}</p><p>Arte: Fluent Emoji de Microsoft (MIT), sprites de Kenney (CC0) y dibujos propios · <a href="creditos.html">Créditos y licencias</a></p></footer>`;
}
const PARTES = { home: hoyHtml, learn: c => materia ? materiaHtml(c) : aprenderHtml(c), games: jugarHtml, yo: c => panelHtml(c.p, c.nombre, pestana, c.themes.flatMap(t => t.words)), family: familiaHtml };
// Lo que se dice al llegar a cada sitio
const VISTAS = {
  home: (p, paso) => ['Hoy.', paso.t], games: p => ['Jugar.', ...(minutos(p) > 0 ? [`${textoFs(p)} de`, ['Friends Stars.', 'en-GB']] : ['Elige un juego.'])], yo: () => pestana === 'casa' ? ['Esta es tu casa.'] : [`${PESTANAS.find(x => x[0] === pestana)[2]}.`], family: () => [],
  learn: () => !materia ? ['Este es el valle. Toca un lugar para aprender.'] : materia === CALLE ? ['Calle de los talleres. Elige uno.'] : materia === 'ingles' ? [`${ZONAS.find(z => z[0] === zona)[2]}.`] : [`${JUEGAS[materia][3]}. Toca Empezar.`],
};
let temas = null, encendido = ''; // lo que se acaba de encender en el valle, para decirlo

// Los diplomas que se completan fuera de una lección (la misión de inglés, los ejercicios entre partidas) se apuntan al volver
const diplomasNuevos = p => { const D = learnState(p).dom; return Object.keys(D).flatMap(m => anotaDiplomas(p, D, m)).length; };

async function home() {
  const themes = temas = temas || await Promise.all(Object.keys(DIBUJO).map(loadTheme));
  const p = load(), jugadores = perfiles(), yo = jugadores.find(x => x.id === perfilActual()), nombre = yo.nombre, personaje = personajeDe(p);
  if (diplomasNuevos(p)) save(p);
  const paso = siguientePaso(p), nuevas = medallas(p).filter(m => m.nueva).length + cosasNuevas(p).length, ganadas = medallas(p).reduce((s, m) => s + m.rango, 0);
  const luces = view === 'home' || (view === 'learn' && !materia) ? lucesNuevas(p) : {};
  encendido = fraseLuces(luces);
  app.innerHTML = `
    <div class="topbar"><button id="jugador" aria-label="${nombre}. Cambiar de jugador">${characterArt(personaje, 'mini')}<b>${nombre}</b><i>▼</i></button><span title="Estrellas">${icon('star','art-icon','Estrellas')} ${p.stars}</span><span class="t-medallas" title="Medallas">${icon('medal','art-icon','Medallas')} ${ganadas}</span><span title="Minutos de premio">${icon('stopwatch','art-icon','Minutos de premio')} ${guardados(p)}</span><button id="familia" class="${view === 'family' ? 'active' : ''}" aria-label="Familia, para los mayores">${icon('family')}<small>Familia</small></button></div>
    ${PARTES[view]({ p, themes, jugadores, yo, nombre, personaje, paso, nuevas, luces })}
    <nav class="bottom-nav" aria-label="Navegación principal">${NAV.map(([id,ic,label])=>`<button data-nav="${id}" class="${view===id?'active':''}" ${view===id?'aria-current="page"':''}><span>${icon(ic)}</span>${label}${id==='yo'&&nuevas?`<i class="punto" aria-label="${nuevas} por recoger">${nuevas}</i>`:''}</button>`).join('')}</nav>`;
  if (view !== 'family') ponVoz(app);
  if (encendido) { sfx('win'); avisa([encendido, view === 'home' && paso.t], JUSTO); }
  const en = (s, f) => app.querySelectorAll(s).forEach(b => { b.onclick = e => { e.preventDefault(); f(b); }; });
  const cambia = () => { curso = cursoActual(); age = ageOf(curso); home(); };
  // Va a una pestaña desde el principio y dice dónde está
  const ve = (v, m = '') => { ajustesAbiertos = limiteAbierto = lineaAbierta = cuentaAbierta = false; view = v; materia = m; home().then(() => { window.scrollTo({ top: 0 }); if (!encendido) avisa(VISTAS[v](load(), siguientePaso(load())), v === 'home' ? JUSTO : undefined); }); };
  irAlPlan = () => ve('home');
  // Vuelve a pintar lo mismo sin mover la página, y deja el foco donde estaba
  const repinta = foco => { const y = window.scrollY; return home().then(() => { window.scrollTo(0, y); const b = app.querySelector(foco); if (b) b.focus({ preventScroll: true }); }); };
  const vuelve = () => home().then(() => window.scrollTo({ top: 0 }));
  // Familia se abre con el código de adultos. Si aún no hay, ahí mismo se crea y se entra
  const familia = async () => { if (view === 'family') return ve('home'); if (await window.LPPadres.pedir('Para ver el progreso y cambiar el curso o los ajustes.')) ve('family'); };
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
    if (a === 'calle') return ve('learn', CALLE);
    if (a === 'taller') return tallerGame(app, vuelve, b, curso);
    if (a === 'camino') { zona = b === 'ingles' ? 'viaje' : 'camino'; return ve('learn', b); }
    if (a === 'stories') { zona = 'cuentos'; return ve('learn', 'ingles'); }
    if (a === 'copa') return copaScreen(app, LAUNCH, vuelve);
    if (a === 'ajedrez') return ajedrez(app, vuelve);
    if (a === 'programar') return robotGame(app, vuelve, curso);
    if (a === 'dinero') return tiendaGame(app, vuelve, curso);
    if (a === 'enigmas') return enigmasGame(app, vuelve, curso);
    if (a === 'internet') return internetGame(app, vuelve, curso);
    if (a === 'inventos') return inventosGame(app, vuelve, curso);
    if (a === 'damas') return damas(app, vuelve);
    if (a === 'logros') { pestana = 'medallas'; return ve('yo'); }
    ve(a === 'reward' ? 'games' : a);
  };
  ponSiguiente(() => { const s = siguientePaso(load()); return { b: s.b, ir: () => ir(s.ir) }; });
  app.querySelector('#jugador').onclick = () => quienJuega(app, () => { view = 'home'; materia = ''; pestana = 'casa'; cambia(); }, home);
  app.querySelector('#familia').onclick = familia;
  en('[data-nav]', b => { if (b.dataset.nav === 'yo') pestana = 'casa'; ve(b.dataset.nav); });
  if (view === 'yo') return panelActivo(app, { ir, materia: s => ir('camino:' + s), pinta: home, editar: () => ficha(app, yo.id, cambia, home, { conCurso: false }), pestana: t => { pestana = t; ve('yo'); } });
  en('[data-ir]', b => ir(b.dataset.ir));
  if (view === 'home') app.querySelector('#oir-paso').onclick = () => decir([paraVoz(paso.t)]);
  if (view === 'games') en('[data-juego]', b => { [...PENSAR, ...ACCION].find(j => j[0] === b.dataset.juego)[1](app, home); });
  if (view === 'learn' && materia && materia !== CALLE) {
    caminoActivo(app, materia, curso, nivel => leccion(materia, nivel));
    en('[data-zona]', b => { zona = b.dataset.zona; home().then(() => { const t = app.querySelector(`[data-zona=${zona}]`); if (t) t.focus({ preventScroll: true }); avisa(VISTAS.learn()); }); });
    en('[data-tema]', b => temaGame(app, themes.find(t => t.theme === b.dataset.tema), home, age, curso));
    en('[data-story]', b => { storyGame(app, home, b.dataset.story); window.scrollTo({ top: 0 }); });
    en('[data-cap]', b => ir('capitulo:' + b.dataset.cap));
    en('#phonics', () => { phonicsGame(app, home); window.scrollTo({ top: 0 }); });
    app.querySelectorAll('[data-mas]').forEach(d => { d.ontoggle = () => { d.open ? abiertos.add(d.dataset.mas) : abiertos.delete(d.dataset.mas); }; });
  }
  if (view !== 'family') nube.alLlegar(enMenu).then(r => { if (r && r.cambia && enMenu()) cambia(); });
  if (view === 'family') familiaActiva({ themes, jugadores, yo, nombre, cambia, repinta });
}

function familiaActiva({ themes, jugadores, yo, nombre, cambia, repinta }) {
  cuentaActiva(app, { recien, adulto: t => window.LPPadres.pedir(t), cambia: t => { cuentaAbierta = true; curso = cursoActual(); age = ageOf(curso); home().then(() => { const m = app.querySelector('#cta-msg'); if (m) { m.textContent = t; m.classList.add('ok'); m.scrollIntoView({ block: 'center' }); } }); } });
  recien = false;
  const $ = s => app.querySelector(s), clave = 'learn-and-play-progress' + (yo.id && '-' + yo.id), adulto = t => window.LPPadres.pedir(t);
  app.querySelectorAll('[data-hijo]').forEach(b => { b.onclick = () => { elegirPerfil(b.dataset.hijo); cambia(); }; });
  $('#hijo-mas').onclick = () => ficha(app, yo.id, cambia, home, { conCurso: false });
  const otro = $('#hijo-otro'); if (otro) otro.onclick = () => ficha(app, jugadores.find(x => !x.usado && x.id !== yo.id).id, cambia, home);
  app.querySelectorAll('[data-curso]').forEach(b => { b.onclick = () => { guardarCurso(b.dataset.curso); cambia(); }; });
  app.querySelectorAll('[data-limite]').forEach(b => { b.onclick = () => { const p = load(); ponLimite(p, +b.dataset.limite); save(p); limiteAbierto = true; repinta(`[data-limite="${b.dataset.limite}"]`); }; });
  const linea = (modo, foco, t) => { const p = load(); if (!ponEnLinea(p, $('#alias').value, modo)) { $('#linea-msg').textContent = 'Escribe antes un alias.'; return $('#alias').focus(); } save(p); lineaAbierta = true; repinta(foco).then(() => { const m = $('#linea-msg'); if (m) m.textContent = t; }); };
  app.querySelectorAll('[data-linea]').forEach(b => { b.onclick = () => linea(b.dataset.linea, `[data-linea="${b.dataset.linea}"]`, 'Guardado.'); });
  $('#alias-ok').onclick = () => linea(undefined, '#alias-ok', 'Alias guardado.');
  const cambiaAjuste = (k, b) => { localStorage.setItem('lp-' + k, ajuste(k) ? '0' : '1'); pintaAjustes(); repintaCon(b); };
  // Al cambiar un ajuste se vuelve a pintar todo: que siga abierto el mismo apartado
  const repintaCon = id => { ajustesAbiertos = true; repinta(id); };
  $('#toggle-motion').onclick = () => cambiaAjuste('quieto', '#toggle-motion');
  $('#toggle-text').onclick = () => cambiaAjuste('texto', '#toggle-text');
  app.querySelectorAll('[data-voz]').forEach(b => { b.onclick = () => { ponNivelVoz(b.dataset.voz); repintaCon(`[data-voz="${b.dataset.voz}"]`); decir([`${NIVELES_VOZ[b.dataset.voz][0]}.`, NIVELES_VOZ[b.dataset.voz][1]]); }; });
  $('#toggle-mic').onclick = async () => {
    if (localStorage.getItem('lp-micro') === '1') localStorage.removeItem('lp-micro');
    else if (await adulto('Vas a activar el micrófono para practicar la pronunciación. La voz se entiende dentro del móvil: no se guarda ni se envía. La primera vez se descargan unos 40 MB, mejor con wifi.')) localStorage.setItem('lp-micro', '1');
    else return;
    repintaCon('#toggle-mic');
  };
  if ($('#probar-mic')) $('#probar-mic').onclick = () => probarMicro(app, () => repintaCon('#probar-mic'));
  app.querySelectorAll('[data-prueba]').forEach(b => { b.onclick = () => prueba(b.dataset.prueba, true); });
  $('#print-sheet').onclick = () => fichaImprimir(app, themes.flatMap(t => t.words), home);
  $('#share-app').onclick = async () => {
    const data = { title: 'Learn and Play', text: 'Inglés, Matemáticas, Lengua, Naturaleza y Sociales para niños, gratis y sin publicidad. El juego es el premio por aprender.', url: location.href.split('#')[0] };
    try { if (navigator.share) await navigator.share(data); else { await navigator.clipboard.writeText(data.url); alert('Enlace copiado'); } } catch {}
  };
  $('#export-progress').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([localStorage.getItem(clave) || '{}'], { type: 'application/json' })); a.download = 'learn-and-play-progreso.json'; a.click(); };
  $('#import-progress').onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    f.text().then(async t => { const copia = parseProgress(t); if (await adulto(`Vas a cambiar el progreso de ${nombre} por el de la copia.`)) { if (!('limiteFs' in copia) && load().limiteFs) copia.limiteFs = load().limiteFs; if (!('online' in copia) && load().online) Object.assign(copia, { online: load().online, alias: load().alias }); save(copia); nube.reemplazado(yo.id); borraPausas(); home(); } }).catch(() => alert('Archivo no válido'));
    e.target.value = '';
  };
  $('#delete-progress').onclick = async () => { if (await adulto(`Vas a borrar las estrellas, medallas y trofeos de ${nombre}${nube.activada() ? ', también de la cuenta y de los demás dispositivos' : ''}. No se puede deshacer.`)) { nube.borrado(yo.id); localStorage.removeItem(clave); borraPausas(); home(); } };
}
const enMenu = () => !!app.querySelector('.bottom-nav');
let ajustesAbiertos = false, limiteAbierto = false, lineaAbierta = false, cuentaAbierta = false, recien = false; // apartados que siguen abiertos al volver a pintar
// Si el móvil se queda un rato con Familia abierta, al volver se cierra
let desde = 0;
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { desde = Date.now(); return; }
  if (desde && view === 'family' && Date.now() - desde > 300000) { view = 'home'; if (app.querySelector('.parents')) home(); }
});

// Ajustes del dispositivo: se recuerdan al volver a abrir la app
function pintaAjustes() { document.body.classList.toggle('big-text', ajuste('texto')); document.body.classList.toggle('reduce-motion', ajuste('quieto')); }

// Primera vez: apodo y curso. Con varios jugadores se pregunta quién juega, una vez por visita.
pintaAjustes();
const vuelve = await nube.vuelta().catch(() => null); // de Google o de un correo: se sigue en Familia, donde estaba el adulto
if (vuelve && (vuelve.mia || nube.pideClave())) { view = 'family'; cuentaAbierta = recien = true; sessionStorage.setItem('lp-quien', '1'); }
addEventListener('online', () => { if (enMenu() && view !== 'family') home(); });
const usados = perfiles().filter(x => x.usado).length, arranca = () => { sessionStorage.setItem('lp-quien', '1'); curso = cursoActual(); age = ageOf(curso); home(); };
if (!usados) ficha(app, perfilActual(), arranca, null, { bienvenida: true });
else if (usados > 1 && sessionStorage.getItem('lp-quien') !== '1') quienJuega(app, arranca);
else arranca();
