import { listenGame } from './games/listen.js';
import { memoryGame } from './games/memory.js';
import { sentenceGame } from './games/sentence.js';
import { load } from './progress.js';

const app = document.getElementById('app');
const THEMES = ['animals', 'food'];

async function loadTheme(name) {
  const res = await fetch(`data/${name}.json`);
  return res.json();
}

async function home() {
  const p = load();
  const themes = await Promise.all(THEMES.map(loadTheme));
  app.innerHTML = `<header><h1>🎮 Learn and Play</h1><p>Aprende inglés jugando · de 7 a 12 años</p><p class="stars">⭐ ${p.stars} estrellas</p></header>
    ${themes.map(t => `<section><h2>${t.title_es}</h2><div class="row">
      <button data-game="listen" data-theme="${t.theme}">🎧 Escucha y elige</button>
      <button data-game="memory" data-theme="${t.theme}">🧠 Memoria</button>
      <button data-game="sentence" data-theme="${t.theme}">✏️ Frases</button></div></section>`).join('')}
    <footer><p>Sin cuentas: tu progreso se guarda solo en este navegador.</p></footer>`;
  app.querySelectorAll('button[data-game]').forEach(b => b.onclick = async () => {
    const theme = themes.find(t => t.theme === b.dataset.theme);
    const games = { listen: listenGame, memory: memoryGame, sentence: sentenceGame };
    games[b.dataset.game](app, theme, home);
  });
}
home();
