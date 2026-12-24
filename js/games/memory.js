import { speak } from '../speech.js';
import { addStars } from '../progress.js';
import { icon, wordArt } from '../art.js';
const shuffle = a => [...a].sort(() => Math.random() - 0.5);
export function memoryGame(el, theme, back, age, { cuantas = 6, fin } = {}) {
  const words = shuffle(theme.words).slice(0, cuantas);
  const cards = shuffle(words.flatMap(w => [{ id: w.en, label: wordArt(w), word: w }, { id: w.en, label: w.en, word: w }]));
  let open = [], done = 0;
  el.innerHTML = `<h2>Memoria de parejas ${icon('brain')}</h2><p>Encuentra la imagen y su palabra en inglés.</p><div class="grid">${cards.map((c, i) => `<button class="card" data-i="${i}" aria-label="Carta ${i + 1} boca abajo">${icon('question')}</button>`).join('')}</div><p id="msg"></p>`;
  el.querySelectorAll('.card').forEach(btn => btn.onclick = () => {
    const i = +btn.dataset.i, c = cards[i];
    if (btn.classList.contains('done') || open.includes(i)) return;
    btn.innerHTML = c.label; btn.setAttribute('aria-label', c.word.en + ' (' + c.word.es + ')'); open.push(i);
    if (open.length === 2) {
      const [a, b] = open.map(j => cards[j]);
      if (a.id === b.id) { done++; speak(a.word.en); open.forEach(j => el.querySelector(`[data-i="${j}"]`).classList.add('done')); open = [];
        if (done === words.length) { addStars(words.length, 'memory'); if (fin) { setTimeout(() => fin(words.length), 900); return; } el.querySelector('#msg').innerHTML = '¡Todas las parejas! ' + icon('star') + ' <button id="b">Volver</button>'; el.querySelector('#b').onclick = back; } }
      else setTimeout(() => { open.forEach(j => { const b = el.querySelector(`[data-i="${j}"]`); b.innerHTML = icon('question'); b.setAttribute('aria-label', 'Carta ' + (j + 1) + ' boca abajo'); }); open = []; }, 900);
    }
  });
}
