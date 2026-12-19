import { speak } from '../speech.js';
import { addStars } from '../progress.js';
const shuffle = a => [...a].sort(() => Math.random() - 0.5);
export function memoryGame(el, theme, back) {
  const words = shuffle(theme.words).slice(0, 6);
  const cards = shuffle(words.flatMap(w => [{ id: w.en, label: w.emoji, word: w }, { id: w.en, label: w.en, word: w }]));
  let open = [], done = 0;
  el.innerHTML = `<h2>Memoria de parejas 🧠</h2><p>Encuentra la imagen y su palabra en inglés.</p><div class="grid">${cards.map((c, i) => `<button class="card" data-i="${i}">❓</button>`).join('')}</div><p id="msg"></p>`;
  el.querySelectorAll('.card').forEach(btn => btn.onclick = () => {
    const i = +btn.dataset.i, c = cards[i];
    if (btn.classList.contains('done') || open.includes(i)) return;
    btn.textContent = c.label; open.push(i);
    if (open.length === 2) {
      const [a, b] = open.map(j => cards[j]);
      if (a.id === b.id) { done++; speak(a.word.en); open.forEach(j => el.querySelector(`[data-i="${j}"]`).classList.add('done')); open = [];
        if (done === words.length) { addStars(6, 'memory'); el.querySelector('#msg').innerHTML = '¡Todas las parejas! ⭐ <button id="b">Volver</button>'; el.querySelector('#b').onclick = back; } }
      else setTimeout(() => { open.forEach(j => el.querySelector(`[data-i="${j}"]`).textContent = '❓'); open = []; }, 900);
    }
  });
}
