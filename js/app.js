import { load, save, cursoActual, guardarCurso, masteryStats, parseProgress, localDay, semana, perfiles, perfilActual, elegirPerfil, planHoy, PREMIO_PLAN, tiempoFs } from './progress.js';
import { sessionGame } from './session.js';
import { characterArt } from './characters.js';
import { panelHtml, panelActivo, quienJuega, ficha, personajeDe, CURSOS } from './panel.js';
import { medallas, MATERIAS, lecciones } from './logros.js';
import { decir, paraVoz } from './speech.js';
import { nivelVoz, ponNivelVoz, NIVELES_VOZ, ponVoz, avisa } from './voz.js';
import { fichaImprimir } from './ficha-imprimir.js';
import { storyGame, phonicsGame } from './stories.js';
import { zonaHtml, pestanasIngles, ZONAS } from './zona-ingles.js';
import { temaGame } from './games/mezcla.js';
import { inglesGame, mathsGame, lenguaGame, naturaGame, socialesGame, repasoGame, learnState, startLevel, TEMARIO } from './subjects.js';
import { tallerGame } from './taller.js';
import { copaScreen } from './copa.js';
import { caminoHtml, caminoActivo, familyReport, consejo } from './camino.js';
import { semanaHtml, limiteHtml, ponLimite, enLineaHtml, ponEnLinea } from './familia.js';
import { pausas, borraPausas } from './pausa.js';
import * as nube from './nube.js';
import { cuentaHtml, cuentaActiva } from './cuenta.js';
import { icon } from './art.js';
import { fruitSlice, bubbles, emojiMemory, simon, cutRope, ballSort, game2048, penalties, hillMoto, traffic, bridgeRace } from './fun.js?v=4.0.0';
import { damas } from './damas-juego.js';
import { ajedrez } from './ajedrez-juego.js';
import { robotGame } from './robot-juego.js';
import { tiendaGame } from './tienda-juego.js';
import { enigmasGame } from './enigmas-juego.js';
import { internetGame } from './internet-juego.js';
import { inventosGame } from './inventos-juego.js';

const APP_VERSION = '4.0.0';
const app = document.getElementById('app');
const DIBUJO = { // tema de palabras: su icono
  animals: 'lion', food: 'pizza', heroes: 'hero', family: 'family', school: 'school', colors: 'rainbow', body: 'muscle',
  weather: 'sun', house: 'home', transport: 'train', clothes: 'shirt', jobs: 'teacher', sports: 'soccer', nature: 'tree',
  city: 'city', time: 'calendar', farm: 'cow', space: 'rocket', feelings: 'happy', music: 'guitar', sea: 'dolphin',
  christmas: 'christmas', actions: 'run', opposites: 'opposites', life: 'seedling',
};
const ageOf = c => +c <= 2 ? '7-8' : +c <= 4 ? '9-10' : '11-12'; // los juegos usan 3 tramos
let curso = cursoActual();
let age = ageOf(curso);
// Dónde está el niño: pestaña (home, learn, games, yo) o la zona de familia; materia abierta en Aprender y parte de Inglés
let irAlPlan = () => {};
addEventListener('lp-plan', () => irAlPlan()); // desde las preguntas entre partidas
let view = 'home', materia = '', zona = 'camino', pestana = 'sabe';
const abiertos = new Set(); // los «Ver más» que se han dejado abiertos

const ajuste = k => localStorage.getItem('lp-' + k) === '1';

async function loadTheme(name) {
  const res = await fetch(`data/${name}.json`);
  return res.json();
}

// clave: [nombre corto, juego, icono, nombre completo, color]
const JUEGAS = {
  ingles: ['Inglés', inglesGame, 'letters', 'Inglés', 'blue'], maths: ['Mates', mathsGame, 'numbers', 'Mates', 'green'],
  lengua: ['Lengua', lenguaGame, 'books', 'Lengua', 'orange'],
  natura: ['Naturaleza', naturaGame, 'seedling', 'Ciencias de la Naturaleza', 'teal'], sociales: ['Sociales', socialesGame, 'globe', 'Ciencias Sociales', 'purple'],
};
// [clave, juego, dibujo, nombre, qué se hace, color]
const PENSAR = [
  ['programar', (el, back) => robotGame(el, back, curso), 'robot', 'El robot Tuerca', 'Programa su camino', 'teal'],
  ['dinero', (el, back) => tiendaGame(el, back, curso), 'tienda', 'Mi tienda', 'Compra, vende y ahorra', 'orange'],
  ['enigmas', (el, back) => enigmasGame(el, back, curso), 'enigmas', 'La mansión de los enigmas', 'Pistas, luces y misterios', 'purple'],
  ['internet', (el, back) => internetGame(el, back, curso), 'escudo', 'Escudo en la red', 'Que no te líe el mapache', 'blue'],
  ['inventos', (el, back) => inventosGame(el, back, curso), 'toolbox', 'Taller de inventos', 'Monta máquinas y pruébalas', 'orange'],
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

// Una lección a medias, por su nombre: 'mision', 'repaso', 'maths' o 'maths:3'
const nombrePausa = id => id === 'mision' ? 'la misión de inglés' : id === 'repaso' ? 'el repaso' : `la lección de ${JUEGAS[id.split(':')[0]][0]}`;
// Un solo botón grande en Hoy con lo que toca ahora: lo que dejó a medias, los pasos del plan (repaso si toca, misión y lección) y, después, jugar
function siguientePaso(p) {
  const plan = planHoy(p), m = minutos(p), media = !plan.hecho && pausas()[0];
  if (media) return { t: `Dejaste a medias ${nombrePausa(media.id)}. ¿Seguimos?`, b: '▶ Seguir', ir: 'sigue:' + media.id };
  if (!plan.repaso && !plan.hecho) return { t: 'Primero, un repaso corto. ¿Te acuerdas?', b: '▶ Empezar repaso', ir: 'repaso' };
  if (!plan.mision) return { t: plan.leccion ? '¡Lección hecha! Ahora, la misión de inglés.' : 'Hoy te espera una misión de inglés.', b: '▶ Empezar misión', ir: 'mision' };
  if (!plan.leccion) { const s = [...MATERIAS.slice(1), MATERIAS[0]].sort((a, b) => lecciones(p, a) - lecciones(p, b))[0]; return { t: `¡Misión hecha! Ahora, una lección de ${JUEGAS[s][0]}.`, b: '▶ Empezar lección', ir: 'materia:' + s }; }
  if (m > 0 && p.lastFsDay !== localDay()) return { t: `¡Plan de hoy hecho! Tienes ${min(m)} de Friends Stars.`, b: '▶ Ver mi premio', ir: 'reward' };
  return { t: '¡Plan de hoy hecho! Ahora, a jugar.', b: '▶ Jugar', ir: 'games' };
}

// ---------- Las cuatro pestañas ----------
const NAV = [['home', 'home', 'Hoy'], ['learn', 'rocket', 'Aprender'], ['games', 'game', 'Jugar'], ['yo', 'medal', 'Yo']];

function hoyHtml({ p, yo, nombre, personaje, paso, nuevas }) {
  const plan = planHoy(p), m = minutos(p);
  const linea = (n, hecho, ir, t, d) => `<li><button class="paso-b ${hecho ? 'hecho' : ''}" data-ir="${ir}"><i>${hecho ? icon('check', 'art-icon', 'Hecho') : n}</i><span><b>${t}</b><small>${d}</small></span></button></li>`;
  const pasos = [plan.conRepaso && [plan.repaso, 'repaso', 'Repasar', plan.repaso ? '¡Hecho!' : 'Lo que toca recordar'], [plan.mision, 'mision', 'Misión de inglés', plan.mision ? '¡Hecha!' : 'Escucha y elige'], [plan.leccion, 'learn', 'Una lección', plan.leccion ? '¡Hecha!' : 'Elige una materia'], [false, 'games', 'Jugar', m > 0 ? `Tienes ${min(m)} de Friends Stars` : 'Elige un juego']].filter(Boolean);
  const media = plan.hecho && pausas()[0]; // con el plan hecho no manda, pero se puede seguir
  const dias = semana(p), hechos = dias.filter(d => d[1]).length;
  return `<header class="hero saludo">
      <div class="hero-copy"><h1>${yo.conNombre ? `¡Hola, ${nombre}!` : '¡Hola!'}</h1><p class="paso">${paso.t} <button id="oir-paso" aria-label="Escuchar">${icon('speaker')}</button></p><button class="play-big" data-ir="${paso.ir}">${paso.b}</button></div>
      <div class="hero-scene"><span class="cloud c1"></span><span class="cloud c2"></span>${characterArt(personaje, 'hero-art')}</div>
    </header>
    <section class="plan-hoy"><h2>${icon('target')} Plan de hoy</h2><ol class="${plan.conRepaso ? 'cuatro' : ''}">
      ${pasos.map((x, i) => linea(i + 1, ...x)).join('')}
    </ol><p class="exchange">${plan.hecho ? '¡Plan de hoy hecho!' : `Haz ${plan.conRepaso ? 'los pasos 1, 2 y 3' : 'los pasos 1 y 2'} y gana ${PREMIO_PLAN} ${icon('star')}`}</p>
    <div class="semana"><b>Esta semana: ${hechos} ${hechos === 1 ? 'día' : 'días'}</b><ol aria-hidden="true">${dias.map(([l, si, hoy]) => `<li class="${si ? 'si' : ''}${hoy ? ' hoy' : ''}">${si ? icon('check') : ''}<small>${l}</small></li>`).join('')}</ol></div></section>
    ${media ? `<button data-ir="sigue:${media.id}" class="aviso-logros">${icon('book')}<span><b>Dejaste a medias ${nombrePausa(media.id)}</b><small>Toca para seguir</small></span><em>▶</em></button>` : ''}
    ${nuevas ? `<button data-ir="logros" class="aviso-logros hay">${icon('gift')}<span><b>${nuevas === 1 ? '¡Tienes una medalla nueva!' : `¡Tienes ${nuevas} medallas nuevas!`}</b><small>Toca para recoger tu premio</small></span><em>▶</em></button>` : ''}`;
}

function aprenderHtml({ p }) {
  const L = learnState(p), medias = new Set(pausas().map(x => x.id));
  return `<section class="aprender"><div class="titulo"><h2>¿Qué quieres aprender?</h2></div><div class="materias-10">${MATERIAS.map(s => { const n = L.lvl[s] || startLevel(s, curso), [t, , ic, , color] = JUEGAS[s];
    return `<button class="materia ${color}" data-ir="camino:${s}">${icon(ic)}<b>${t}</b><small>${medias.has(s) ? 'A medias. Toca para seguir' : TEMARIO[s][n - 1].nombre}</small></button>`; }).join('')}<button class="materia robot" data-ir="programar">${icon('robot')}<b>Programar</b><small>Dale órdenes al robot Tuerca</small></button><button class="materia dinero" data-ir="dinero">${icon('tienda')}<b>Dinero</b><small>Lleva tu propia tienda</small></button><button class="materia enigmas" data-ir="enigmas">${icon('enigmas')}<b>Enigmas</b><small>Resuelve los misterios</small></button><button class="materia internet" data-ir="internet">${icon('escudo')}<b>Internet</b><small>Esquiva las trampas</small></button><button class="materia inventos" data-ir="inventos">${icon('toolbox')}<b>Inventos</b><small>Crea máquinas</small></button></div></section>`;
}
function materiaHtml({ p, themes }) {
  const [, , ic, t] = JUEGAS[materia], ingles = materia === 'ingles', enCamino = !ingles || zona === 'camino';
  return `<section class="camino"><div class="mat-cab"><button data-ir="learn" class="ghost">◀ Aprender</button><h2>${icon(ic)} ${t}</h2></div>${ingles ? pestanasIngles(zona) : ''}
    <div ${ingles ? 'role="tabpanel"' : ''}>${enCamino ? caminoHtml(p, curso, materia, materia === 'lengua' || ingles ? `<button class="fila-b" data-ir="taller:${materia}">${icon('pencil')}<span><b>Escribir y hablar</b><small>Dictados, textos y hablar en voz alta. Si te apetece</small></span><em>▶</em></button>` : '') : zonaHtml(zona, themes, curso, id => DIBUJO[id], abiertos)}</div></section>`;
}

// Lo que puede jugar hoy a Friends Stars
function textoFs(p) {
  const t = tiempoFs(p), m = minutos(p), g = guardados(p), queda = n => `${n === 1 ? 'Te queda' : 'Te quedan'} ${min(n)}`;
  if (t.tope) return `Por hoy ya está.${g ? ` ${queda(g)} para otro día` : ' Mañana, más'}`;
  return m > 0 ? `${queda(m)}${t.limite ? ' hoy' : ''}` : 'Acierta preguntas y gana minutos';
}
function jugarHtml({ p }) {
  const grupo = (t, d, l) => `<section class="grupo-j"><div class="titulo"><h2>${t}</h2><p>${d}</p></div><div class="juegos">${l.map(([id, , ic, n, que, color]) => `<button class="juego ${color}" data-juego="${id}">${icon(ic)}<b>${n}</b><small>${que}</small></button>`).join('')}</div></section>`;
  return `<section class="friends-stars"><div><h2>${icon('star')} Friends Stars</h2><p class="time-bank">${icon('stopwatch')} ${textoFs(p)}</p></div><a class="play-big" href="friends-stars/">▶ Jugar</a></section>
    <button data-ir="copa" class="copa-banner">${icon('trophy')} <b>Campeonatos</b><small>7 trofeos y 41 rivales</small></button>
    ${grupo('Pensar', 'Juegos para ir con calma.', PENSAR)}${grupo('Acción', 'Juegos para ser rápido.', ACCION)}
    <p class="hint">${planHoy(p).hecho ? 'Plan de hoy hecho: hoy juegas sin preguntas.' : 'Acaba el plan de hoy y juega sin preguntas.'}</p>`;
}

function familiaHtml({ p, yo, nombre, jugadores }) {
  return `<section class="parents"><div class="mat-cab"><button data-ir="home" class="ghost">◀ Salir</button><h2>${icon('family')} Familia</h2></div>
      <div class="hijos" role="group" aria-label="Elige de quién quieres ver el progreso">${jugadores.filter(x=>x.usado||x.id===yo.id).map(x=>`<button data-hijo="${x.id}" aria-pressed="${x.id===yo.id}">${characterArt(personajeDe(x.p, x.id ? 'captain' : undefined),'mini')} ${x.nombre}</button>`).join('')}<button id="hijo-mas">${icon('pencil')} Cambiar nombre</button>${jugadores.some(x=>!x.usado&&x.id!==yo.id)?'<button id="hijo-otro">+ Añadir otro niño o niña</button>':''}</div>
      ${semanaHtml(p, nombre, consejo(p, nombre))}
      ${limiteHtml(p, nombre, limiteAbierto)}
      ${enLineaHtml(p, nombre, lineaAbierta)}
      <details class="age-picker"><summary>${icon('school')} Curso de ${nombre}: <b>${curso}.º</b> <span>Cambiar</span></summary><div class="row">${CURSOS.map(([c, e]) => `<button class="age ${curso === c ? 'selected' : ''}" data-curso="${c}" aria-pressed="${curso === c}"><strong>${c}.º</strong><span>${e}</span></button>`).join('')}</div><p class="nota">Cada curso guarda su nivel: si vuelve a este, sigue donde estaba. Las estrellas y las medallas no cambian.</p></details>
      <details><summary>${icon('target')} ${nombre}, materia a materia</summary>${familyReport(p)}
      ${(() => { const m = masteryStats(), weak = Object.entries(p.mastery || {}).filter(([,m]) => m.level < 3).sort((a,b) => a[1].level - b[1].level).slice(0,6).map(([en]) => en); return `<p>Palabras de inglés: <strong>${m.mastered}</strong> ${m.mastered === 1 ? 'aprendida' : 'aprendidas'} de ${m.seen} vistas${m.porConfirmar ? ` · <strong>${m.porConfirmar}</strong> por confirmar` : ''} · <strong>${m.due}</strong> para repasar hoy</p>${weak.length ? `<p>Palabras a reforzar: <strong lang="en">${weak.join(', ')}</strong></p>` : ''}`; })()}
      <div class="row"><button id="print-sheet">${icon('printer')} Ficha para imprimir</button></div><p class="hint">Lleva lo que ${nombre} falló o le toca repasar, con soluciones.</p></details>
      <details ${p.sessions ? '' : 'open'}><summary>${icon('bulb')} Cómo funciona</summary><ol class="como"><li><b>Aprende.</b> El plan de cada día es un repaso corto si algo toca, una misión de inglés y una lección de la materia que elija. Son unos 10 minutos y, al completarlo, gana 10 estrellas. Puede parar cuando quiera con el botón de pausa: su sitio queda guardado tres días.</li><li><b>Recuerda.</b> Un tema está aprendido cuando acierta a la primera las 5 primeras preguntas u 8 de 10. La app lo vuelve a preguntar a los 2 días y después cada vez más tarde. Sube de nivel al aprender todos sus temas. Una palabra de inglés está aprendida cuando la acierta varias veces y en días distintos.</li><li><b>Gana.</b> Las estrellas muestran lo que practica y abren personajes: 1 por acierto a la primera, 2 si es de repaso y menos si repite un nivel ya pasado. Las medallas y los trofeos celebran metas grandes. Los minutos se gastan en Friends Stars, y los demás juegos no los gastan. Si queréis, podéis poner un límite al día.</li><li><b>Juega.</b> Con el plan de hoy hecho no hay más preguntas en todo el día. Si falta, salen dos cada cinco partidas; en ajedrez y damas, ninguna. Los juegos van sin cuentas ni preguntas: solo las llevan en su nivel experto, que se abre tras muchas partidas muy buenas y se puede apagar.</li></ol><p><b>Lo que la app no puede saber:</b> si alguien le ha ayudado, si tarda porque piensa o porque se ha distraído, cómo pronuncia cuando no usa el micrófono y si escribe bien los textos del taller.</p><p>Con el plan de hoy es suficiente. Lo que falla vuelve a salir otro día. En Lengua e Inglés hay además un taller para escribir y hablar: es voluntario, y la app no corrige la ortografía, así que conviene que leáis juntos sus textos. En Programar guía a un robot con bloques y aprende a ordenar pasos, repetir, decidir y buscar errores. En Dinero lleva una tienda: compra, pone precios, da el cambio, ahorra y aprende a distinguir lo necesario del capricho y a reconocer engaños. Las dos son voluntarias y no cuentan para el plan de hoy. Dentro de Friends Stars encontrará también créditos por lo que ha aprendido.</p></details>
      ${cuentaHtml(cuentaAbierta)}
      <details ${ajustesAbiertos ? 'open' : ''}><summary>${icon('muscle')} Ajustes</summary><fieldset class="voz-n"><legend>${icon('speaker')} Cuánto lee la app en voz alta</legend>${NIVELES_VOZ.map(([n, t], i) => `<button data-voz="${i}" aria-pressed="${nivelVoz() === i}"><b>${n}</b><small>${t}</small></button>`).join('')}</fieldset><div class="row"><button id="toggle-text" aria-pressed="${ajuste('texto')}">Texto grande: ${ajuste('texto') ? 'sí' : 'no'}</button><button id="toggle-motion" aria-pressed="${ajuste('quieto')}">Menos movimiento: ${ajuste('quieto') ? 'sí' : 'no'}</button><button id="toggle-mic" aria-pressed="${localStorage.getItem('lp-micro') === '1'}">${icon('microphone')} Micrófono: ${localStorage.getItem('lp-micro') === '1' ? 'sí' : 'no'}</button></div>
      <p class="nota">En 1.º y 2.º viene puesto «Lo justo». Se cambia para cada jugador. Las voces son grabaciones hechas por ordenador y van dentro de la app: no se envía nada.</p><p class="nota">El micrófono comprueba lo que dice en voz alta en inglés y, en el taller, también en español. Al usarlo, algunos navegadores envían la voz a un servicio externo para reconocerla. Activarlo vuelve a pedir el código de adultos.</p></details>
      <details><summary>${icon('lock')} Datos y copia de seguridad</summary><p>Sin cuenta de familia, el progreso vive solo en este navegador. También puedes guardar una copia y abrirla en otro móvil.</p><div class="row"><button id="export-progress">${icon('export')} Guardar copia de ${nombre}</button><label class="import-label">${icon('import')} Abrir una copia<input id="import-progress" type="file" accept="application/json" hidden></label><button id="delete-progress">${icon('trash')} Borrar datos de ${nombre}</button></div><p class="nota">Abrir una copia y borrar vuelven a pedir el código de adultos. </p></details>
      <p class="row"><button id="share-app">${icon('share')} Compartir con otra familia</button></p><p><a href="privacidad.html">Privacidad y seguridad para familias</a> · <a href="terminos.html">Condiciones de uso</a></p></section>
    <footer><p>Sin publicidad. La cuenta es opcional: sin ella, el progreso se guarda solo en este navegador.</p><p class="version">Learn and Play v${APP_VERSION}</p><p>Arte: Fluent Emoji de Microsoft (MIT), sprites de Kenney (CC0) y dibujos propios · <a href="creditos.html">Créditos y licencias</a></p></footer>`;
}
const PARTES = { home: hoyHtml, learn: c => materia ? materiaHtml(c) : aprenderHtml(c), games: jugarHtml, yo: c => panelHtml(c.p, c.nombre, pestana, c.themes.flatMap(t => t.words)), family: familiaHtml };
// Lo que se dice al llegar a cada sitio
const VISTAS = {
  home: (p, paso) => ['Hoy.', paso.t], games: p => ['Jugar.', ...(minutos(p) > 0 ? [`${textoFs(p)} de`, ['Friends Stars.', 'en-GB']] : ['Elige un juego.'])], yo: () => ['Yo. Aquí ves lo que ya sabes.'], family: () => [],
  learn: () => !materia ? ['Aprender. Elige una materia.'] : materia === 'ingles' && zona !== 'camino' ? [`${ZONAS.find(z => z[0] === zona)[2]}.`] : [`${JUEGAS[materia][3]}. Toca Empezar.`],
};
let temas = null;

async function home() {
  const themes = temas = temas || await Promise.all(Object.keys(DIBUJO).map(loadTheme));
  const p = load(), jugadores = perfiles(), yo = jugadores.find(x => x.id === perfilActual()), nombre = yo.nombre, personaje = personajeDe(p);
  const paso = siguientePaso(p), nuevas = medallas(p).filter(m => m.nueva).length, ganadas = medallas(p).reduce((s, m) => s + m.rango, 0);
  app.innerHTML = `
    <div class="topbar"><button id="jugador" aria-label="${nombre}. Cambiar de jugador">${characterArt(personaje, 'mini')}<b>${nombre}</b><i>▼</i></button><span title="Estrellas">${icon('star','art-icon','Estrellas')} ${p.stars}</span><span class="t-medallas" title="Medallas">${icon('medal','art-icon','Medallas')} ${ganadas}</span><span title="Minutos de premio">${icon('stopwatch','art-icon','Minutos de premio')} ${guardados(p)}</span><button id="familia" class="${view === 'family' ? 'active' : ''}" aria-label="Familia, para los mayores">${icon('family')}<small>Familia</small></button></div>
    ${PARTES[view]({ p, themes, jugadores, yo, nombre, personaje, paso, nuevas })}
    <nav class="bottom-nav" aria-label="Navegación principal">${NAV.map(([id,ic,label])=>`<button data-nav="${id}" class="${view===id?'active':''}" ${view===id?'aria-current="page"':''}><span>${icon(ic)}</span>${label}${id==='yo'&&nuevas?`<i class="punto" aria-label="${nuevas} por recoger">${nuevas}</i>`:''}</button>`).join('')}</nav>`;
  ponVoz(app);
  const en = (s, f) => app.querySelectorAll(s).forEach(b => { b.onclick = e => { e.preventDefault(); f(b); }; });
  const cambia = () => { curso = cursoActual(); age = ageOf(curso); home(); };
  // Va a una pestaña desde el principio y dice dónde está
  const ve = (v, m = '') => { ajustesAbiertos = limiteAbierto = lineaAbierta = cuentaAbierta = false; view = v; materia = m; home().then(() => { window.scrollTo({ top: 0 }); avisa(VISTAS[v](load(), siguientePaso(load()))); }); };
  irAlPlan = () => ve('home');
  // Vuelve a pintar lo mismo sin mover la página, y deja el foco donde estaba
  const repinta = foco => { const y = window.scrollY; return home().then(() => { window.scrollTo(0, y); const b = app.querySelector(foco); if (b) b.focus({ preventScroll: true }); }); };
  const vuelve = () => home().then(() => window.scrollTo({ top: 0 }));
  // Familia se abre con el código de adultos. Si aún no hay, ahí mismo se crea y se entra
  const familia = async () => { if (view === 'family') return ve('home'); if (await window.LPPadres.pedir('Para ver el progreso y cambiar el curso o los ajustes.')) ve('family'); };
  const leccion = (s, nivel) => { JUEGAS[s][1](app, vuelve, curso, nivel); window.scrollTo({ top: 0 }); };
  // Destinos de los botones «ir a…»
  const ir = d => {
    const [a, b, c] = d.split(':');
    if (a === 'sigue') return b === 'mision' || b === 'repaso' ? ir(b) : leccion(b, c ? +c : undefined);
    if (a === 'mision') { sessionGame(app, themes, vuelve, curso, b ? 'Volver a Inglés' : 'Volver a Hoy'); return window.scrollTo({ top: 0 }); }
    if (a === 'repaso') { repasoGame(app, vuelve, curso); return window.scrollTo({ top: 0 }); }
    if (a === 'materia') return leccion(b);
    if (a === 'taller') return tallerGame(app, vuelve, b, curso);
    if (a === 'camino') { zona = 'camino'; return ve('learn', b); }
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
  app.querySelector('#jugador').onclick = () => quienJuega(app, () => { view = 'home'; materia = ''; pestana = 'sabe'; cambia(); }, home);
  app.querySelector('#familia').onclick = familia;
  en('[data-nav]', b => { if (b.dataset.nav === 'yo') pestana = 'sabe'; ve(b.dataset.nav); });
  if (view === 'yo') return panelActivo(app, { ir, materia: s => ir('camino:' + s), pinta: home, editar: () => ficha(app, yo.id, cambia, home, { conCurso: false }), pestana: t => { pestana = t; repinta(`[data-pestana=${t}]`); } });
  en('[data-ir]', b => ir(b.dataset.ir));
  if (view === 'home') app.querySelector('#oir-paso').onclick = () => decir([paraVoz(paso.t)]);
  if (view === 'games') en('[data-juego]', b => { [...PENSAR, ...ACCION].find(j => j[0] === b.dataset.juego)[1](app, home); });
  if (view === 'learn' && materia) {
    caminoActivo(app, materia, curso, nivel => leccion(materia, nivel));
    en('[data-zona]', b => { zona = b.dataset.zona; home().then(() => { const t = app.querySelector(`[data-zona=${zona}]`); if (t) t.focus({ preventScroll: true }); avisa(VISTAS.learn()); }); });
    en('[data-tema]', b => temaGame(app, themes.find(t => t.theme === b.dataset.tema), home, age, curso));
    en('[data-story]', b => { storyGame(app, home, b.dataset.story); window.scrollTo({ top: 0 }); });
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
    else if (await adulto('Vas a activar el micrófono para practicar la pronunciación. Algunos navegadores envían la voz a un servicio externo para reconocerla.')) localStorage.setItem('lp-micro', '1');
    else return;
    repintaCon('#toggle-mic');
  };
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
