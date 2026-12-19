import { load, save } from './progress.js';

// Zona de juegos: canvas con degradados, partículas y dificultad creciente.
// Guion de cada juego en docs/guion-juegos.md

function win(el, back, title, score) {
  const stars = Math.max(1, Math.round(score / 5));
  const p = load(); p.stars += stars; p.played.fun = (p.played.fun || 0) + 1; save(p);
  el.innerHTML = `<section class="game-screen celebration"><div class="burst">🏆</div><h2>¡${title}!</h2><p class="big-score">${score} puntos</p><p>⭐ +${stars} estrellas de héroe</p><button id="again">Jugar otra vez</button> <button id="back">Volver a juegos</button></section>`;
  el.querySelector('#back').onclick = back;
  return el.querySelector('#again');
}

function stage(el, title, icon) {
  el.innerHTML = `<section class="game-screen"><div class="hud"><span>${icon} ${title}</span><span id="hud"></span></div>
  <canvas id="cv" width="900" height="560" style="width:100%;border-radius:1.5rem;box-shadow:0 18px 40px rgba(20,33,61,.25);touch-action:manipulation"></canvas>
  <p id="msg" aria-live="polite"></p><div id="controls" class="row" style="justify-content:center;gap:1rem"></div></section>`;
  return { cv: el.querySelector('#cv'), ctx: el.querySelector('#cv').getContext('2d'), hud: el.querySelector('#hud'), msg: el.querySelector('#msg'), controls: el.querySelector('#controls') };
}

const particles = [];
function burst(x, y, color = '#ffd166', n = 22) {
  for (let i = 0; i < n; i++) particles.push({ x, y, vx: (Math.random() - .5) * 9, vy: (Math.random() - .7) * 9, life: 1, color });
}
function drawParticles(ctx) {
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i]; p.x += p.vx; p.y += p.vy; p.vy += .25; p.life -= .03;
    if (p.life <= 0) { particles.splice(i, 1); continue; }
    ctx.globalAlpha = p.life; ctx.fillStyle = p.color;
    ctx.beginPath(); ctx.arc(p.x, p.y, 5 * p.life + 1, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  }
}
function bg(ctx, top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, 560); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, 900, 560);
}
function tap(cv, fn) {
  cv.addEventListener('pointerdown', e => {
    const r = cv.getBoundingClientRect();
    fn((e.clientX - r.left) * 900 / r.width, (e.clientY - r.top) * 560 / r.height);
  });
}
const emoji = (ctx, e, x, y, size) => { ctx.font = `${size}px serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(e, x, y); };

export function starCatch(el, back) {
  const { cv, ctx, hud, msg } = stage(el, 'Atrapa la estrella', '⭐');
  msg.textContent = 'Toca la estrella dorada. ¡Encadena aciertos para multiplicar!';
  let score = 0, combo = 1, time = 30, sx = 450, sy = 280, born = performance.now(), raf;
  const stars = Array.from({ length: 70 }, () => [Math.random() * 900, Math.random() * 560, Math.random() * 2 + 1]);
  const move = () => { sx = 80 + Math.random() * 740; sy = 80 + Math.random() * 400; born = performance.now(); };
  tap(cv, (x, y) => {
    if (Math.hypot(x - sx, y - sy) < 70) { score += 5 * combo; combo = Math.min(3, combo + 1); burst(sx, sy); move(); }
    else combo = 1;
  });
  const t0 = performance.now();
  (function frame(now) {
    time = Math.max(0, 30 - (now - t0) / 1000);
    hud.textContent = `${score} puntos · combo x${combo} · ${Math.ceil(time)}s`;
    if (time <= 0) { cancelAnimationFrame(raf); win(el, back, 'Atrapa la estrella', score).onclick = () => starCatch(el, back); return; }
    if (now - born > Math.max(650, 1300 - (30 - time) * 22)) { combo = 1; move(); }
    bg(ctx, '#0b132b', '#4361ee');
    ctx.fillStyle = '#fff'; stars.forEach(([x, y, r]) => { ctx.globalAlpha = .5 + Math.sin(now / 400 + x) * .4; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); });
    ctx.globalAlpha = 1;
    const pulse = 1 + Math.sin(now / 130) * .12;
    ctx.save(); ctx.shadowColor = '#ffd166'; ctx.shadowBlur = 45;
    emoji(ctx, '⭐', sx, sy, 92 * pulse); ctx.restore();
    drawParticles(ctx);
    raf = requestAnimationFrame(frame);
  })(t0);
}

export function emojiMemory(el, back) {
  const { cv, ctx, hud, msg } = stage(el, 'Memoria de emojis', '🧠');
  msg.textContent = 'Gira dos cartas y encuentra las 6 parejas.';
  const emojis = ['🦊', '🐢', '🚀', '🍎', '⚽', '🎸'];
  const deck = [...emojis, ...emojis].sort(() => Math.random() - .5)
    .map(e => ({ e, open: false, done: false, flip: 0, shake: 0 }));
  let open = [], matched = 0, moves = 0, lock = false;
  const pos = i => [140 + (i % 4) * 210, 130 + Math.floor(i / 4) * 165];
  tap(cv, (x, y) => {
    if (lock) return;
    deck.forEach((c, i) => {
      const [cx, cy] = pos(i);
      if (Math.abs(x - cx) < 85 && Math.abs(y - cy) < 70 && !c.open && !c.done) {
        c.open = true; open.push(c);
        if (open.length === 2) {
          moves++; lock = true;
          if (open[0].e === open[1].e) { open.forEach(o => { o.done = true; const [px, py] = pos(deck.indexOf(o)); burst(px, py, '#06d6a0'); }); matched++; open = []; lock = false;
            if (matched === 6) setTimeout(() => win(el, back, 'Memoria de emojis', Math.max(15, 80 - moves * 3)).onclick = () => emojiMemory(el, back), 700); }
          else setTimeout(() => { open.forEach(o => { o.open = false; o.shake = 8; }); open = []; lock = false; }, 750);
        }
      }
    });
  });
  (function frame(now) {
    hud.textContent = `${matched}/6 parejas · ${moves} intentos`;
    bg(ctx, '#3a0ca3', '#7209b7');
    deck.forEach((c, i) => {
      const [x, y] = pos(i);
      c.flip += ((c.open || c.done ? 1 : 0) - c.flip) * .18;
      const w = 160 * Math.abs(Math.cos(c.flip * Math.PI / 2)) + 8;
      const shake = c.shake ? Math.sin(now / 30) * c.shake-- * .6 : 0;
      ctx.save(); ctx.translate(x + shake, y);
      ctx.fillStyle = c.done ? '#06d6a0' : c.flip > .5 ? '#fff' : '#ffd166';
      ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 6;
      ctx.beginPath(); ctx.roundRect(-w / 2, -68, w, 136, 20); ctx.fill(); ctx.restore();
      if (c.flip > .5) emoji(ctx, c.e, x + shake, y, 74);
      else if (w > 60) emoji(ctx, '⭐', x + shake, y, 54);
    });
    drawParticles(ctx);
    if (matched < 6) requestAnimationFrame(frame);
  })(performance.now());
}

export function simon(el, back) {
  const { cv, ctx, hud, msg } = stage(el, 'Simón dice', '🎵');
  const pads = [['#ef476f', 300, 165], ['#4361ee', 600, 165], ['#06d6a0', 300, 395], ['#ffd166', 600, 395]];
  const notes = [523, 659, 784, 1047];
  let seq = [], step = 0, score = 0, lit = -1, accepting = false;
  const audio = new (window.AudioContext || window.webkitAudioContext)();
  const tone = i => { const o = audio.createOscillator(), g = audio.createGain(); o.frequency.value = notes[i]; o.connect(g); g.connect(audio.destination); g.gain.setValueAtTime(.18, audio.currentTime); g.gain.exponentialRampToValueAtTime(.001, audio.currentTime + .35); o.start(); o.stop(audio.currentTime + .36); };
  function draw() {
    bg(ctx, '#14213d', '#3a0ca3');
    pads.forEach(([color, x, y], i) => {
      ctx.save(); ctx.globalAlpha = lit === i ? 1 : .45;
      if (lit === i) { ctx.shadowColor = color; ctx.shadowBlur = 55; }
      ctx.fillStyle = color; ctx.beginPath(); ctx.roundRect(x - 125, y - 95, 250, 190, 34); ctx.fill(); ctx.restore();
      emoji(ctx, ['🔴', '🔵', '🟢', '🟡'][i], x, y, 64);
    });
  }
  function flash(i, ms = 380) { lit = i; tone(i); draw(); setTimeout(() => { lit = -1; draw(); }, ms); }
  function playSeq() {
    accepting = false; msg.textContent = `Nivel ${seq.length}: mira y escucha…`;
    hud.textContent = `${score} puntos`;
    seq.forEach((v, i) => setTimeout(() => flash(v), 520 * (i + 1)));
    setTimeout(() => { msg.textContent = '¡Tu turno! Repite la secuencia.'; step = 0; accepting = true; }, 520 * (seq.length + 1));
  }
  tap(cv, (x, y) => {
    if (!accepting) return;
    const i = pads.findIndex(([, px, py]) => Math.abs(x - px) < 125 && Math.abs(y - py) < 95);
    if (i < 0) return;
    flash(i);
    if (i === seq[step]) { step++; if (step === seq.length) { score += seq.length * 5; accepting = false; setTimeout(() => { seq.push(Math.floor(Math.random() * 4)); playSeq(); }, 750); } }
    else { accepting = false; msg.textContent = '¡Casi! Esa no era.'; setTimeout(() => win(el, back, 'Simón dice', score).onclick = () => simon(el, back), 800); }
  });
  draw(); seq.push(Math.floor(Math.random() * 4)); setTimeout(playSeq, 600);
}

export function mole(el, back) {
  const { cv, ctx, hud, msg } = stage(el, 'Atrapa al topo', '🐹');
  msg.textContent = 'Toca los topos. El dorado vale triple; evita la bomba de barro.';
  let score = 0, time = 30, active = -1, kind = '🐹', popAt = 0;
  const pos = i => [180 + (i % 3) * 270, 150 + Math.floor(i / 3) * 165];
  const pop = now => { active = Math.floor(Math.random() * 9); const r = Math.random(); kind = r < .12 ? '👑' : r < .24 ? '💣' : '🐹'; popAt = now; };
  tap(cv, (x, y) => {
    const [cx, cy] = pos(active);
    if (Math.hypot(x - cx, y - cy - 25) < 80) {
      if (kind === '💣') score = Math.max(0, score - 10);
      else { score += kind === '👑' ? 15 : 5; burst(cx, cy - 30, kind === '👑' ? '#ffd166' : '#95d5b2'); }
      pop(performance.now());
    }
  });
  const t0 = performance.now(); pop(t0);
  (function frame(now) {
    time = Math.max(0, 30 - (now - t0) / 1000);
    hud.textContent = `${score} puntos · ${Math.ceil(time)}s`;
    if (time <= 0) { win(el, back, 'Atrapa al topo', score).onclick = () => mole(el, back); return; }
    if (now - popAt > Math.max(520, 950 - (30 - time) * 15)) pop(now);
    bg(ctx, '#74c69d', '#2d6a4f');
    for (let i = 0; i < 9; i++) {
      const [x, y] = pos(i);
      ctx.fillStyle = '#5a3a1a'; ctx.beginPath(); ctx.ellipse(x, y + 38, 92, 30, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#3d2610'; ctx.beginPath(); ctx.ellipse(x, y + 34, 72, 21, 0, 0, 7); ctx.fill();
      if (i === active) {
        const rise = Math.min(1, (now - popAt) / 160);
        emoji(ctx, kind === '👑' ? '🐹' : kind, x, y + 38 - 62 * rise, 92);
        if (kind === '👑') emoji(ctx, '👑', x, y - 62 * rise - 18, 46);
      }
    }
    drawParticles(ctx);
    requestAnimationFrame(frame);
  })(t0);
}

export function penalty(el, back) {
  const { cv, ctx, hud, msg } = stage(el, 'Penaltis', '⚽');
  let score = 0, shots = 0, anim = null;
  const zones = [[255, 150], [450, 130], [645, 150], [255, 320], [450, 330], [645, 320]];
  const history = [];
  function draw(keeper = 4, ball = [450, 470], label = '') {
    bg(ctx, '#40916c', '#1b4332');
    ctx.fillStyle = 'rgba(255,255,255,.9)';
    for (let i = 0; i < 6; i++) ctx.fillRect(0, 430 + i * 22, 900, 3);
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 10; ctx.strokeRect(150, 60, 600, 330);
    ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 2;
    for (let x = 180; x < 750; x += 38) { ctx.beginPath(); ctx.moveTo(x, 60); ctx.lineTo(x, 390); ctx.stroke(); }
    for (let y = 95; y < 390; y += 38) { ctx.beginPath(); ctx.moveTo(150, y); ctx.lineTo(750, y); ctx.stroke(); }
    const [kx, ky] = zones[keeper];
    emoji(ctx, '🧤', kx, ky, 96);
    emoji(ctx, '⚽', ball[0], ball[1], 62);
    if (label) { ctx.font = '900 54px system-ui'; ctx.fillStyle = '#ffd166'; ctx.strokeStyle = '#14213d'; ctx.lineWidth = 8; ctx.strokeText(label, 450, 500); ctx.fillText(label, 450, 500); }
    drawParticles(ctx);
  }
  function ready(text) {
    hud.textContent = `${shots}/5 tiros · ${score} puntos`;
    msg.textContent = text;
    draw();
  }
  tap(cv, (x, y) => {
    if (anim || shots >= 5) return;
    const zone = zones.findIndex(([zx, zy]) => Math.abs(x - zx) < 105 && Math.abs(y - zy) < 90);
    if (zone < 0) return;
    // El portero aprende: se lanza más a tus zonas favoritas.
    const fav = history.length && Math.random() < .45 ? history[Math.floor(Math.random() * history.length)] : Math.floor(Math.random() * 6);
    history.push(zone); shots++;
    const start = performance.now();
    anim = setInterval(() => {
      const t = Math.min(1, (performance.now() - start) / 480);
      const bx = 450 + (zones[zone][0] - 450) * t, by = 470 + (zones[zone][1] - 470) * t;
      draw(fav, [bx, by]);
      if (t >= 1) {
        clearInterval(anim); anim = null;
        const goal = zone !== fav;
        if (goal) { score += 10; burst(zones[zone][0], zones[zone][1], '#ffd166', 36); }
        draw(fav, zones[zone], goal ? '¡GOOOL!' : '¡PARADA!');
        setTimeout(() => shots >= 5 ? win(el, back, 'Penaltis', score).onclick = () => penalty(el, back)
          : ready(goal ? '¡Gol! El portero está aprendiendo tus esquinas…' : 'Parada. Cambia de esquina.'), 950);
      }
    }, 16);
  });
  ready('Toca una zona de la portería para chutar.');
}

export function carRace(el, back) {
  const { cv, ctx, hud, msg, controls } = stage(el, 'Carrera de coches', '🏎️');
  msg.textContent = 'Cambia de carril, recoge monedas y esquiva conos.';
  controls.innerHTML = '<button id="left" style="font-size:2rem;min-width:110px">⬅️</button><button id="right" style="font-size:2rem;min-width:110px">➡️</button>';
  let lane = 1, carX = 450, tilt = 0, score = 0, time = 30, speed = 5, items = [], lastSpawn = 0;
  controls.querySelector('#left').onclick = () => lane = Math.max(0, lane - 1);
  controls.querySelector('#right').onclick = () => lane = Math.min(2, lane + 1);
  tap(cv, x => lane = x < 450 ? Math.max(0, lane - 1) : Math.min(2, lane + 1));
  const laneX = (l, y) => 450 + (l - 1) * (90 + y * .42);
  const t0 = performance.now();
  (function frame(now) {
    time = Math.max(0, 30 - (now - t0) / 1000);
    speed = 5 + (30 - time) * .22;
    hud.textContent = `${score} puntos · ${Math.ceil(time)}s`;
    if (time <= 0) { win(el, back, 'Carrera de coches', score).onclick = () => carRace(el, back); return; }
    if (now - lastSpawn > 620) { lastSpawn = now; items.push({ lane: Math.floor(Math.random() * 3), y: -30, coin: Math.random() < .35 }); }
    bg(ctx, '#87ceeb', '#caf0f8');
    emoji(ctx, '☀️', 810, 70, 70); emoji(ctx, '🌳', 70, 300, 90); emoji(ctx, '🌳', 835, 340, 90);
    ctx.fillStyle = '#343a40';
    ctx.beginPath(); ctx.moveTo(360, 90); ctx.lineTo(540, 90); ctx.lineTo(850, 560); ctx.lineTo(50, 560); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 7; ctx.setLineDash([34, 30]); ctx.lineDashOffset = -now / 12;
    [-.5, .5].forEach(off => { ctx.beginPath(); ctx.moveTo(450 + off * 90, 90); ctx.lineTo(450 + off * 520, 560); ctx.stroke(); });
    ctx.setLineDash([]);
    items = items.filter(it => {
      it.y += speed * (0.5 + it.y / 320);
      const x = laneX(it.lane, Math.max(0, it.y)), size = 26 + it.y * .13;
      emoji(ctx, it.coin ? '🪙' : '🚧', x, it.y, size);
      if (it.y > 440 && it.y < 520 && it.lane === lane) {
        if (it.coin) { score += 5; burst(x, it.y, '#ffd166', 14); }
        else { score = Math.max(0, score - 5); burst(x, it.y, '#ef476f', 18); }
        return false;
      }
      if (it.y >= 580) { if (!it.coin) score += 3; return false; }
      return true;
    });
    const target = laneX(lane, 470);
    tilt = (target - carX) * .002; carX += (target - carX) * .22;
    ctx.save(); ctx.translate(carX, 478); ctx.rotate(tilt);
    ctx.shadowColor = 'rgba(0,0,0,.4)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 10;
    emoji(ctx, '🏎️', 0, 0, 104); ctx.restore();
    drawParticles(ctx);
    requestAnimationFrame(frame);
  })(t0);
}

export function motoJump(el, back) {
  const { cv, ctx, hud, msg, controls } = stage(el, 'Saltos de moto', '🏍️');
  controls.innerHTML = '<button id="jump" style="font-size:1.5rem;width:min(420px,90%)">🚀 SALTAR</button>';
  let score = 0, jumps = 0, x = 40, air = null, done = false, start = performance.now();
  function setup(text) {
    msg.textContent = text; hud.textContent = `${jumps}/5 saltos · ${score} puntos`;
    x = 40; air = null; done = false; start = performance.now();
  }
  controls.querySelector('#jump').onclick = () => {
    if (done || air) return;
    const quality = x >= 520 && x <= 620 ? 20 : x >= 440 && x <= 700 ? 10 : 0;
    air = { t0: performance.now(), from: x, quality };
  };
  setup('Pulsa SALTAR al llegar a la rampa. La zona dorada es perfecta.');
  (function frame(now) {
    bg(ctx, '#90e0ef', '#caf0f8');
    emoji(ctx, '☀️', 100, 75, 72); emoji(ctx, '☁️', 650, 80, 76); emoji(ctx, '🌳', 180, 385, 92);
    ctx.fillStyle = '#95d5b2'; ctx.fillRect(0, 440, 900, 120);
    ctx.fillStyle = '#6c757d'; ctx.fillRect(0, 452, 900, 16);
    ctx.fillStyle = 'rgba(255,209,102,.85)'; ctx.fillRect(520, 446, 100, 10);
    ctx.fillStyle = '#4361ee';
    ctx.beginPath(); ctx.moveTo(560, 452); ctx.lineTo(650, 452); ctx.lineTo(650, 392); ctx.closePath(); ctx.fill();
    emoji(ctx, '🏁', 825, 405, 64);
    let y = 408, rot = 0;
    if (air) {
      const t = Math.min(1, (now - air.t0) / 950);
      x = air.from + (800 - air.from) * t;
      y = 408 - Math.sin(t * Math.PI) * (air.quality === 20 ? 190 : air.quality === 10 ? 130 : 70);
      rot = Math.sin(t * Math.PI) * -.35;
      if (t >= 1 && !done) {
        done = true; jumps++; score += air.quality;
        burst(800, 430, air.quality ? '#ffd166' : '#adb5bd', 26);
        setTimeout(() => jumps >= 5 ? win(el, back, 'Saltos de moto', score).onclick = () => motoJump(el, back)
          : setup(air.quality === 20 ? '🏆 ¡Salto perfecto! +20' : air.quality === 10 ? '👍 Buen salto. +10' : 'Casi… ajusta el momento.'), 650);
      }
    } else if (!done) {
      x = 40 + (now - start) * .42;
      if (x >= 800) { done = true; jumps++; setTimeout(() => jumps >= 5 ? win(el, back, 'Saltos de moto', score).onclick = () => motoJump(el, back) : setup('💨 Sin salto. Pulsa antes de la rampa.'), 500); }
    }
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 12;
    emoji(ctx, '🏍️', 0, 0, 96); ctx.restore();
    drawParticles(ctx);
    if (jumps < 5 || air) requestAnimationFrame(frame);
  })(performance.now());
}
