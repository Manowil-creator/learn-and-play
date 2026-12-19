import { listenGame } from './games/listen.js';
import { memoryGame } from './games/memory.js';
import { sentenceGame } from './games/sentence.js';
import { balloonsGame, catcherGame } from './games/arcade.js';
import { load, masteryStats } from './progress.js';
import { sessionGame } from './session.js';
import { LEVELS, CHARACTERS, characterArt } from './characters.js';
import { storyGame, phonicsGame } from './stories.js';

const app = document.getElementById('app');
const THEMES = [
  { id: 'animals', icon: '🦁', color: 'green', mission: 'Safari de palabras' },
  { id: 'food', icon: '🍕', color: 'orange', mission: 'Cocina mágica' },
  { id: 'heroes', icon: '🦸', color: 'purple', mission: 'Ciudad de héroes' },
  { id: 'family', icon: '👨‍👩‍👧‍👦', color: 'orange', mission: 'Mi familia' },
  { id: 'school', icon: '🏫', color: 'green', mission: 'En el colegio' },
  { id: 'colors', icon: '🌈', color: 'purple', mission: 'Colores y números' },
];
const AGES = [
  { id: '7-8', label: '7-8 años', note: 'Letras grandes y ritmo tranquilo' },
  { id: '9-10', label: '9-10 años', note: 'Misiones y arcade' },
  { id: '11-12', label: '11-12 años', note: 'Más velocidad y reto' },
];
let age = localStorage.getItem('learn-and-play-age') || '9-10';
let character = localStorage.getItem('learn-and-play-character') || 'captain';

async function loadTheme(name) {
  const res = await fetch(`data/${name}.json`);
  return res.json();
}

const heroSvg = () => characterArt(character, 'hero-art');

async function home() {
  const p = load();
  const themes = await Promise.all(THEMES.map(t => loadTheme(t.id)));
  app.innerHTML = `
    <header class="hero">
      <div class="hero-copy"><p class="eyebrow">English adventure</p><h1>Learn<br>and Play</h1><p>Aprende inglés con misiones, dibujos y juegos arcade.</p><div class="hero-badges"><span>⭐ ${p.stars} estrellas</span><span>🔥 Racha ${p.streak || 0}</span><span>🚀 ${p.sessions || 0} misiones</span></div></div>
      <div class="hero-scene"><span class="cloud c1"></span><span class="cloud c2"></span>${heroSvg()}<span class="speech">Let's play!</span></div>
    </header>
    <section class="unified"><h2>🎯 Objetivos de hoy</h2><div class="objective-grid">
      ${(() => { const today=new Date().toISOString().slice(0,10); let fs={}; try{fs=JSON.parse(localStorage.getItem('fs_save')||'{}')}catch{}; const sDone=p.lastSessionDay===today, fDone=p.lastFsDay===today; return `
      <div class="objective ${sDone?'done':''}"><span>${sDone?'✅':'🚀'}</span><strong>Sesión de inglés</strong><small>${sDone?'Hecha hoy':'Gana estrellas y monedas'}</small></div>
      <div class="objective ${fDone?'done':''}"><span>${fDone?'✅':'⭐'}</span><strong>Partida Friends Stars</strong><small>${fDone?'Hecha hoy':'Victoria = 5 ⭐ al Camino'}</small></div>
      <div class="objective ${sDone&&fDone?'done':''}"><span>${sDone&&fDone?'🌈':'🔒'}</span><strong>Día completo</strong><small>Inglés + arena = +10 ⭐</small></div>
      <div class="objective wallet"><span>🪙</span><strong>${fs.coins||0} monedas · 🏆 ${fs.trophies||0}</strong><small>${fs.wins||0} victorias en la arena</small></div>`; })()}
    </div><p class="exchange">1 ⭐ de inglés = 2 🪙 en Friends Stars · Victoria en la arena = 5 ⭐ para tu Camino de héroes</p></section>
    <section class="daily-mission"><div><p class="eyebrow dark">Misión de hoy</p><h2>🚀 Sesión completa</h2><p>Ejercicios mezclados de Animales, Comida y Superhéroes: escuchar, traducir, dibujos, verdadero o falso y frases. Objetivo, corazones, estrellas y premios.</p></div><button id="start-session">▶ Empezar misión</button></section>
    <p class="rotate-hint">📱 Gira el móvil o la tablet: Learn and Play se juega mejor en horizontal.</p>
    <section class="age-picker" aria-label="Elige tu edad"><h2>¿Cuántos años tienes?</h2><div class="row">${AGES.map(a => `<button class="age ${age === a.id ? 'selected' : ''}" data-age="${a.id}"><strong>${a.label}</strong><span>${a.note}</span></button>`).join('')}</div></section>
    <section><h2 class="section-title">🗺️ Mapa de misiones</h2><div class="mission-grid">
      ${themes.map((t, i) => `<article class="mission-card ${THEMES[i].color}"><div class="mission-icon">${THEMES[i].icon}</div><h3>${t.title_es}</h3><p>${THEMES[i].mission}</p><div class="game-buttons">
        <button data-game="listen" data-theme="${t.theme}">🎧 Escucha</button>
        <button data-game="memory" data-theme="${t.theme}">🧠 Memoria</button>
        <button data-game="sentence" data-theme="${t.theme}">✏️ Frases</button>
        <button data-game="balloons" data-theme="${t.theme}">🎈 Globos</button>
        <button data-game="catcher" data-theme="${t.theme}">🕹️ Arcade</button>
      </div></article>`).join('')}
    </div></section>
    <section class="path-card" aria-label="Camino de héroes"><h2>🌈 Camino de héroes</h2>
      ${(() => { const cur=[...LEVELS].reverse().find(l=>p.stars>=l.stars)||LEVELS[0]; const next=LEVELS.find(l=>l.stars>p.stars); const pct=next?Math.min(100,Math.round((p.stars-cur.stars)/(next.stars-cur.stars)*100)):100; return `<p class="path-now">Estás en <strong>${cur.icon} ${cur.name}</strong>${next?` · Te faltan <strong>${next.stars-p.stars} ⭐</strong> para ${next.icon} ${next.name}`:' · ¡Camino completado!'}</p><div class="path-track"><span style="width:${pct}%"></span></div>`; })()}
      <ol class="path-nodes">${LEVELS.map(l=>`<li class="${p.stars>=l.stars?'done':''}"><span>${p.stars>=l.stars?l.icon:'🔒'}</span><strong>${l.name}</strong><small>${l.stars} ⭐</small></li>`).join('')}</ol>
      <h3>Elige tu personaje</h3><div class="character-grid">${CHARACTERS.map(c=>{const unlocked=p.stars>=c.stars; return `<button class="character ${character===c.id?'selected':''}" data-character="${c.id}" ${unlocked?'':'disabled'}>${unlocked?characterArt(c.id):'<span class="lock">🔒</span>'}<strong>${c.name}</strong><small>${unlocked?(character===c.id?'¡Eres tú!':'Tócame'):c.stars+' ⭐'}</small></button>`;}).join('')}</div></section>
    <section class="rewards"><h2>🏅 Tus premios</h2><div class="badge-shelf">${(p.badges && p.badges.length) ? p.badges.map(b => `<span>${({ 'first-mission':'🚀 Primera misión','perfect':'🏆 Sesión perfecta','hero-50':'🦸 Héroe de 50 estrellas','streak-3':'🔥 Racha de 3 días','explorer':'🗺️ Explorador de temas' })[b] || b}</span>`).join('') : '<span>🌱 Completa tu primera misión para ganar un premio</span>'}</div></section>
    <section class="reading-zone"><div><h2>📖 Historias y sonidos</h2><p>Lee cuentos cortos tocando cada palabra para escucharla, responde la pregunta final y practica sonidos del inglés como sh, ch y ee.</p></div><div class="row"><button id="stories">📖 Leer historias</button><button id="phonics">🔤 Sonidos</button></div></section>
    <section class="friends-stars"><div><p class="eyebrow">Arena de equipo</p><h2>⭐ Friends Stars</h2><p>Equipo Azul contra Equipo Rojo, personajes por rareza, cápsulas sorpresa, monedas y logros. Tus estrellas de inglés viajan contigo.</p></div><a class="play-big" href="friends-stars/">▶ Jugar a Friends Stars</a></section>
    <section class="arcade-banner"><div><h2>🕹️ Zona Arcade</h2><p>Explota globos, atrapa palabras y gana puntos de héroe. Cada partida dura menos de un minuto.</p></div><div class="arcade-icons">🎈 ⭐ 🦸</div></section>
    <section class="parents"><h2>👨‍👩‍👧 Para familias</h2>
      ${(() => { const m = masteryStats(); return `<p>Palabras vistas: <strong>${m.seen}</strong> · Dominadas: <strong>${m.mastered}</strong> · Para repasar hoy: <strong>${m.due}</strong> · Sesiones: <strong>${p.sessions || 0}</strong></p>`; })()}
      ${(() => { const weak = Object.entries(p.mastery || {}).filter(([,m]) => m.level < 3).sort((a,b) => a[1].level - b[1].level).slice(0,6).map(([en]) => en); return weak.length ? `<p>Palabras a reforzar: <strong>${weak.join(', ')}</strong>. Siguiente objetivo: completar una sesión y repasarlas en voz alta.</p>` : '<p>Siguiente objetivo: completar la primera sesión para ver aquí las palabras a reforzar.</p>'; })()}
      <p>Learn and Play no pide cuentas ni recoge datos: el progreso vive solo en este navegador. Friends Stars tiene modo online con login: úsalo solo con un adulto y sin compartir datos personales. Recomendamos sesiones de 10-15 minutos y una pausa activa entre partidas.</p>
      <div class="row"><button id="toggle-motion">Reducir movimiento</button><button id="toggle-text">Texto más grande</button></div></section>
    <footer><p>Sin cuentas ni publicidad: tu progreso se guarda solo en este navegador.</p></footer>`;
  app.querySelector('#stories').onclick=()=>storyGame(app,home);
  app.querySelector('#phonics').onclick=()=>phonicsGame(app,home);
  app.querySelector('#toggle-motion').onclick=()=>document.body.classList.toggle('reduce-motion');
  app.querySelector('#toggle-text').onclick=()=>document.body.classList.toggle('big-text');
  app.querySelectorAll('[data-character]').forEach(b=>b.onclick=()=>{character=b.dataset.character;localStorage.setItem('learn-and-play-character',character);home();});
  app.querySelector('#start-session').onclick = () => { sessionGame(app, themes, home, age); window.scrollTo({top:0,behavior:'smooth'}); };
  app.querySelectorAll('[data-age]').forEach(b => b.onclick = () => { age = b.dataset.age; localStorage.setItem('learn-and-play-age', age); home(); });
  app.querySelectorAll('button[data-game]').forEach(b => b.onclick = () => {
    const theme = themes.find(t => t.theme === b.dataset.theme);
    const games = { listen: listenGame, memory: memoryGame, sentence: sentenceGame, balloons: balloonsGame, catcher: catcherGame };
    games[b.dataset.game](app, theme, home, age);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
home();
