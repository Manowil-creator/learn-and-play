// Copa Estrella del Valle: modo competición con historia que reutiliza los juegos de fun.js.
// Cada ronda enfrenta al niño con un rival que "puntúa" un objetivo de estrellas; con >= objetivo gana y desbloquea la siguiente.
import { load, save } from './progress.js';
import { copaHook } from './fun.js?v=3.16.0';
import { icon } from './art.js';
import { rivalSVG } from './rivales.js';

export const RONDAS = [
  { g: 'fruit', n: 'Pipo el Mapache', i: 'raccoon', t: 3, en: 'Ready, steady, slice!', intro: 'La Estrella Dorada del Valle se ha apagado y solo la Copa Estrella puede encenderla de nuevo. Pipo presume de cortar fruta más rápido que nadie.', win: '¡Pipo te regala su cuchillo de madera! La primera luz del Valle vuelve.' },
  { g: 'bubbles', n: 'Lola la Lince', i: 'cat', t: 3, en: 'Pop the bubbles!', intro: 'Lola vigila el cielo y dice que ninguna burbuja se le escapa.', win: 'Lola admite que tienes muy buena puntería.' },
  { g: 'memory', n: 'Búho Memorión', i: 'owl', t: 4, en: 'Find the pairs!', intro: 'El Búho recuerda cada carta del bosque. ¿Y tú?', win: 'El Búho aprende que practicar vence a presumir.' },
  { g: 'simon', n: 'DJ Grillo', i: 'cricket', t: 4, en: 'Listen and repeat!', intro: 'DJ Grillo toca melodías que crecen y crecen. Repítelas sin fallar.', win: '¡Sigues el ritmo! El Valle empieza a brillar.' },
  { g: 'rope', n: 'Pulpo Nudos', i: 'octopus', t: 2, en: 'Cut the rope!', intro: 'Pulpo Nudos guarda los caramelos de la Copa colgados de una cuerda.', win: 'Cortas justo a tiempo. ¡Caramelos para todos!' },
  { g: 'sort', n: 'Ardilla Orden', i: 'chipmunk', t: 5, en: 'Sort the colours!', intro: 'La Ardilla Orden clasifica bolas de colores a la velocidad del rayo.', win: 'Todo en su sitio. La Ardilla te pide el secreto.' },
  { g: 'g2048', n: 'Profesor Tortuga', i: 'turtle', t: 2, en: 'Two plus two is four!', intro: 'El Profesor Tortuga suma despacio pero seguro. Dobla los números antes que él.', win: 'La Tortuga sonríe: ¡sumas como un campeón!' },
  { g: 'penalties', n: 'Capitán Zorro', i: 'fox', t: 4, en: 'Goal! What a shot!', intro: '¡Semifinal! El Capitán Zorro defiende la portería y aún no ha encajado ningún gol.', win: '¡Goles! El estadio entero grita tu nombre.' },
  { g: 'moto', n: 'Rayo Conejo', i: 'rabbit', t: 3, en: 'Fast and safe!', intro: 'Rayo Conejo salta rampas sin pestañear. Aterriza mejor que él.', win: 'Aterrizaje perfecto. Rayo te choca los cinco.' },
  { g: 'traffic', n: 'Lobo Bocina', i: 'wolf', t: 3, en: 'Watch the road!', intro: 'Lobo Bocina cree que la carretera es suya. Esquiva los conos y demuéstrale lo contrario.', win: 'Lobo se aparta. ¡Carretera libre hacia la final!' },
  { g: 'bridge', n: 'Rey Águila', i: 'eagle', t: 6, en: 'You are the champion!', intro: '¡GRAN FINAL! El Rey Águila robó la Estrella Dorada. Cruza el puente el primero y recupérala.', win: '¡Campeón de la Copa Estrella! La Estrella Dorada brilla otra vez sobre el Valle.' },
];

const wins = p => RONDAS.map((_, i) => { const v = Array.isArray(p.copa && p.copa.w) ? p.copa.w[i] : 0; return Number.isFinite(v) ? v : 0; });

export function copaScreen(app, L, back) {
  const w = wins(load()), n = w.findIndex(x => !x), cur = n < 0 ? RONDAS.length : n;
  app.innerHTML = `<section class="copa"><div class="mission-head"><h2>${icon('trophy')} Copa Estrella del Valle</h2><div class="game-tools"><button id="copa-x">✕ Salir</button></div></div>
  <p class="copa-story">Recupera la Estrella Dorada: gana a los ${RONDAS.length} rivales de la Copa. Para ganar, consigue tantas ${icon('star')} como ellos en cada juego.</p>
  ${cur >= RONDAS.length ? `<p class="copa-champ">${icon('trophy')} ¡Eres el campeón! Repite rondas para mejorar tus estrellas.</p>` : ''}
  <ol class="copa-list">${RONDAS.map((r, i) => `<li class="${i < cur ? 'won' : i === cur ? 'now' : 'lock'}"><span class="ci">${i <= cur ? rivalSVG(r.g, 52) : icon('lock','art-icon','Ronda bloqueada')}</span><div><strong>${i === RONDAS.length - 1 ? 'FINAL' : 'Ronda ' + (i + 1)}: ${i <= cur ? r.n : '???'}</strong><small>${i <= cur ? 'Objetivo: ' + r.t + ' estrellas' : 'Bloqueada'}${i < cur ? ' · Tu mejor: ' + w[i] + ' estrellas' : ''}</small></div>${i <= cur ? `<button data-r="${i}">${i < cur ? 'Repetir' : '¡Jugar!'}</button>` : ''}</li>`).join('')}</ol></section>`;
  app.querySelector('#copa-x').onclick = back;
  app.querySelectorAll('[data-r]').forEach(b => b.onclick = () => intro(app, L, back, +b.dataset.r));
}

function intro(app, L, back, i) {
  const r = RONDAS[i];
  app.innerHTML = `<section class="copa"><div class="copa-vs"><div><span><img src="icon.svg" alt="" width="104" height="104"></span><b>Tú</b></div><em>VS</em><div><span class="rv">${rivalSVG(r.g, 130)}</span><b>${r.n}</b></div></div>
  <p class="copa-story">${r.intro}</p><p class="copa-en">“${r.en}”</p><p>Objetivo: <b>${r.t} ${icon('star')}</b></p>
  <div><button id="copa-go">▶ ¡A jugar!</button> <button id="copa-menu">Menú de la Copa</button></div></section>`;
  app.querySelector('#copa-menu').onclick = () => { copaHook.fn = null; copaScreen(app, L, back); };
  app.querySelector('#copa-go').onclick = () => play(app, L, back, i);
}

function play(app, L, back, i) {
  const r = RONDAS[i];
  copaHook.fn = stars => setTimeout(() => {
    const box = document.querySelector('.lp-fs'); if (!box) return;
    const win = stars >= r.t, last = i === RONDAS.length - 1;
    if (win) { const p = load(), w = wins(p); w[i] = Math.max(w[i], stars); p.copa = { w }; save(p); }
    box.querySelectorAll('.copa-res').forEach(e => e.remove());
    const d = document.createElement('div'); d.className = 'copa-res';
    d.innerHTML = `<div class="rv">${rivalSVG(r.g, 110, win ? 'sad' : 'smirk')}</div><h3>${win ? (last ? icon('trophy')+' ¡CAMPEÓN!' : '¡Ganas!') : 'Casi…'}</h3><p>Tú ${stars} ${icon('star')} · ${r.n} ${r.t} ${icon('star')}</p><p>${win ? r.win : '¡Inténtalo otra vez, tú puedes!'}</p><p class="copa-en">“${r.en}”</p>
      <div>${win ? `<button id="cr-next">${last ? icon('trophy')+' Ver la Copa' : 'Siguiente ronda ▶'}</button>` : '<button id="cr-again">↻ Revancha</button>'} <button id="cr-menu">Menú de la Copa</button></div>`;
    box.append(d);
    const menu = () => { copaHook.fn = null; copaScreen(app, L, back); };
    d.querySelector('#cr-menu').onclick = menu;
    if (win) d.querySelector('#cr-next').onclick = () => last ? menu() : intro(app, L, back, i + 1);
    else d.querySelector('#cr-again').onclick = () => d.remove();
  }, 900);
  L[r.g](app, () => { copaHook.fn = null; copaScreen(app, L, back); });
}
