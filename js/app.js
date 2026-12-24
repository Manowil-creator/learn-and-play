import { listenGame } from './games/listen.js';
import { memoryGame } from './games/memory.js';
import { sentenceGame } from './games/sentence.js';
import { balloonsGame, catcherGame } from './games/arcade.js';
import { load, save, cursoActual, guardarCurso, masteryStats, parseProgress, localDay, rachaActual, perfiles, perfilActual, elegirPerfil } from './progress.js';
import { sessionGame } from './session.js';
import { characterArt } from './characters.js';
import { panelHtml, panelActivo, quienJuega, ficha, personajeDe, CURSOS, medallaSVG } from './panel.js';
import { medallas, siguientes, MATERIAS } from './logros.js';
import { learnState } from './subjects.js';
import { speak } from './speech.js';
import { storyGame, phonicsGame } from './stories.js';
import { inglesGame, mathsGame, lenguaGame, medioGame } from './subjects.js';
import { cursoTema } from './temario/ingles.js';
import { copaScreen } from './copa.js';
import { caminoScreen, familyReport, consejo } from './camino.js';
import { icon, wordArt } from './art.js';
import { fruitSlice, bubbles, emojiMemory, simon, cutRope, ballSort, game2048, penalties, hillMoto, traffic, bridgeRace } from './fun.js?v=3.19.0';
import { damas } from './damas-juego.js';
import { ajedrez } from './ajedrez-juego.js';

const APP_VERSION = '3.19.0';
const app = document.getElementById('app');
const THEMES = [
  { id: 'animals', icon: 'lion', color: 'green', mission: 'Safari de palabras' },
  { id: 'food', icon: 'pizza', color: 'orange', mission: 'Cocina mágica' },
  { id: 'heroes', icon: 'hero', color: 'purple', mission: 'Ciudad de héroes' },
  { id: 'family', icon: 'family', color: 'orange', mission: 'Mi familia' },
  { id: 'school', icon: 'school', color: 'green', mission: 'En el colegio' },
  { id: 'colors', icon: 'rainbow', color: 'purple', mission: 'Colores y números' },
  { id: 'body', icon: 'muscle', color: 'orange', mission: 'El cuerpo' },
  { id: 'weather', icon: 'sun', color: 'blue', mission: 'El tiempo' },
  { id: 'house', icon: 'home', color: 'green', mission: 'La casa' },
  { id: 'transport', icon: 'train', color: 'blue', mission: 'Transportes' },
  { id: 'clothes', icon: 'shirt', color: 'purple', mission: 'La ropa' },
  { id: 'jobs', icon: 'teacher', color: 'orange', mission: 'Profesiones' },
  { id: 'sports', icon: 'soccer', color: 'green', mission: 'Deportes' },
  { id: 'nature', icon: 'tree', color: 'green', mission: 'Naturaleza' },
  { id: 'city', icon: 'city', color: 'blue', mission: 'La ciudad' },
  { id: 'time', icon: 'calendar', color: 'purple', mission: 'Días y meses' },
  { id: 'farm', icon: 'cow', color: 'green', mission: 'La granja' },
  { id: 'space', icon: 'rocket', color: 'blue', mission: 'El espacio' },
  { id: 'feelings', icon: 'happy', color: 'orange', mission: 'Emociones' },
  { id: 'music', icon: 'guitar', color: 'purple', mission: 'Instrumentos' },
  { id: 'sea', icon: 'dolphin', color: 'blue', mission: 'El mar' },
  { id: 'christmas', icon: 'christmas', color: 'green', mission: 'Navidad' },
  { id: 'actions', icon: 'run', color: 'orange', mission: 'Verbos de acción' },
  { id: 'opposites', icon: 'opposites', color: 'purple', mission: 'Opuestos' },
  { id: 'life', icon: 'seedling', color: 'green', mission: 'The Three Life Processes' },
];
const ageOf = c => +c <= 2 ? '7-8' : +c <= 4 ? '9-10' : '11-12'; // los juegos y las sesiones de inglés usan 3 tramos
let curso = cursoActual();
let age = ageOf(curso);
let view = 'home', pestana = 'medallas';

const ajuste = k => localStorage.getItem('lp-' + k) === '1';

async function loadTheme(name) {
  const res = await fetch(`data/${name}.json`);
  return res.json();
}

// Temas de inglés: primero los del curso (y el anterior), luego los más fáciles y al final los que vienen después
function gruposTemas(themes) {
  const c = +curso, l = themes.map((t, i) => [t, i, cursoTema(t.words)]);
  return [[`Para ${c}.º`, l.filter(x => x[2] <= c && x[2] >= c - (c === 6 ? 2 : 1))], ['Para repasar', l.filter(x => x[2] < c - (c === 6 ? 2 : 1))], ['Para más adelante', l.filter(x => x[2] > c)]].filter(x => x[1].length);
}

const JUEGAS = { ingles: ['Inglés', inglesGame], maths: ['Mates', mathsGame], lengua: ['Lengua', lenguaGame], medio: ['Medio', medioGame] };
// Un solo botón grande en Inicio con lo que toca ahora: misión, lección de la materia menos practicada, premio o juegos
function siguientePaso(p) {
  const hoy = localDay(), min = Math.ceil(p.playMinutes || 0);
  if (p.lastSessionDay !== hoy) return { t: 'Hoy te espera una misión de inglés.', b: '▶ Empezar misión', ir: 'mision' };
  if (!(learnState(p).hist[hoy] > 0)) { const s = [...MATERIAS].sort((a, b) => (p.played[a] || 0) - (p.played[b] || 0))[0]; return { t: `¡Misión hecha! ¿Y una lección de ${JUEGAS[s][0]}?`, b: `▶ Lección de ${JUEGAS[s][0]}`, ir: 'materia:' + s }; }
  if (min > 0 && p.lastFsDay !== hoy) return { t: `¡Qué bien! Has ganado ${min} ${min === 1 ? 'minuto' : 'minutos'} de Friends Stars.`, b: '▶ Ver mi premio', ir: 'reward' };
  return { t: '¡Ya lo has hecho todo por hoy! Ahora, a jugar.', b: '▶ Ir a los juegos', ir: 'games' };
}
let temas = null;

async function home() {
  const p = load(), jugadores = perfiles(), yo = jugadores.find(x => x.id === perfilActual()), nombre = yo.nombre, personaje = personajeDe(p), hoy = localDay();
  const paso = siguientePaso(p), nuevas = medallas(p).filter(m => m.nueva).length, prox = siguientes(p, 1)[0], racha = rachaActual(p), hechoIngles = p.lastSessionDay === hoy, hechaLeccion = learnState(p).hist[hoy] > 0, hechoPremio = p.lastFsDay === hoy;
  const themes = temas = temas || await Promise.all(THEMES.map(t => loadTheme(t.id)));
  app.innerHTML = `
    <div class="topbar"><button id="jugador" aria-label="${nombre}. Cambiar de jugador">${characterArt(personaje, 'mini')}<b>${nombre}</b><i>▼</i></button><span title="Estrellas">${icon('star','art-icon','Estrellas')} ${p.stars}</span><span title="Días seguidos">${icon('fire','art-icon','Días seguidos')} ${racha}</span><span title="Minutos de premio">${icon('stopwatch','art-icon','Minutos de premio')} ${Math.ceil(p.playMinutes||0)}</span></div>
    <header data-view="home" class="hero saludo">
      <div class="hero-copy"><p class="eyebrow">Learn and Play</p><h1>${yo.conNombre ? `¡Hola, ${nombre}!` : '¡Hola!'}</h1><p class="paso">${paso.t} <button id="oir-paso" aria-label="Escuchar">${icon('speaker')}</button></p><button class="play-big" data-ir="${paso.ir}">${paso.b}</button></div>
      <div class="hero-scene"><span class="cloud c1"></span><span class="cloud c2"></span>${characterArt(personaje, 'hero-art')}<span class="speech">Let's play!</span></div>
    </header>
    <button data-view="home" data-ir="logros" class="aviso-logros ${nuevas ? 'hay' : ''}">${nuevas ? `${icon('gift')}<span><b>${nuevas === 1 ? '¡Tienes una medalla nueva!' : `¡Tienes ${nuevas} medallas nuevas!`}</b><small>Toca para recoger tu premio</small></span>` : prox ? `${medallaSVG(prox, prox.rango + 1)}<span><b>Tu próxima medalla: ${prox.n}</b><small>${prox.texto} · llevas ${prox.valor} de ${prox.meta}</small><span class="barra"><i style="width:${prox.pct}%"></i></span></span>` : `${icon('trophy')}<span><b>¡Tienes todas las medallas!</b></span>`}<em>▶</em></button>
    <section data-view="home" class="unified hoy"><h2>${icon('target')} Hoy</h2><div class="objective-grid">
      <button class="objective ${hechoIngles?'done':''}" id="start-session"><span>${icon(hechoIngles?'check':'rocket')}</span><strong>Misión de inglés</strong><small>${hechoIngles?'¡Hecha! Puedes repetir':'Escucha, elige y gana'}</small></button>
      <button class="objective ${hechaLeccion?'done':''}" data-ir="learn"><span>${icon(hechaLeccion?'check':'backpack')}</span><strong>Lección de tu curso</strong><small>${hechaLeccion?'¡Hecha! ¿Otra?':'Mates, Lengua, Medio…'}</small></button>
      <button class="objective ${hechoPremio?'done':''}" data-ir="reward"><span>${icon(hechoPremio?'check':'star')}</span><strong>Friends Stars</strong><small>${Math.ceil(p.playMinutes||0)} min de premio</small></button>
    </div><p class="exchange">${hechoIngles&&hechoPremio?`¡Día completo! +10 ${icon('star')}`:`Misión + Friends Stars en el mismo día = +10 ${icon('star')}`}</p></section>
    <section data-view="home" class="atajos" aria-label="Más cosas para hacer">${[['games','game','Juegos'],['copa','trophy','Campeonatos'],['stories','book','Historias'],['logros','medal','Mis logros']].map(([d,ic,t])=>`<button data-ir="${d}">${icon(ic)}<b>${t}</b></button>`).join('')}</section>
    <section data-view="reward" class="friends-stars"><div><p class="eyebrow">Tu premio por aprender</p><h2>${icon('star')} Friends Stars</h2><p>Este juego es tu premio. Cada respuesta que aciertas te da créditos y minutos para jugar.</p><p class="time-bank">${icon('stopwatch')} Te quedan ${Math.ceil(p.playMinutes||0)} minutos de premio</p></div><a class="play-big" href="friends-stars/">▶ Jugar a Friends Stars</a></section>
    <details data-view="learn" class="age-picker"><summary>${icon('school')} Estás en <b>${curso}.º</b> <span>Cambiar curso</span></summary><div class="row">${CURSOS.map(([c, e]) => `<button class="age ${curso === c ? 'selected' : ''}" data-curso="${c}"><strong>${c}.º</strong><span>${e}</span></button>`).join('')}</div></details>
    <section data-view="learn" class="subjects"><h2>${icon('backpack')} Lecciones de tu curso</h2><p>Preguntas de ${curso}.º. Cada curso tiene dos niveles por materia y los aciertos dan créditos y minutos de Friends Stars.</p><button id="path-open" class="copa-banner">${icon('map')} <b>Mi camino</b><small>Tus niveles, de 1.º a 6.º, en las cuatro materias</small></button>
    <div class="mission-grid">
      <article class="mission-card blue"><div class="mission-icon">${icon('letters','art-icon','Inglés')}</div><h3>Inglés</h3><p>Frases, diálogos y lecturas</p><button id="ingles">Jugar</button></article>
      <article class="mission-card green"><div class="mission-icon">${icon('numbers','art-icon','Matemáticas')}</div><h3>Matemáticas</h3><p>Cálculo, problemas y geometría</p><button id="maths">Jugar</button></article>
      <article class="mission-card orange"><div class="mission-icon">${icon('books','art-icon','Lengua')}</div><h3>Lengua</h3><p>Ortografía, gramática y lectura</p><button id="lengua">Jugar</button></article>
      <article class="mission-card purple"><div class="mission-icon">${icon('globe','art-icon','Medio')}</div><h3>Medio</h3><p>Naturaleza, mapas e historia</p><button id="medio">Jugar</button></article></div></section>
    <section data-view="learn" id="historias" class="reading-zone"><div><h2>${icon('book')} Historias y sonidos</h2><p>Lee cuentos cortos tocando cada palabra para escucharla, responde la pregunta final y practica sonidos del inglés como sh, ch y ee.</p></div><div class="row"><button id="stories">${icon('book')} Leer historias</button><button id="phonics">${icon('letters')} Sonidos</button></div></section>
    <section data-view="learn"><h2 class="section-title">${icon('map')} Palabras de inglés por temas</h2>${gruposTemas(themes).map(([titulo, lista]) => `<h3 class="grupo-temas">${titulo}</h3><div class="mission-grid">
      ${lista.map(([t, i]) => `<article class="mission-card ${THEMES[i].color}"><div class="mission-icon">${icon(THEMES[i].icon,'art-icon',t.title_es)}</div><h3>${t.title_es}</h3><p>${THEMES[i].mission}</p><div class="game-buttons">
        <button data-game="listen" data-theme="${t.theme}">${icon('headphone')} Escucha</button>
        <button data-game="memory" data-theme="${t.theme}">${icon('brain')} Memoria</button>
        <button data-game="sentence" data-theme="${t.theme}">${icon('pencil')} Frases</button>
        <button data-game="balloons" data-theme="${t.theme}">${icon('balloon')} Globos</button>
        <button data-game="catcher" data-theme="${t.theme}">${icon('joystick')} Arcade</button>
      </div></article>`).join('')}
    </div>`).join('')}</section>
    ${view === 'logros' ? panelHtml(p, nombre, pestana) : ''}
    <section data-view="games" class="subjects"><button id="copa-open" class="copa-banner">${icon('trophy')} <b>Campeonatos</b><small>7 trofeos y 41 rivales: copas, liga y torneo relámpago</small></button><h2>${icon('game')} Zona de juegos <span class="version">v${APP_VERSION} </span></h2><p>Juegos para divertirse y aprender: cada partida lleva retos de tu curso. Dan estrellas de héroe. Entre partida y partida, un ejercicio rápido.</p><div class="mission-grid">
      <article class="mission-card blue"><div class="mission-icon">${icon('ajedrez','art-icon','Ajedrez')}</div><h3>Ajedrez</h3><p>Aprende paso a paso, resuelve retos y gana a 5 rivales</p><button id="fun-ajedrez">Jugar</button></article>
      <article class="mission-card purple"><div class="mission-icon">${icon('damas','art-icon','Damas')}</div><h3>Damas</h3><p>Piensa, salta y corona. 5 rivales, lecciones y 2 jugadores</p><button id="fun-damas">Jugar</button></article>
      <article class="mission-card orange"><div class="mission-icon">${icon('bridge','art-icon','Carrera de puentes')}</div><h3>Carrera de puentes</h3><p>Acierta, gana fichas y cruza el río</p><button id="fun-bridge">Jugar</button></article>
      <article class="mission-card blue"><div class="mission-icon">${icon('watermelon','art-icon','Corta la fruta')}</div><h3>Corta la fruta</h3><p>Corta solo lo que pide el reto</p><button id="fun-fruit">Jugar</button></article>
      <article class="mission-card purple"><div class="mission-icon">${icon('brain','art-icon','Memoria de animales')}</div><h3>Memoria de animales</h3><p>Une dibujo y palabra, o cuenta y resultado</p><button id="fun-memory">Jugar</button></article>
      <article class="mission-card orange"><div class="mission-icon">${icon('music','art-icon','Simón dice')}</div><h3>Simón dice</h3><p>Repite los colores, también en inglés</p><button id="fun-simon">Jugar</button></article>
      <article class="mission-card green"><div class="mission-icon">${icon('candy','art-icon','Alimenta a la rana')}</div><h3>Alimenta a la rana</h3><p>Corta la cuerda y completa la palabra</p><button id="fun-rope">Jugar</button></article>
      <article class="mission-card blue"><div class="mission-icon">${icon('tube','art-icon','Ordena las bolas')}</div><h3>Ordena las bolas</h3><p>Junta las que valen lo mismo</p><button id="fun-sort">Jugar</button></article>
      <article class="mission-card purple"><div class="mission-icon">${icon('numbers','art-icon','2048')}</div><h3>2048</h3><p>Suma iguales y resuelve misiones</p><button id="fun-2048">Jugar</button></article>
      <article class="mission-card green"><div class="mission-icon">${icon('soccer','art-icon','Penaltis')}</div><h3>Penaltis</h3><p>Chuta a la respuesta y engaña al portero</p><button id="fun-penalties">Jugar</button></article>
      <article class="mission-card orange"><div class="mission-icon">${icon('moto','art-icon','Motocross')}</div><h3>Motocross</h3><p>Equilibrio, saltos y palabras en inglés</p><button id="fun-moto">Jugar</button></article>
      <article class="mission-card blue"><div class="mission-icon">${icon('car','art-icon','Esquiva el tráfico')}</div><h3>Esquiva el tráfico</h3><p>Elige el carril de la respuesta</p><button id="fun-traffic">Jugar</button></article>
      <article class="mission-card green"><div class="mission-icon">${icon('bubbles','art-icon','Burbujas')}</div><h3>Burbujas</h3><p>Explota la burbuja con la respuesta</p><button id="fun-bubbles">Jugar</button></article></div></section>
    <section data-view="learn" class="arcade-banner"><div><h2>${icon('joystick')} Zona Arcade</h2><p>Explota globos, atrapa palabras y gana puntos de héroe. Cada partida dura menos de un minuto.</p></div><div class="arcade-icons">${icon('balloon')} ${icon('star')} ${icon('hero')}</div></section>
    <section data-view="family" class="parents"><h2>${icon('family')} Para familias</h2>
      <div class="hijos" role="group" aria-label="Elige de quién quieres ver el progreso">${jugadores.filter(x=>x.usado||x.id===yo.id).map(x=>`<button data-hijo="${x.id}" aria-pressed="${x.id===yo.id}">${characterArt(personajeDe(x.p, x.id ? 'captain' : undefined),'mini')} ${x.nombre}</button>`).join('')}<button id="hijo-mas">${icon('pencil')} Cambiar nombre o curso</button>${jugadores.some(x=>!x.usado&&x.id!==yo.id)?'<button id="hijo-otro">+ Añadir otro niño o niña</button>':''}</div>
      ${consejo(p, nombre)}
      <details open><summary>${icon('target')} Cómo va ${nombre}</summary>${familyReport(p)}
      ${(() => { const m = masteryStats(), weak = Object.entries(p.mastery || {}).filter(([,m]) => m.level < 3).sort((a,b) => a[1].level - b[1].level).slice(0,6).map(([en]) => en); return `<p>Palabras de inglés: <strong>${m.mastered}</strong> aprendidas de ${m.seen} vistas · <strong>${m.due}</strong> para repasar hoy</p>${weak.length ? `<p>Palabras a reforzar: <strong lang="en">${weak.join(', ')}</strong></p>` : ''}`; })()}
      <div class="row"><button id="print-sheet">${icon('printer')} Ficha para imprimir</button></div></details>
      <details ${p.sessions ? '' : 'open'}><summary>${icon('bulb')} Cómo funciona</summary><ol class="como"><li><b>Aprende.</b> Cada día hay una misión de inglés y lecciones de Mates, Lengua, Medio e Inglés de su curso.</li><li><b>Gana.</b> Cada acierto a la primera da 1 estrella, 2 créditos y 1 minuto de premio. Las medallas dan más créditos.</li><li><b>Juega.</b> Los créditos y los minutos se gastan en Friends Stars. Los demás juegos no gastan minutos.</li></ol><p>Recomendamos 10-15 minutos de aprendizaje al día y una pausa entre partidas. Lo que falla vuelve a salir otro día.</p></details>
      <details><summary>${icon('muscle')} Ajustes</summary><div class="row"><button id="toggle-text" aria-pressed="${ajuste('texto')}">Texto grande: ${ajuste('texto') ? 'sí' : 'no'}</button><button id="toggle-motion" aria-pressed="${ajuste('quieto')}">Menos movimiento: ${ajuste('quieto') ? 'sí' : 'no'}</button><button id="toggle-mic" aria-pressed="${localStorage.getItem('lp-micro') === '1'}">${icon('microphone')} Micrófono: ${localStorage.getItem('lp-micro') === '1' ? 'sí' : 'no'}</button></div>
      <p class="nota">El micrófono comprueba la pronunciación en inglés. Al usarlo, algunos navegadores envían la voz a un servicio externo para reconocerla. Activarlo pide el código de adultos.</p></details>
      <details><summary>${icon('lock')} Datos y copia de seguridad</summary><p>Learn and Play no pide cuentas: el progreso vive solo en este navegador. Si cambias de móvil, guarda una copia y ábrela en el nuevo.</p><div class="row"><button id="export-progress">${icon('export')} Guardar copia de ${nombre}</button><label class="import-label">${icon('import')} Abrir una copia<input id="import-progress" type="file" accept="application/json" hidden></label><button id="delete-progress">${icon('trash')} Borrar datos de ${nombre}</button></div><p class="nota">Abrir una copia y borrar piden el código de adultos. El modo online y la cuenta de Friends Stars también.</p></details>
      <p class="row"><button id="share-app">${icon('share')} Compartir con otra familia</button></p><p><a href="privacidad.html">Privacidad y seguridad para familias</a> · <a href="terminos.html">Condiciones de uso</a></p></section>
    <nav class="bottom-nav" aria-label="Navegación principal">${[['home','home','Inicio'],['learn','rocket','Aprender'],['games','game','Juegos'],['logros','medal','Logros'],['reward','star','Premio'],['family','family','Familia']].map(([id,ic,label])=>`<button data-nav="${id}" class="${view===id?'active':''}" aria-current="${view===id}"><span>${icon(ic)}</span>${label}${id==='logros'&&nuevas?`<i class="punto" aria-label="${nuevas} por recoger">${nuevas}</i>`:''}</button>`).join('')}</nav>
    <footer data-view="family"><p>Sin cuentas ni publicidad: tu progreso se guarda solo en este navegador.</p><p class="version">Learn and Play v${APP_VERSION}</p><p>Arte: Fluent Emoji de Microsoft (MIT), sprites de Kenney (CC0) y dibujos propios · <a href="creditos.html">Créditos y licencias</a></p></footer>`;
  const cambia = () => { curso = cursoActual(); age = ageOf(curso); home(); };
  app.querySelector('#jugador').onclick = () => quienJuega(app, () => { view = 'home'; cambia(); }, home);
  app.querySelectorAll('[data-hijo]').forEach(b => b.onclick = () => { elegirPerfil(b.dataset.hijo); cambia(); });
  app.querySelector('#hijo-mas').onclick = () => ficha(app, yo.id, cambia, home);
  const otro = app.querySelector('#hijo-otro'); if (otro) otro.onclick = () => ficha(app, jugadores.find(x => !x.usado && x.id !== yo.id).id, cambia, home);
  app.querySelector('#oir-paso').onclick = () => speak(paso.t, 'es-ES');
  app.querySelectorAll('[data-view]').forEach(el=>{el.style.display = el.dataset.view===view ? '' : 'none';});
  app.querySelectorAll('[data-nav]').forEach(b=>b.onclick=()=>{view=b.dataset.nav;home();window.scrollTo({top:0});});
  app.querySelector('#ingles').onclick=()=>inglesGame(app,home,curso);
  app.querySelector('#maths').onclick=()=>mathsGame(app,home,curso);
  app.querySelector('#lengua').onclick=()=>lenguaGame(app,home,curso);
  app.querySelector('#medio').onclick=()=>medioGame(app,home,curso);
  const openPath=(s='ingles')=>caminoScreen(app,home,curso,s,(s2,l)=>({ingles:inglesGame,maths:mathsGame,lengua:lenguaGame,medio:medioGame}[s2])(app,()=>openPath(s2),curso,l));
  app.querySelector('#path-open').onclick=()=>openPath();
  const backGames=()=>{view='games';home();};
  const mision = () => { sessionGame(app, themes, home, curso); window.scrollTo({ top: 0 }); };
  // Destinos de los botones «ir a…» de Inicio y del panel
  const ir = d => {
    const [a, b] = d.split(':');
    if (a === 'mision') return mision();
    if (a === 'materia') return JUEGAS[b][1](app, home, curso);
    if (a === 'copa') return copaScreen(app, LAUNCH, home);
    if (a === 'ajedrez') return ajedrez(app, home);
    if (a === 'damas') return damas(app, home);
    if (a === 'stories') return storyGame(app, home);
    view = a; home(); window.scrollTo({ top: 0 });
  };
  if (view === 'logros') panelActivo(app, { ir, materia: s => openPath(s), pinta: home, editar: () => ficha(app, yo.id, cambia, home), pestana: t => { pestana = t; const y = window.scrollY; home().then(() => { window.scrollTo(0, y); app.querySelector(`[data-pestana=${t}]`).focus({ preventScroll: true }); }); } });
  else app.querySelectorAll('[data-ir]').forEach(b => { b.onclick = () => ir(b.dataset.ir); });
  const LAUNCH={fruit:fruitSlice,bubbles,memory:emojiMemory,simon,rope:cutRope,sort:ballSort,g2048:game2048,penalties,moto:hillMoto,traffic,bridge:bridgeRace,damas};
  app.querySelector('#copa-open').onclick=()=>copaScreen(app,LAUNCH,backGames);
    app.querySelector('#fun-fruit').onclick=()=>fruitSlice(app,backGames);
  app.querySelector('#fun-ajedrez').onclick=()=>ajedrez(app,backGames);
  app.querySelector('#fun-damas').onclick=()=>damas(app,backGames);
  app.querySelector('#fun-bubbles').onclick=()=>bubbles(app,backGames);
  app.querySelector('#fun-memory').onclick=()=>emojiMemory(app,backGames);
  app.querySelector('#fun-simon').onclick=()=>simon(app,backGames);
  app.querySelector('#fun-rope').onclick=()=>cutRope(app,backGames);
  app.querySelector('#fun-sort').onclick=()=>ballSort(app,backGames);
  app.querySelector('#fun-2048').onclick=()=>game2048(app,backGames);
  app.querySelector('#fun-penalties').onclick=()=>penalties(app,backGames);
  app.querySelector('#fun-moto').onclick=()=>hillMoto(app,backGames);
  app.querySelector('#fun-traffic').onclick=()=>traffic(app,backGames);
  app.querySelector('#fun-bridge').onclick=()=>bridgeRace(app,backGames);
    app.querySelector('#stories').onclick=()=>storyGame(app,home);
  app.querySelector('#phonics').onclick=()=>phonicsGame(app,home);
  app.querySelector('#toggle-motion').onclick=()=>cambiaAjuste('quieto');
  app.querySelector('#toggle-mic').onclick=async()=>{if(localStorage.getItem('lp-micro')==='1')localStorage.removeItem('lp-micro');else if(await window.LPPadres.pedir('Vas a activar el micrófono para practicar la pronunciación. Algunos navegadores envían la voz a un servicio externo para reconocerla.'))localStorage.setItem('lp-micro','1');else return;home();};
  app.querySelector('#toggle-text').onclick=()=>cambiaAjuste('texto');
  app.querySelector('#print-sheet').onclick=async()=>{const all=themes.flatMap(t=>t.words);const w=window.open('','_blank');w.document.write(`<title>Ficha Learn and Play</title><h1>Learn and Play — Repaso de inglés</h1><p>Nombre: ____________ Fecha: ____________</p>${all.slice(0,24).map(x=>`<p style="font-size:20px">${wordArt(x)} <b>${x.en}</b> = ${x.es} · <i>${x.example}</i></p>`).join('')}<script>print()<\/script>`);w.document.close();};
  app.querySelector('#share-app').onclick=async()=>{const data={title:'Learn and Play',text:'Inglés, Matemáticas, Lengua y Medio para niños, sin cuentas ni publicidad. El juego es el premio por aprender.',url:location.href.split('#')[0]};try{if(navigator.share)await navigator.share(data);else{await navigator.clipboard.writeText(data.url);alert('Enlace copiado');}}catch{}};
  app.querySelector('#export-progress').onclick=()=>{const key='learn-and-play-progress'+(localStorage.getItem('learn-and-play-profile')?'-'+localStorage.getItem('learn-and-play-profile'):'');const blob=new Blob([localStorage.getItem(key)||'{}'],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='learn-and-play-progreso.json';a.click();};
  app.querySelector('#import-progress').onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(async t=>{const copia=parseProgress(t);if(await window.LPPadres.pedir(`Vas a cambiar el progreso de ${nombre} por el de la copia.`)){save(copia);home();}}).catch(()=>alert('Archivo no válido'));e.target.value='';};
  app.querySelector('#delete-progress').onclick=async()=>{if(await window.LPPadres.pedir(`Vas a borrar las estrellas, medallas y trofeos de ${nombre}. No se puede deshacer.`)){const key='learn-and-play-progress'+(localStorage.getItem('learn-and-play-profile')?'-'+localStorage.getItem('learn-and-play-profile'):'');localStorage.removeItem(key);home();}};
  app.querySelector('#start-session').onclick = mision;
  app.querySelectorAll('[data-curso]').forEach(b => b.onclick = () => { curso = b.dataset.curso; age = ageOf(curso); guardarCurso(curso); localStorage.setItem('learn-and-play-age', age); home(); });
  app.querySelectorAll('button[data-game]').forEach(b => b.onclick = () => {
    const theme = themes.find(t => t.theme === b.dataset.theme);
    const games = { listen: listenGame, memory: memoryGame, sentence: sentenceGame, balloons: balloonsGame, catcher: catcherGame };
    games[b.dataset.game](app, theme, home, age);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
// Ajustes del dispositivo: se recuerdan al volver a abrir la app
function pintaAjustes() { document.body.classList.toggle('big-text', ajuste('texto')); document.body.classList.toggle('reduce-motion', ajuste('quieto')); }
function cambiaAjuste(k) { localStorage.setItem('lp-' + k, ajuste(k) ? '0' : '1'); pintaAjustes(); home(); }

// Primera vez: apodo y curso. Con varios jugadores se pregunta quién juega, una vez por visita.
pintaAjustes();
const usados = perfiles().filter(x => x.usado).length, arranca = () => { sessionStorage.setItem('lp-quien', '1'); curso = cursoActual(); age = ageOf(curso); home(); };
if (!usados) ficha(app, perfilActual(), arranca, null, true);
else if (usados > 1 && sessionStorage.getItem('lp-quien') !== '1') quienJuega(app, arranca);
else arranca();
