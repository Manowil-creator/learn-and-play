import { speak } from '../speech.js';
import { addStars } from '../progress.js';
import { icon } from '../art.js';
const shuffle = a => [...a].sort(() => Math.random() - 0.5);
const SENTENCES = [
  { es: 'Me gustan las manzanas', en: 'I like apples' },
  { es: 'El perro es feliz', en: 'The dog is happy' },
  { es: 'El pájaro puede volar', en: 'The bird can fly' },
  { es: 'Bebo agua', en: 'I drink water' },
  { es: 'El gato es pequeño', en: 'The cat is small' },
  { es: 'Nos encanta la pizza', en: 'We love pizza' },
];
export function sentenceGame(el, theme, back) {
  let round = 0, score = 0; const items = shuffle(SENTENCES);
  function render() {
    if (round >= items.length) { addStars(score, 'sentence'); el.innerHTML = `<h2>¡Frases completadas! ${icon('star')} ${score} de ${items.length}</h2><button id="b">Volver</button>`; el.querySelector('#b').onclick = back; return; }
    const item = items[round], target = item.en.split(' '); let picked = [];
    el.innerHTML = `<h2>Construye la frase ${icon('pencil')}</h2><p>«${item.es}» en inglés:</p><p id="built" class="built"></p>
      <div class="row">${shuffle(target).map(w => `<button class="chip">${w}</button>`).join('')}</div><p id="msg"></p>`;
    el.querySelectorAll('.chip').forEach(ch => ch.onclick = () => {
      picked.push(ch.textContent); ch.disabled = true;
      el.querySelector('#built').textContent = picked.join(' ');
      if (picked.length === target.length) {
        if (picked.join(' ') === item.en) { score++; el.querySelector('#msg').textContent = '¡Perfecto!'; speak(item.en); setTimeout(() => { round++; render(); }, 1400); }
        else { el.querySelector('#msg').textContent = 'Casi… inténtalo otra vez.'; setTimeout(render, 1200); }
      }
    });
  }
  render();
}
