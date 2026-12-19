import { load, save } from './progress.js';

// Zona de juegos con Phaser 3 (vendor/phaser.min.js, sin conexión).
// Friends Stars usa canvas propio; aquí usamos motor profesional: escenas,
// tweens, partículas, física arcade y entrada táctil unificada.
// Guion de cada juego en docs/guion-juegos.md

let phaserReady = null;
function loadPhaser() {
  if (window.Phaser) return Promise.resolve();
  if (!phaserReady) phaserReady = new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = 'vendor/phaser.min.js'; s.onload = res; s.onerror = rej;
    document.head.appendChild(s);
  });
  return phaserReady;
}

function award(score) {
  const stars = Math.max(1, Math.round(score / 5));
  const p = load(); p.stars += stars; p.played.fun = (p.played.fun || 0) + 1; save(p);
  return stars;
}

async function launch(el, back, title, icon, sceneFactory, msg = '') {
  el.innerHTML = `<section class="game-screen" id="stage-wrap"><div class="hud"><span>${icon} ${title}</span><span id="hud"></span><button id="fullscreen" aria-label="Pantalla completa">⛶</button></div>
  <div style="position:relative;touch-action:none;user-select:none;-webkit-user-select:none"><div id="phaser" style="border-radius:1.5rem;overflow:hidden;box-shadow:0 18px 40px rgba(20,33,61,.25)"></div>
  <button id="exit-game" aria-label="Salir del juego" style="position:absolute;top:12px;left:12px;z-index:5;min-width:56px;min-height:56px;border-radius:50%;background:rgba(29,20,64,.82);color:#ffd23f;border:3px solid #ffd23f;font-size:1.4rem;font-family:'Lilita One',system-ui">✕</button>
  <div id="controls" style="position:absolute;left:0;right:0;bottom:14px;display:flex;justify-content:space-between;padding:0 18px;pointer-events:none;z-index:5"></div></div>
  <p id="msg" aria-live="polite">${msg}</p></section>`;
  const goFull = async () => {
    const w = el.querySelector('#stage-wrap');
    try {
      if (!document.fullscreenElement) await w.requestFullscreen();
      await screen.orientation?.lock?.('landscape').catch(() => {});
    } catch {}
  };
  el.querySelector('#fullscreen').onclick = () => {
    if (document.fullscreenElement) document.exitFullscreen(); else goFull();
  };
  goFull();
  await loadPhaser();
  const hud = el.querySelector('#hud'), controls = el.querySelector('#controls');
  hud.style.cssText = "background:#1d1440;color:#ffd23f;font-family:'Lilita One',system-ui;padding:.45rem 1rem;border-radius:999px;border:3px solid #ffd23f";
  let game;
  el.querySelector('#exit-game').onclick = () => { game?.destroy(true); if (document.fullscreenElement) document.exitFullscreen(); back(); };
  const finish = score => {
    const stars = award(score);
    game?.destroy(true);
    el.innerHTML = `<section class="game-screen celebration"><div class="burst">🏆</div><h2>¡${title}!</h2><p class="big-score">${score} puntos</p><p>⭐ +${stars} estrellas de héroe</p><button id="again">Jugar otra vez</button> <button id="back">Volver a juegos</button></section>`;
    el.querySelector('#back').onclick = back;
    el.querySelector('#again').onclick = () => launch(el, back, title, icon, sceneFactory, msg);
  };
  const SceneClass = sceneFactory({ hud, controls, finish, msg: el.querySelector('#msg') });
  game = new Phaser.Game({
    type: Phaser.AUTO, parent: 'phaser', width: 900, height: 560,
    backgroundColor: '#14213d', scene: SceneClass,
    scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
    physics: { default: 'arcade', arcade: { gravity: { y: 0 }, debug: false } },
    render: { antialias: true }, banner: false,
  });
}

function baseScene(api, { create, update }) {
  return class extends Phaser.Scene {
    constructor() { super('game'); }
    create() {
      // Textura de partícula reutilizable
      const g = this.make.graphics({ x: 0, y: 0 }, false);
      g.fillStyle(0xffffff, 1); g.fillCircle(8, 8, 8); g.generateTexture('dot', 16, 16); g.destroy();
      this.boom = (x, y, tint = 0xffd166, n = 24) => {
        const e = this.add.particles(x, y, 'dot', {
          speed: { min: 60, max: 320 }, lifespan: 650, quantity: 0,
          scale: { start: .9, end: 0 }, tint, emitting: false,
        });
        e.explode(n); this.time.delayedCall(800, () => e.destroy());
      };
      this.emoji = (e, x, y, size = 80) => this.add.text(x, y, e, { fontSize: size + 'px' }).setOrigin(.5);
      this.gradient = (top, bottom) => {
        const gr = this.make.graphics({ x: 0, y: 0 }, false);
        gr.fillGradientStyle(top, top, bottom, bottom, 1); gr.fillRect(0, 0, 900, 560);
        gr.generateTexture('bg' + top, 900, 560); gr.destroy();
        return this.add.image(450, 280, 'bg' + top).setDepth(-10);
      };
      create.call(this, api);
    }
    update(time, delta) { update?.call(this, api, time, delta); }
  };
}

export const starCatch = (el, back) => launch(el, back, 'Atrapa la estrella', '⭐', api => baseScene(api, {
  create({ hud, finish }) {
    this.gradient(0x0b132b, 0x4361ee);
    for (let i = 0; i < 80; i++) {
      const s = this.add.circle(Phaser.Math.Between(0, 900), Phaser.Math.Between(0, 560), Phaser.Math.Between(1, 3), 0xffffff, .8);
      this.tweens.add({ targets: s, alpha: .15, duration: Phaser.Math.Between(500, 1400), yoyo: true, repeat: -1 });
    }
    let score = 0, combo = 1, time = 30;
    const star = this.emoji('⭐', 450, 280, 110).setInteractive({ useHandCursor: true });
    star.setShadow(0, 0, '#ffd166', 35, true, true);
    this.tweens.add({ targets: star, scale: 1.18, duration: 320, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    let mover;
    const move = () => {
      star.setPosition(Phaser.Math.Between(90, 810), Phaser.Math.Between(90, 470));
      mover?.remove();
      mover = this.time.delayedCall(Math.max(650, 1350 - (30 - time) * 24), () => { combo = 1; move(); });
    };
    star.on('pointerdown', () => {
      score += 5 * combo; combo = Math.min(3, combo + 1);
      this.boom(star.x, star.y); this.cameras.main.shake(70, .002); move();
    });
    this.time.addEvent({ delay: 1000, repeat: 29, callback: () => { time--; if (time <= 0) finish(score); } });
    this.events.on('update', () => hud.textContent = `${score} puntos · combo x${combo} · ${time}s`);
  },
}), 'Toca la estrella dorada. ¡Encadena aciertos para multiplicar!');

export const emojiMemory = (el, back) => launch(el, back, 'Memoria de emojis', '🧠', api => baseScene(api, {
  create({ hud, finish }) {
    this.gradient(0x3a0ca3, 0x7209b7);
    const emojis = ['🦊', '🐢', '🚀', '🍎', '⚽', '🎸'];
    const deck = Phaser.Utils.Array.Shuffle([...emojis, ...emojis]);
    let open = [], matched = 0, moves = 0, lock = false;
    hud.textContent = '0/6 parejas';
    deck.forEach((e, i) => {
      const x = 140 + (i % 4) * 210, y = 130 + Math.floor(i / 4) * 165;
      const card = this.add.container(x, y);
      const face = this.add.rectangle(0, 0, 165, 140, 0xffd166).setStrokeStyle(5, 0xffffff);
      const label = this.emoji('⭐', 0, 0, 58);
      card.add([face, label]); card.setSize(165, 140).setInteractive({ useHandCursor: true });
      card.e = e; card.open = false;
      card.on('pointerdown', () => {
        if (lock || card.open) return;
        card.open = true; open.push(card);
        this.tweens.add({ targets: card, scaleX: 0, duration: 140, yoyo: true,
          onYoyo: () => { face.setFillStyle(0xffffff); label.setText(e).setFontSize(76); } });
        if (open.length === 2) {
          moves++; lock = true;
          const [a, b] = open;
          if (a.e === b.e) {
            this.time.delayedCall(330, () => {
              [a, b].forEach(c => { c.list[0].setFillStyle(0x06d6a0); this.boom(c.x, c.y, 0x06d6a0, 18);
                this.tweens.add({ targets: c, scale: 1.12, duration: 160, yoyo: true }); });
              matched++; open = []; lock = false;
              hud.textContent = `${matched}/6 parejas · ${moves} intentos`;
              if (matched === 6) this.time.delayedCall(700, () => finish(Math.max(15, 80 - moves * 3)));
            });
          } else {
            this.time.delayedCall(820, () => {
              [a, b].forEach(c => { c.open = false;
                this.tweens.add({ targets: c, x: c.x + 9, duration: 55, yoyo: true, repeat: 3 });
                this.tweens.add({ targets: c, scaleX: 0, duration: 140, yoyo: true,
                  onYoyo: () => { c.list[0].setFillStyle(0xffd166); c.list[1].setText('⭐').setFontSize(58); } }); });
              open = []; lock = false;
              hud.textContent = `${matched}/6 parejas · ${moves} intentos`;
            });
          }
        }
      });
    });
  },
}), 'Gira dos cartas y encuentra las 6 parejas.');

export const simon = (el, back) => launch(el, back, 'Simón dice', '🎵', api => baseScene(api, {
  create({ hud, finish, msg }) {
    this.gradient(0x14213d, 0x3a0ca3);
    const defs = [[0xef476f, 300, 165, '🔴', 523], [0x4361ee, 600, 165, '🔵', 659],
                  [0x06d6a0, 300, 395, '🟢', 784], [0xffd166, 600, 395, '🟡', 1047]];
    let seq = [], step = 0, score = 0, accepting = false;
    const audio = new (window.AudioContext || window.webkitAudioContext)();
    const tone = f => { const o = audio.createOscillator(), g = audio.createGain();
      o.frequency.value = f; o.connect(g); g.connect(audio.destination);
      g.gain.setValueAtTime(.18, audio.currentTime);
      g.gain.exponentialRampToValueAtTime(.001, audio.currentTime + .35);
      o.start(); o.stop(audio.currentTime + .36); };
    const pads = defs.map(([color, x, y, icon, freq], i) => {
      const pad = this.add.rectangle(x, y, 255, 195, color, .45).setStrokeStyle(5, 0xffffff, .5)
        .setInteractive({ useHandCursor: true });
      this.emoji(icon, x, y, 66);
      pad.flash = () => { tone(freq); pad.setFillStyle(color, 1); pad.setScale(1.05);
        this.time.delayedCall(360, () => { pad.setFillStyle(color, .45); pad.setScale(1); }); };
      pad.on('pointerdown', () => {
        if (!accepting) return;
        pad.flash();
        if (i === seq[step]) { step++;
          if (step === seq.length) { score += seq.length * 5; accepting = false;
            msg.textContent = '¡Muy bien! Nivel siguiente…';
            this.time.delayedCall(800, next); } }
        else { accepting = false; this.cameras.main.flash(250, 239, 71, 111);
          msg.textContent = '¡Casi! Esa no era.';
          this.time.delayedCall(850, () => finish(score)); }
      });
      return pad;
    });
    const playSeq = () => {
      accepting = false; hud.textContent = `${score} puntos`;
      msg.textContent = `Nivel ${seq.length}: mira y escucha…`;
      seq.forEach((v, i) => this.time.delayedCall(540 * (i + 1), () => pads[v].flash()));
      this.time.delayedCall(540 * (seq.length + 1), () => {
        msg.textContent = '¡Tu turno! Repite la secuencia.'; step = 0; accepting = true; });
    };
    const next = () => { seq.push(Phaser.Math.Between(0, 3)); playSeq(); };
    this.time.delayedCall(600, next);
  },
}));

export const mole = (el, back) => launch(el, back, 'Atrapa al topo', '🐹', api => baseScene(api, {
  create({ hud, finish }) {
    this.gradient(0x74c69d, 0x2d6a4f);
    let score = 0, time = 30, active = null;
    const pos = i => [180 + (i % 3) * 270, 150 + Math.floor(i / 3) * 165];
    for (let i = 0; i < 9; i++) {
      const [x, y] = pos(i);
      this.add.ellipse(x, y + 40, 190, 58, 0x5a3a1a);
      this.add.ellipse(x, y + 36, 148, 42, 0x3d2610);
    }
    const pop = () => {
      active?.destroy();
      const i = Phaser.Math.Between(0, 8), [x, y] = pos(i);
      const r = Math.random(), kind = r < .12 ? 'crown' : r < .24 ? 'bomb' : 'mole';
      active = this.add.container(x, y + 46);
      const body = this.emoji(kind === 'bomb' ? '💣' : '🐹', 0, 0, 98);
      active.add(body);
      if (kind === 'crown') active.add(this.emoji('👑', 0, -62, 48));
      active.setSize(150, 130).setInteractive({ useHandCursor: true });
      this.tweens.add({ targets: active, y: y - 22, duration: 170, ease: 'Back.easeOut' });
      active.on('pointerdown', () => {
        if (kind === 'bomb') { score = Math.max(0, score - 10); this.cameras.main.shake(160, .006); }
        else { score += kind === 'crown' ? 15 : 5; this.boom(x, y - 25, kind === 'crown' ? 0xffd166 : 0x95d5b2); }
        pop();
      });
      this.time.delayedCall(Math.max(950, 1650 - (30 - time) * 24), () => { if (active?.active) pop(); });
    };
    pop();
    this.time.addEvent({ delay: 1000, repeat: 29, callback: () => { time--; if (time <= 0) finish(score); } });
    this.events.on('update', () => hud.textContent = `${score} puntos · ${time}s`);
  },
}), 'Toca los topos. El de la corona vale triple; evita la bomba.');

