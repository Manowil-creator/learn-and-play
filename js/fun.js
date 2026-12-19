import { load, save } from './progress.js';

function win(el, back, title, score) {
  const p = load(); p.stars += Math.max(1, Math.round(score / 5)); p.played.fun = (p.played.fun || 0) + 1; save(p);
  el.innerHTML = `<section class="game-screen celebration"><div class="burst">🎉</div><h2>¡${title} terminado!</h2><p class="big-score">${score} puntos</p><p>⭐ +${Math.max(1, Math.round(score / 5))} estrellas</p><button id="back">Volver a juegos</button></section>`;
  el.querySelector('#back').onclick = back;
}

export function starCatch(el, back) {
  let score = 0, time = 30;
  el.innerHTML = `<section class="game-screen"><div class="hud"><span>⭐ Atrapa la estrella</span><span id="hud">0 puntos · 30s</span></div><div id="arena" style="position:relative;height:55vh;background:linear-gradient(#1d3557,#4361ee);border-radius:1.5rem;overflow:hidden"></div><p>Toca la estrella antes de que se mueva.</p></section>`;
  const arena = el.querySelector('#arena'), hud = el.querySelector('#hud');
  const star = document.createElement('button');
  star.textContent = '⭐'; star.style.cssText = 'position:absolute;font-size:3rem;background:none;border:none;cursor:pointer;min-width:64px;min-height:64px';
  arena.appendChild(star);
  const move = () => { star.style.left = Math.random() * 80 + '%'; star.style.top = Math.random() * 78 + '%'; };
  move();
  const mover = setInterval(move, 1100);
  star.onclick = () => { score += 5; hud.textContent = `${score} puntos · ${time}s`; move(); };
  const timer = setInterval(() => { time--; hud.textContent = `${score} puntos · ${time}s`; if (time <= 0) { clearInterval(timer); clearInterval(mover); win(el, back, 'Atrapa la estrella', score); } }, 1000);
}

export function emojiMemory(el, back) {
  const emojis = ['🦊','🐢','🚀','🍎','⚽','🎸'];
  let deck = [...emojis, ...emojis].sort(() => Math.random() - 0.5);
  let open = [], matched = 0, moves = 0;
  el.innerHTML = `<section class="game-screen"><div class="hud"><span>🧠 Memoria de emojis</span><span id="hud">0 parejas</span></div><div id="grid" style="display:grid;grid-template-columns:repeat(4,1fr);gap:.6rem"></div></section>`;
  const grid = el.querySelector('#grid'), hud = el.querySelector('#hud');
  deck.forEach((e, i) => {
    const b = document.createElement('button');
    b.textContent = '❓'; b.dataset.e = e; b.style.cssText = 'font-size:2.2rem;min-height:72px;border-radius:1rem';
    b.onclick = () => {
      if (b.disabled || open.includes(b)) return;
      b.textContent = e; open.push(b);
      if (open.length === 2) {
        moves++;
        if (open[0].dataset.e === open[1].dataset.e) { open.forEach(x => x.disabled = true); matched++; hud.textContent = `${matched} parejas · ${moves} intentos`; open = []; if (matched === emojis.length) setTimeout(() => win(el, back, 'Memoria de emojis', Math.max(10, 60 - moves * 2)), 500); }
        else setTimeout(() => { open.forEach(x => x.textContent = '❓'); open = []; }, 800);
      }
    };
    grid.appendChild(b);
  });
}

export function simon(el, back) {
  const colors = [['🔴','#ef476f'],['🔵','#4361ee'],['🟢','#06d6a0'],['🟡','#ffd166']];
  let seq = [], step = 0, score = 0;
  el.innerHTML = `<section class="game-screen"><div class="hud"><span>🎵 Simón dice</span><span id="hud">Mira la secuencia</span></div><div id="grid" style="display:grid;grid-template-columns:1fr 1fr;gap:.8rem"></div></section>`;
  const grid = el.querySelector('#grid'), hud = el.querySelector('#hud');
  const btns = colors.map(([icon, color], i) => {
    const b = document.createElement('button');
    b.textContent = icon; b.style.cssText = `font-size:3rem;min-height:110px;border-radius:1.5rem;background:${color};opacity:.55`;
    b.onclick = () => press(i, true);
    grid.appendChild(b); return b;
  });
  function flash(i) { btns[i].style.opacity = 1; setTimeout(() => btns[i].style.opacity = .55, 350); }
  function playSeq() { hud.textContent = `Nivel ${seq.length}: mira…`; seq.forEach((v, i) => setTimeout(() => flash(v), 500 * (i + 1))); setTimeout(() => hud.textContent = '¡Tu turno!', 500 * (seq.length + 1)); step = 0; }
  function next() { seq.push(Math.floor(Math.random() * 4)); playSeq(); }
  function press(i, user) {
    flash(i);
    if (!user) return;
    if (i === seq[step]) { step++; if (step === seq.length) { score += seq.length * 5; setTimeout(next, 700); } }
    else win(el, back, 'Simón dice', score);
  }
  next();
}

export function mole(el, back) {
  let score = 0, time = 30;
  el.innerHTML = `<section class="game-screen"><div class="hud"><span>🐹 Atrapa al topo</span><span id="hud">0 puntos · 30s</span></div><div id="grid" style="display:grid;grid-template-columns:repeat(3,1fr);gap:.7rem"></div></section>`;
  const grid = el.querySelector('#grid'), hud = el.querySelector('#hud');
  const holes = Array.from({ length: 9 }, () => { const b = document.createElement('button'); b.textContent = '🕳️'; b.style.cssText = 'font-size:2.6rem;min-height:88px;border-radius:1.2rem;background:#caf0f8'; grid.appendChild(b); return b; });
  let active = -1;
  const pop = () => { holes.forEach(h => h.textContent = '🕳️'); active = Math.floor(Math.random() * 9); holes[active].textContent = '🐹'; };
  holes.forEach((h, i) => h.onclick = () => { if (i === active) { score += 5; hud.textContent = `${score} puntos · ${time}s`; pop(); } });
  pop();
  const popper = setInterval(pop, 900);
  const timer = setInterval(() => { time--; hud.textContent = `${score} puntos · ${time}s`; if (time <= 0) { clearInterval(timer); clearInterval(popper); win(el, back, 'Atrapa al topo', score); } }, 1000);
}
