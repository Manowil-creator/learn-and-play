import { speak } from '../speech.js';
import { addStars } from '../progress.js';
import { icon, wordArt } from '../art.js';
const shuffle = a => [...a].sort(() => Math.random() - 0.5);
export function listenGame(el, theme, back) {
  let round = 0, score = 0; const total = 8;
  const words = shuffle(theme.words).slice(0, total);
  function render() {
    if (round >= total) { addStars(score, 'listen'); el.innerHTML = `<h2>¡Muy bien! ${icon('star')} ${score} de ${total}</h2><button id="b">Volver</button>`; el.querySelector('#b').onclick = back; return; }
    const word = words[round];
    const options = shuffle([word, ...shuffle(theme.words.filter(w => w !== word)).slice(0, 3)]);
    el.innerHTML = `<h2>Escucha y elige ${icon('headphone')}</h2><p>Ronda ${round + 1} de ${total} · ${icon('star')} ${score}</p>
      <button id="hear">${icon('speaker')} Escuchar</button><div class="grid">${options.map(o => `<button class="card" data-en="${o.en}" aria-label="${o.en} (${o.es})">${wordArt(o)}<span>${o.en}</span></button>`).join('')}</div><p id="msg"></p>`;
    el.querySelector('#hear').onclick = () => speak(word.en);
    speak(word.en);
    el.querySelectorAll('.card').forEach(c => c.onclick = () => {
      const msg = el.querySelector('#msg');
      if (c.dataset.en === word.en) { score++; msg.textContent = '¡Correcto! ' + word.example; speak(word.example); setTimeout(() => { round++; render(); }, 1400); }
      else { msg.textContent = 'Casi… escucha otra vez.'; c.disabled = true; }
    });
  }
  render();
}
