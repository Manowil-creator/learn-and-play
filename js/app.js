import { listenGame } from './games/listen.js';
import { memoryGame } from './games/memory.js';
import { sentenceGame } from './games/sentence.js';
import { balloonsGame, catcherGame } from './games/arcade.js';
import { load, save, cursoActual, guardarCurso, masteryStats, parseProgress, localDay, fsSaveKey } from './progress.js';
import { sessionGame } from './session.js';
import { LEVELS, CHARACTERS, characterArt } from './characters.js';
import { storyGame, phonicsGame } from './stories.js';
import { inglesGame, mathsGame, lenguaGame, medioGame } from './subjects.js';
import { cursoTema } from './temario/ingles.js';
import { copaScreen } from './copa.js';
import { caminoScreen, familyReport } from './camino.js';
import { icon, wordArt } from './art.js';
import { fruitSlice, bubbles, emojiMemory, simon, cutRope, ballSort, game2048, penalties, hillMoto, traffic, bridgeRace } from './fun.js?v=3.18.0';
import { damas } from './damas-juego.js';
import { ajedrez } from './ajedrez-juego.js';

const APP_VERSION = '3.18.0';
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
const CURSOS = [
  { id: '1', label: '1º', note: '6-7 años · primer ciclo' }, { id: '2', label: '2º', note: '7-8 años · primer ciclo' },
  { id: '3', label: '3º', note: '8-9 años · segundo ciclo' }, { id: '4', label: '4º', note: '9-10 años · segundo ciclo' },
  { id: '5', label: '5º', note: '10-11 años · tercer ciclo' }, { id: '6', label: '6º', note: '11-12 años · tercer ciclo' },
];
const ageOf = c => +c <= 2 ? '7-8' : +c <= 4 ? '9-10' : '11-12'; // los juegos y las sesiones de inglés usan 3 tramos
let curso = cursoActual();
let age = ageOf(curso);
let character = localStorage.getItem('learn-and-play-character') || 'captain';
let view = 'home';

async function loadTheme(name) {
  const res = await fetch(`data/${name}.json`);
  return res.json();
}

// Temas de inglés: primero los del curso (y el anterior), luego los más fáciles y al final los que vienen después
function gruposTemas(themes) {
  const c = +curso, l = themes.map((t, i) => [t, i, cursoTema(t.words)]);
  return [[`Para ${c}.º`, l.filter(x => x[2] <= c && x[2] >= c - (c === 6 ? 2 : 1))], ['Para repasar', l.filter(x => x[2] < c - (c === 6 ? 2 : 1))], ['Para más adelante', l.filter(x => x[2] > c)]].filter(x => x[1].length);
}

const heroSvg = () => characterArt(character, 'hero-art');

async function home() {
  const p = load();
  const themes = await Promise.all(THEMES.map(t => loadTheme(t.id)));
  app.innerHTML = `
    <div class="topbar"><strong>${icon('star')} Learn and Play</strong><span>${icon('star')} ${p.stars}</span><span>${icon('fire')} ${p.streak||0}</span><span>${icon('stopwatch')} ${Math.ceil(p.playMinutes||0)} min</span><select id="profile" aria-label="Perfil">${['','perfil-2','perfil-3'].map((v,i)=>`<option value="${v}" ${localStorage.getItem('learn-and-play-profile')===v||(!localStorage.getItem('learn-and-play-profile')&&v==='')?'selected':''}>Niño ${i+1}</option>`).join('')}</select></div>
    <header data-view="home" class="hero">
      <div class="hero-copy"><p class="eyebrow">English adventure</p><h1>Learn<br>and Play</h1><p>Aprende inglés con misiones, dibujos y juegos arcade.</p><div class="hero-badges"><span>${icon('star')} ${p.stars} estrellas</span><span>${icon('fire')} Racha ${p.streak || 0}</span><span>${icon('rocket')} ${p.sessions || 0} misiones</span></div></div>
      <div class="hero-scene"><span class="cloud c1"></span><span class="cloud c2"></span>${heroSvg()}<span class="speech">Let's play!</span></div>
    </header>
    <section data-view="home" class="unified"><h2>${icon('target')} Objetivos de hoy</h2><div class="objective-grid">
      ${(() => { const today=localDay(); let fs={}; try{fs=JSON.parse(localStorage.getItem(fsSaveKey())||'{}')}catch{}; const sDone=p.lastSessionDay===today, fDone=p.lastFsDay===today; return `
      <div class="objective ${sDone?'done':''}"><span>${icon(sDone?'check':'rocket')}</span><strong>Sesión de inglés</strong><small>${sDone?'Hecha hoy':'Gana créditos y minutos de premio'}</small></div>
      <div class="objective ${fDone?'done':''}"><span>${icon(fDone?'check':'star')}</span><strong>Premio Friends Stars</strong><small>${Math.ceil(p.playMinutes||0)} min ganados</small></div>
      <div class="objective ${sDone&&fDone?'done':''}"><span>${icon(sDone&&fDone?'rainbow':'lock')}</span><strong>Día completo</strong><small>Inglés + arena = +10 ${icon('star')}</small></div>
      <div class="objective wallet"><span>${icon('coin')}</span><strong>${fs.coins||0} monedas · ${icon('trophy')} ${fs.trophies||0}</strong><small>${fs.wins||0} victorias en la arena</small></div>`; })()}
    </div><p class="exchange">Aprender da créditos y tiempo: 1 acierto = 2 créditos + 1 minuto de Friends Stars</p></section>
    <section data-view="home" class="daily-mission"><div><p class="eyebrow dark">Misión de hoy</p><h2>${icon('rocket')} Sesión completa</h2><p>Ejercicios mezclados de todos los temas: escuchar, traducir, dibujos, verdadero o falso y frases. Objetivo, corazones, estrellas y premios.</p></div><button id="start-session">▶ Empezar misión</button></section>
    <p class="rotate-hint">${icon('mobile')} Gira el móvil o la tablet: Learn and Play se juega mejor en horizontal.</p>
    <section data-view="learn" class="age-picker" aria-label="Elige tu curso"><h2>¿En qué curso estás?</h2><div class="row">${CURSOS.map(a => `<button class="age ${curso === a.id ? 'selected' : ''}" data-curso="${a.id}"><strong>${a.label}</strong><span>${a.note}</span></button>`).join('')}</div></section>
    <section data-view="learn"><h2 class="section-title">${icon('map')} Mapa de misiones</h2>${gruposTemas(themes).map(([titulo, lista]) => `<h3 class="grupo-temas">${titulo}</h3><div class="mission-grid">
      ${lista.map(([t, i]) => `<article class="mission-card ${THEMES[i].color}"><div class="mission-icon">${icon(THEMES[i].icon,'art-icon',t.title_es)}</div><h3>${t.title_es}</h3><p>${THEMES[i].mission}</p><div class="game-buttons">
        <button data-game="listen" data-theme="${t.theme}">${icon('headphone')} Escucha</button>
        <button data-game="memory" data-theme="${t.theme}">${icon('brain')} Memoria</button>
        <button data-game="sentence" data-theme="${t.theme}">${icon('pencil')} Frases</button>
        <button data-game="balloons" data-theme="${t.theme}">${icon('balloon')} Globos</button>
        <button data-game="catcher" data-theme="${t.theme}">${icon('joystick')} Arcade</button>
      </div></article>`).join('')}
    </div>`).join('')}</section>
    <section data-view="home" class="path-card" aria-label="Camino de héroes"><h2>${icon('rainbow')} Camino de héroes</h2>
      ${(() => { const cur=[...LEVELS].reverse().find(l=>p.stars>=l.stars)||LEVELS[0]; const next=LEVELS.find(l=>l.stars>p.stars); const pct=next?Math.min(100,Math.round((p.stars-cur.stars)/(next.stars-cur.stars)*100)):100; return `<p class="path-now">Estás en <strong>${icon(cur.icon)} ${cur.name}</strong>${next?` · Te faltan <strong>${next.stars-p.stars} ${icon('star')}</strong> para ${icon(next.icon)} ${next.name}`:' · ¡Camino completado!'}</p><div class="path-track"><span style="width:${pct}%"></span></div>`; })()}
      <ol class="path-nodes">${LEVELS.map(l=>`<li class="${p.stars>=l.stars?'done':''}"><span>${icon(p.stars>=l.stars?l.icon:'lock')}</span><strong>${l.name}</strong><small>${l.stars} ${icon('star')}</small></li>`).join('')}</ol>
      <h3>Elige tu personaje</h3><div class="character-grid">${CHARACTERS.map(c=>{const unlocked=p.stars>=c.stars; return `<button class="character ${character===c.id?'selected':''}" data-character="${c.id}" ${unlocked?'':'disabled'}>${unlocked?characterArt(c.id):`<span class="lock">${icon('lock')}</span>`}<strong>${c.name}</strong><small>${unlocked?(character===c.id?'¡Eres tú!':'Tócame'):c.stars+' estrellas'}</small></button>`;}).join('')}</div></section>
    <section data-view="home" class="rewards"><h2>${icon('medal')} Tus premios</h2><div class="badge-shelf">${(p.badges && p.badges.length) ? p.badges.map(b => `<span>${({ 'first-mission':icon('rocket')+' Primera misión','perfect':icon('trophy')+' Sesión perfecta','hero-50':icon('hero')+' Héroe de 50 estrellas','streak-3':icon('fire')+' Racha de 3 días','explorer':icon('map')+' Explorador de temas','day-complete':icon('rainbow')+' Día completo' })[b] || b}</span>`).join('') : `<span>${icon('seedling')} Completa tu primera misión para ganar un premio</span>`}</div></section>
    <section data-view="stories" class="reading-zone"><div><h2>${icon('book')} Historias y sonidos</h2><p>Lee cuentos cortos tocando cada palabra para escucharla, responde la pregunta final y practica sonidos del inglés como sh, ch y ee.</p></div><div class="row"><button id="stories">${icon('book')} Leer historias</button><button id="phonics">${icon('letters')} Sonidos</button></div></section>
    <section data-view="reward" class="friends-stars"><div><p class="eyebrow">Tu premio por aprender</p><h2>${icon('star')} Friends Stars</h2><p>Friends Stars no es una lección: es tu premio. Gana créditos y minutos completando misiones de inglés y úsalos en la arena.</p><p class="time-bank">${icon('stopwatch')} Te quedan ${Math.ceil(p.playMinutes||0)} minutos de premio</p></div><a class="play-big" href="friends-stars/">▶ Jugar a Friends Stars</a></section>
    <section data-view="learn" class="subjects"><h2>${icon('backpack')} Lecciones de tu curso</h2><p>Preguntas de ${curso}.º. Cada curso tiene dos niveles por materia y los aciertos dan créditos y minutos de Friends Stars.</p><button id="path-open" class="copa-banner">${icon('map')} <b>Mi camino</b><small>Tus niveles, de 1.º a 6.º, en las cuatro materias</small></button>
    <div class="mission-grid">
      <article class="mission-card blue"><div class="mission-icon">${icon('letters','art-icon','Inglés')}</div><h3>Inglés</h3><p>Frases, diálogos y lecturas</p><button id="ingles">Jugar</button></article>
      <article class="mission-card green"><div class="mission-icon">${icon('numbers','art-icon','Matemáticas')}</div><h3>Matemáticas</h3><p>Cálculo, problemas y geometría</p><button id="maths">Jugar</button></article>
      <article class="mission-card orange"><div class="mission-icon">${icon('books','art-icon','Lengua')}</div><h3>Lengua</h3><p>Ortografía, gramática y lectura</p><button id="lengua">Jugar</button></article>
      <article class="mission-card purple"><div class="mission-icon">${icon('globe','art-icon','Medio')}</div><h3>Medio</h3><p>Naturaleza, mapas e historia</p><button id="medio">Jugar</button></article></div></section>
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
      ${familyReport(p)}
      ${(() => { const m = masteryStats(); return `<p>Palabras vistas: <strong>${m.seen}</strong> · Dominadas: <strong>${m.mastered}</strong> · Para repasar hoy: <strong>${m.due}</strong> · Sesiones: <strong>${p.sessions || 0}</strong></p>`; })()}
      ${(() => { const weak = Object.entries(p.mastery || {}).filter(([,m]) => m.level < 3).sort((a,b) => a[1].level - b[1].level).slice(0,6).map(([en]) => en); return weak.length ? `<p>Palabras a reforzar: <strong>${weak.join(', ')}</strong>. Siguiente objetivo: completar una sesión y repasarlas en voz alta.</p>` : '<p>Siguiente objetivo: completar la primera sesión para ver aquí las palabras a reforzar.</p>'; })()}
      <p>Materias jugadas: ${icon('numbers')} Matemáticas <strong>${p.played?.maths || 0}</strong> · ${icon('books')} Lengua <strong>${p.played?.lengua || 0}</strong> · ${icon('globe')} Medio <strong>${p.played?.medio || 0}</strong> · Tiempo de premio: <strong>${Math.ceil(p.playMinutes || 0)} min</strong></p>
      <p>${icon('microphone')} <b>Micrófono: ${localStorage.getItem('lp-micro') === '1' ? 'activado' : 'apagado'}.</b> Sirve para comprobar la pronunciación en inglés. Al usarlo, algunos navegadores envían la voz a un servicio externo para reconocerla. <button id="toggle-mic">${localStorage.getItem('lp-micro') === '1' ? 'Apagar' : 'Activar (adultos)'}</button></p>
      <p>Learn and Play no pide cuentas: el progreso vive solo en este navegador. El modo online y la cuenta de Friends Stars piden el código de adultos: úsalos con supervisión y sin compartir datos personales. Recomendamos sesiones de 10-15 minutos y una pausa activa entre partidas.</p>
      <div class="row"><button id="toggle-motion">Reducir movimiento</button><button id="toggle-text">Texto más grande</button><button id="print-sheet">${icon('printer')} Ficha imprimible</button><button id="export-progress">${icon('export')} Exportar progreso</button><label class="import-label">${icon('import')} Importar<input id="import-progress" type="file" accept="application/json" hidden></label><button id="delete-progress">${icon('trash')} Borrar datos</button></div><p><button id="share-app">${icon('share')} Compartir con otra familia</button></p><p><a href="privacidad.html">Privacidad y seguridad para familias</a> · <a href="terminos.html">Condiciones de uso</a></p></section>
    <nav class="bottom-nav" aria-label="Navegación principal">${[['home','home','Inicio'],['learn','rocket','Aprender'],['games','game','Juegos'],['stories','book','Historias'],['reward','star','Premio'],['family','family','Familia']].map(([id,ic,label])=>`<button data-nav="${id}" class="${view===id?'active':''}" aria-current="${view===id}"><span>${icon(ic)}</span>${label}</button>`).join('')}</nav>
    <footer><p>Sin cuentas ni publicidad: tu progreso se guarda solo en este navegador.</p><p class="version">Learn and Play v${APP_VERSION}</p><p>Arte: Fluent Emoji de Microsoft (MIT), sprites de Kenney (CC0) y dibujos propios · <a href="creditos.html">Créditos y licencias</a></p></footer>`;
  app.querySelector('#profile').onchange=e=>{localStorage.setItem('learn-and-play-profile',e.target.value);curso=cursoActual();age=ageOf(curso);home();};
  app.querySelectorAll('[data-view]').forEach(el=>{el.style.display = el.dataset.view===view ? '' : 'none';});
  app.querySelectorAll('[data-nav]').forEach(b=>b.onclick=()=>{view=b.dataset.nav;home();window.scrollTo({top:0});});
  app.querySelector('#ingles').onclick=()=>inglesGame(app,home,curso);
  app.querySelector('#maths').onclick=()=>mathsGame(app,home,curso);
  app.querySelector('#lengua').onclick=()=>lenguaGame(app,home,curso);
  app.querySelector('#medio').onclick=()=>medioGame(app,home,curso);
  const openPath=(s='ingles')=>caminoScreen(app,home,curso,s,(s2,l)=>({ingles:inglesGame,maths:mathsGame,lengua:lenguaGame,medio:medioGame}[s2])(app,()=>openPath(s2),curso,l));
  app.querySelector('#path-open').onclick=()=>openPath();
  const backGames=()=>{view='games';home();};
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
  app.querySelector('#toggle-motion').onclick=()=>document.body.classList.toggle('reduce-motion');
  app.querySelector('#toggle-mic').onclick=async()=>{if(localStorage.getItem('lp-micro')==='1')localStorage.removeItem('lp-micro');else if(await window.LPPadres.pedir('Vas a activar el micrófono para practicar la pronunciación. Algunos navegadores envían la voz a un servicio externo para reconocerla.'))localStorage.setItem('lp-micro','1');else return;home();};
  app.querySelector('#toggle-text').onclick=()=>document.body.classList.toggle('big-text');
  app.querySelector('#print-sheet').onclick=async()=>{const all=themes.flatMap(t=>t.words);const w=window.open('','_blank');w.document.write(`<title>Ficha Learn and Play</title><h1>Learn and Play — Repaso de inglés</h1><p>Nombre: ____________ Fecha: ____________</p>${all.slice(0,24).map(x=>`<p style="font-size:20px">${wordArt(x)} <b>${x.en}</b> = ${x.es} · <i>${x.example}</i></p>`).join('')}<script>print()<\/script>`);w.document.close();};
  app.querySelector('#share-app').onclick=async()=>{const data={title:'Learn and Play',text:'Inglés, Matemáticas, Lengua y Medio para niños, sin cuentas ni publicidad. El juego es el premio por aprender.',url:location.href.split('#')[0]};try{if(navigator.share)await navigator.share(data);else{await navigator.clipboard.writeText(data.url);alert('Enlace copiado');}}catch{}};
  app.querySelector('#export-progress').onclick=()=>{const key='learn-and-play-progress'+(localStorage.getItem('learn-and-play-profile')?'-'+localStorage.getItem('learn-and-play-profile'):'');const blob=new Blob([localStorage.getItem(key)||'{}'],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='learn-and-play-progreso.json';a.click();};
  app.querySelector('#import-progress').onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(t=>{save(parseProgress(t));home();}).catch(()=>alert('Archivo no válido'));};
  app.querySelector('#delete-progress').onclick=()=>{if(confirm('¿Borrar todo el progreso de este perfil? No se puede deshacer.')){const key='learn-and-play-progress'+(localStorage.getItem('learn-and-play-profile')?'-'+localStorage.getItem('learn-and-play-profile'):'');localStorage.removeItem(key);home();}};
  app.querySelectorAll('[data-character]').forEach(b=>b.onclick=()=>{character=b.dataset.character;localStorage.setItem('learn-and-play-character',character);home();});
  app.querySelector('#start-session').onclick = () => { sessionGame(app, themes, home, curso); window.scrollTo({top:0,behavior:'smooth'}); };
  app.querySelectorAll('[data-curso]').forEach(b => b.onclick = () => { curso = b.dataset.curso; age = ageOf(curso); guardarCurso(curso); localStorage.setItem('learn-and-play-age', age); home(); });
  app.querySelectorAll('button[data-game]').forEach(b => b.onclick = () => {
    const theme = themes.find(t => t.theme === b.dataset.theme);
    const games = { listen: listenGame, memory: memoryGame, sentence: sentenceGame, balloons: balloonsGame, catcher: catcherGame };
    games[b.dataset.game](app, theme, home, age);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
home();
