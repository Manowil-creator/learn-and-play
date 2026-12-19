import { listenGame } from './games/listen.js';
import { memoryGame } from './games/memory.js';
import { sentenceGame } from './games/sentence.js';
import { balloonsGame, catcherGame } from './games/arcade.js';
import { load } from './progress.js';
import { sessionGame } from './session.js';

const app = document.getElementById('app');
const THEMES = [
  { id: 'animals', icon: '🦁', color: 'green', mission: 'Safari de palabras' },
  { id: 'food', icon: '🍕', color: 'orange', mission: 'Cocina mágica' },
  { id: 'heroes', icon: '🦸', color: 'purple', mission: 'Ciudad de héroes' },
];
const AGES = [
  { id: '7-8', label: '7-8 años', note: 'Letras grandes y ritmo tranquilo' },
  { id: '9-10', label: '9-10 años', note: 'Misiones y arcade' },
  { id: '11-12', label: '11-12 años', note: 'Más velocidad y reto' },
];
let age = localStorage.getItem('learn-and-play-age') || '9-10';

async function loadTheme(name) {
  const res = await fetch(`data/${name}.json`);
  return res.json();
}

const heroSvg = `<svg class="hero-art" viewBox="0 0 320 240" role="img" aria-label="Superhéroe de dibujos animados volando">
  <path d="M74 92 C20 112 18 176 54 218 C82 184 112 178 132 142 Z" fill="#ef476f"/>
  <circle cx="178" cy="72" r="42" fill="#ffd6a5"/><path d="M136 62 Q178 8 222 62 Q202 42 178 48 Q154 42 136 62" fill="#243b53"/>
  <path d="M140 70 Q178 54 216 70 L208 94 Q178 82 148 94 Z" fill="#118ab2"/><circle cx="162" cy="76" r="6" fill="#fff"/><circle cx="196" cy="76" r="6" fill="#fff"/>
  <path d="M128 112 Q178 92 228 112 L214 190 Q178 208 142 190 Z" fill="#4361ee"/><path d="M178 116 L194 148 L162 148 Z" fill="#ffd166"/>
  <path d="M132 124 L70 160 L88 184 L142 158 Z" fill="#4361ee"/><path d="M224 124 L286 92 L300 120 L232 156 Z" fill="#4361ee"/>
  <circle cx="76" cy="174" r="17" fill="#ffd6a5"/><circle cx="294" cy="104" r="17" fill="#ffd6a5"/>
  <path d="M150 192 L132 232 L164 232 L176 202 L194 232 L224 224 L202 188 Z" fill="#073b4c"/>
</svg>`;

async function home() {
  const p = load();
  const themes = await Promise.all(THEMES.map(t => loadTheme(t.id)));
  app.innerHTML = `
    <header class="hero">
      <div class="hero-copy"><p class="eyebrow">English adventure</p><h1>Learn<br>and Play</h1><p>Aprende inglés con misiones, dibujos y juegos arcade.</p><div class="hero-badges"><span>⭐ ${p.stars} estrellas</span><span>🔥 Racha ${p.streak || 0}</span><span>🚀 ${p.sessions || 0} misiones</span></div></div>
      <div class="hero-scene"><span class="cloud c1"></span><span class="cloud c2"></span>${heroSvg}<span class="speech">Let's play!</span></div>
    </header>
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
    <section class="rewards"><h2>🏅 Tus premios</h2><div class="badge-shelf">${(p.badges && p.badges.length) ? p.badges.map(b => `<span>${({ 'first-mission':'🚀 Primera misión','perfect':'🏆 Sesión perfecta','hero-50':'🦸 Héroe de 50 estrellas','streak-3':'🔥 Racha de 3 días','explorer':'🗺️ Explorador de temas' })[b] || b}</span>`).join('') : '<span>🌱 Completa tu primera misión para ganar un premio</span>'}</div></section>
    <section class="arcade-banner"><div><h2>🕹️ Zona Arcade</h2><p>Explota globos, atrapa palabras y gana puntos de héroe. Cada partida dura menos de un minuto.</p></div><div class="arcade-icons">🎈 ⭐ 🦸</div></section>
    <footer><p>Sin cuentas ni publicidad: tu progreso se guarda solo en este navegador.</p></footer>`;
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
