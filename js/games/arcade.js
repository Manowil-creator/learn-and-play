import { speak } from '../speech.js';
import { addStars } from '../progress.js';
import { icon, wordArt } from '../art.js';

const shuffle = a => [...a].sort(() => Math.random() - 0.5);
const pick = a => a[Math.floor(Math.random() * a.length)];

function finish(el, title, score, back, fin) {
  const stars = Math.floor(score / 10); addStars(stars, 'arcade');
  if (fin) return fin(stars);
  el.innerHTML = `<section class="game-screen celebration"><div class="burst">${icon('star','art-icon','Estrella')}</div><h2>${title}</h2><p class="big-score">${score} puntos</p><p>${icon('star')} +${stars} estrellas para tu Camino de héroes</p><button id="back">Volver</button></section>`;
  el.querySelector('#back').onclick = back;
}

// Globos: toca el globo con la palabra inglesa que corresponde al dibujo.
export function balloonsGame(el, theme, back, age = '9-10', { cuantas, fin } = {}) {
  const total = cuantas || (age === '7-8' ? 8 : 10);
  const speed = age === '7-8' ? 5200 : age === '11-12' ? 3400 : 4300;
  let round = 0, score = 0, timer;
  const words = shuffle(theme.words).slice(0, total);
  function render() {
    clearTimeout(timer);
    if (!el.isConnected) return; // se ha salido del juego
    if (round >= total) return finish(el, '¡Globos completados!', score, back, fin);
    const word = words[round];
    const options = shuffle([word, ...shuffle(theme.words.filter(w => w !== word)).slice(0, age === '7-8' ? 2 : 3)]);
    el.innerHTML = `<section class="game-screen sky"><div class="hud"><span>${icon('balloon')} ${round + 1}/${total}</span><span>${icon('star')} ${score}</span></div><h2>Explota el globo correcto</h2><p class="mission">Busca <strong>${word.es}</strong> ${wordArt(word)}</p><div class="balloons">${options.map((o, i) => `<button class="balloon b${i}" data-en="${o.en}"><span>${o.en}</span></button>`).join('')}</div><p id="msg" aria-live="polite"></p></section>`;
    speak(word.en);
    el.querySelectorAll('.balloon').forEach(b => b.onclick = () => {
      if (b.dataset.en === word.en) { score += 10; b.classList.add('pop'); speak(word.en); el.querySelector('#msg').textContent = '¡POP! ¡Eso es!'; clearTimeout(timer); setTimeout(() => { round++; render(); }, 650); }
      else { b.disabled = true; b.classList.add('wobble'); el.querySelector('#msg').textContent = 'Ese no… ¡tú puedes!'; }
    });
    timer = setTimeout(() => { round++; render(); }, speed + 3500);
  }
  render();
}

// Atrapa la palabra: arcade de reflejos con cuenta atrás.
export function catcherGame(el, theme, back, age = '9-10', { cuantas, fin } = {}) {
  const seconds = cuantas || (age === '7-8' ? 45 : 35);
  const spawnMs = age === '7-8' ? 1500 : age === '11-12' ? 950 : 1200;
  let score = 0, lives = 3, time = seconds, target = pick(theme.words), spawner, ticker;
  el.innerHTML = `<section class="game-screen arcade"><div class="hud"><span>${icon('stopwatch')} <b id="time">${time}</b></span><span>${icon('heart')} <b id="lives">${lives}</b></span><span>${icon('star')} <b id="score">0</b></span></div><h2>Atrapa la palabra</h2><p class="mission">Atrapa <strong id="target"></strong></p><div class="arena" id="arena" aria-label="Zona de juego"></div><p id="msg" aria-live="polite">Toca solo la palabra correcta.</p></section>`;
  const arena = el.querySelector('#arena');
  const setTarget = () => { target = pick(theme.words); el.querySelector('#target').innerHTML = `${wordArt(target)} ${target.en} (${target.es})`; speak(target.en); };
  setTarget();
  function spawn() {
    if (!document.body.contains(arena)) return cleanup();
    const correct = Math.random() < 0.45;
    const word = correct ? target : pick(theme.words.filter(w => w !== target));
    const chip = document.createElement('button');
    chip.className = 'falling-word';
    chip.textContent = word.en;
    chip.style.left = `${4 + Math.random() * 72}%`;
    chip.style.animationDuration = `${age === '11-12' ? 2.6 : 3.6}s`;
    chip.onclick = () => {
      if (word.en === target.en) { score += 10; el.querySelector('#score').textContent = score; el.querySelector('#msg').textContent = '¡Atrapada! +10'; speak(word.en); chip.remove(); setTarget(); }
      else { lives--; el.querySelector('#lives').textContent = Math.max(lives, 0); el.querySelector('#msg').textContent = '¡Uy! Esa no era.'; chip.remove(); if (lives <= 0) end(); }
    };
    chip.onanimationend = () => chip.remove();
    arena.appendChild(chip);
  }
  function cleanup() { clearInterval(spawner); clearInterval(ticker); }
  function end() { cleanup(); finish(el, '¡Misión arcade terminada!', score, back, fin); }
  spawner = setInterval(spawn, spawnMs); spawn();
  ticker = setInterval(() => { if (!document.body.contains(arena)) return cleanup(); time--; const t = el.querySelector('#time'); if (t) t.textContent = time; if (time <= 0) end(); }, 1000);
}
