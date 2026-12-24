import { speak } from '../speech.js';
import { addStars } from '../progress.js';
import { icon, wordArt } from '../art.js';
const shuffle = a => [...a].sort(() => Math.random() - 0.5);
// Las frases salen de los ejemplos del propio tema; las de una o dos palabras no se pueden ordenar
export const frases = theme => theme.words.map(w => ({ ...w, frase: w.example.replace(/[.!?]/g, '') })).filter(w => w.frase.split(' ').length >= 3);
export function sentenceGame(el, theme, back, age, { cuantas = 6, fin } = {}) {
  let round = 0, score = 0; const items = shuffle(frases(theme)).slice(0, cuantas);
  function render() {
    if (!el.isConnected) return; // se ha salido del juego
    if (round >= items.length) { addStars(score, 'sentence'); if (fin) return fin(score); el.innerHTML = `<h2>¡Frases completadas! ${icon('star')} ${score} de ${items.length}</h2><button id="b">Volver</button>`; el.querySelector('#b').onclick = back; return; }
    const item = items[round], target = item.frase.split(' '); let picked = [];
    el.innerHTML = `<h2>Construye la frase ${icon('pencil')}</h2><p class="mission">Una frase con ${wordArt(item)} <strong>${item.en}</strong> (${item.es}) <button id="hear" aria-label="Escuchar la frase">${icon('speaker')}</button></p><p id="built" class="built"></p>
      <div class="row">${shuffle(target).map(w => `<button class="chip">${w}</button>`).join('')}</div><p id="msg"></p>`;
    el.querySelector('#hear').onclick = () => speak(item.example);
    el.querySelectorAll('.chip').forEach(ch => ch.onclick = () => {
      picked.push(ch.textContent); ch.disabled = true;
      el.querySelector('#built').textContent = picked.join(' ');
      if (picked.length === target.length) {
        if (picked.join(' ') === item.frase) { score++; el.querySelector('#msg').textContent = '¡Perfecto!'; speak(item.example); setTimeout(() => { round++; render(); }, 1400); }
        else { el.querySelector('#msg').textContent = 'Casi. Inténtalo otra vez.'; setTimeout(render, 1200); }
      }
    });
  }
  render();
}
