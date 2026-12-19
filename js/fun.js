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

export const penalty = (el, back) => launch(el, back, 'Penaltis', '⚽', api => baseScene(api, {
  create({ hud, finish, msg }) {
    this.gradient(0x40916c, 0x1b4332);
    // Grada y focos
    const g = this.add.graphics();
    g.fillStyle(0x14213d, .85); g.fillRect(0, 0, 900, 54);
    for (let i = 0; i < 60; i++) this.emoji(['👏','🎉','🙌'][i % 3], 20 + i * 15, 27, 20);
    g.lineStyle(12, 0xffffff, 1); g.strokeRect(150, 70, 600, 320);
    g.lineStyle(2, 0xffffff, .35);
    for (let x = 188; x < 750; x += 38) g.lineBetween(x, 70, x, 390);
    for (let y = 108; y < 390; y += 38) g.lineBetween(150, y, 750, y);
    // Césped con franjas en perspectiva y área
    for (let i = 0; i < 6; i++) { g.fillStyle(i % 2 ? 0x2d6a4f : 0x40916c, .55); g.fillRect(0, 392 + i * 28, 900, 28); }
    g.lineStyle(5, 0xffffff, .9); g.lineBetween(60, 452, 840, 452);
    g.strokeRect(230, 392, 440, 60);
    g.fillStyle(0xffffff, 1); g.fillCircle(450, 482, 7);
    const zones = [[255, 155], [450, 140], [645, 155], [255, 325], [450, 335], [645, 325]];
    let score = 0, shots = 0, busy = false;
    const history = [];
    // Portero dibujado: cuerpo, cabeza, brazos y guantes
    const keeper = this.add.container(450, 300);
    const kg = this.add.graphics();
    kg.fillStyle(0xef476f, 1); kg.fillRoundedRect(-42, -52, 84, 96, 22);       // camiseta
    kg.fillStyle(0x14213d, 1); kg.fillRoundedRect(-40, 40, 80, 42, 10);        // pantalón
    kg.fillStyle(0xffd6a5, 1); kg.fillCircle(0, -82, 30);                      // cabeza
    kg.fillStyle(0x3d2610, 1); kg.fillEllipse(0, -100, 62, 30);                 // pelo
    kg.fillStyle(0x14213d, 1); kg.fillCircle(-11, -82, 4); kg.fillCircle(11, -82, 4);
    kg.lineStyle(17, 0xef476f, 1); kg.lineBetween(-40, -38, -88, -6); kg.lineBetween(40, -38, 88, -6); // brazos
    keeper.add(kg);
    keeper.add(this.emoji('🧤', -96, -2, 52)); keeper.add(this.emoji('🧤', 96, -2, 52));
    this.tweens.add({ targets: keeper, x: 432, duration: 520, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    const ball = this.emoji('⚽', 450, 482, 68);
    ball.setShadow(0, 10, 'rgba(0,0,0,.4)', 10, true, true);
    const label = this.add.text(450, 520, '', { fontFamily: 'system-ui', fontSize: '50px', fontStyle: '900', color: '#ffd166', stroke: '#14213d', strokeThickness: 8 }).setOrigin(.5);
    const ready = text => { hud.textContent = `${shots}/5 tiros · ${score} puntos`; msg.textContent = text; };
    // Trazar la ruta del balón con el dedo
    let path = [], drawing = false;
    const trail = this.add.graphics();
    this.input.on('pointerdown', p => { if (!busy && shots < 5) { drawing = true; path = [{ x: p.x, y: p.y }]; } });
    this.input.on('pointermove', p => {
      if (!drawing) return;
      path.push({ x: p.x, y: p.y });
      trail.clear(); trail.lineStyle(7, 0xffd166, .95);
      trail.beginPath(); trail.moveTo(450, 482);
      path.forEach(pt => trail.lineTo(pt.x, pt.y)); trail.strokePath();
    });
    this.input.on('pointerup', p => {
      if (!drawing) return; drawing = false; trail.clear();
      if (busy || shots >= 5) return;
      const end = path[path.length - 1] || { x: p.x, y: p.y };
      // Zona destino según el final del trazo
      let zone = 0, best = 1e9;
      zones.forEach(([zx, zy], i) => { const d = Math.hypot(end.x - zx, end.y - zy); if (d < best) { best = d; zone = i; } });
      busy = true; shots++; label.setText('');
      const power = Math.min(1, path.length / 26);
      const fav = power < .35 ? zone : history.length && Math.random() < .45
        ? history[Phaser.Math.Between(0, history.length - 1)] : Phaser.Math.Between(0, 5);
      history.push(zone);
      this.tweens.killTweensOf(keeper);
      this.tweens.add({ targets: keeper, x: zones[fav][0], y: zones[fav][1] + 28,
        angle: zones[fav][0] < 450 ? -38 : zones[fav][0] > 450 ? 38 : 0,
        duration: 460, ease: 'Cubic.easeOut' });
      // El balón sigue la ruta trazada (o recta a la zona si el trazo es corto)
      const pts = path.length > 4 ? path.filter((_, i) => i % 2 === 0) : [{ x: zones[zone][0], y: zones[zone][1] }];
      pts.push({ x: zones[zone][0], y: zones[zone][1] });
      const curve = new Phaser.Curves.Spline([{ x: 450, y: 482 }, ...pts]);
      const follower = { t: 0 };
      this.tweens.add({ targets: follower, t: 1, duration: 520, ease: 'Cubic.easeIn',
        onUpdate: () => { const pt = curve.getPoint(follower.t); ball.setPosition(pt.x, pt.y); ball.angle += 14; ball.setScale(1 - follower.t * .3); },
        onComplete: () => {
          const goal = zone !== fav;
          if (goal) { score += 10; this.boom(zones[zone][0], zones[zone][1], 0xffd166, 44); label.setText('¡GOOOL!'); }
          else { label.setText('¡PARADA!'); this.cameras.main.shake(150, .005); }
          this.time.delayedCall(1050, () => {
            if (shots >= 5) return finish(score);
            ball.setPosition(450, 482).setScale(1).setAngle(0);
            keeper.setPosition(450, 300).setAngle(0); label.setText(''); busy = false;
            this.tweens.add({ targets: keeper, x: 432, duration: 520, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
            ready(goal ? '¡Gol! Traza otra ruta con efecto…' : 'Parada. Traza la ruta a otra esquina.');
          });
        } });
    });
    ready('Traza la ruta del balón con el dedo: trazo largo y rápido = tiro potente.');
  },
}));

export const carRace = (el, back) => launch(el, back, 'Gran Carrera Héroe', '🏎️', api => baseScene(api, {
  create({ hud, finish, controls, msg }) {
    const CIRCUITS = [
      { name: '🏙️ Ciudad', sky: [0x87ceeb, 0xcaf0f8], grass: [0x95d5b2, 0x74c69d], curve: 1, rivals: 6, time: 45 },
      { name: '🏖️ Playa', sky: [0xffd6a5, 0xfff3b0], grass: [0xffe5b4, 0xf4d58d], curve: 1.5, rivals: 8, time: 45 },
      { name: '⛰️ Montaña', sky: [0x90e0ef, 0xe0fbfc], grass: [0x6a994e, 0x386641], curve: 2.1, rivals: 10, time: 50 },
    ];
    let circuit = null, state = 'menu';
    let score = 0, time = 45, speed = 0, position = 0, playerX = 0, steer = 0, overtaken = 0, crashes = 0, turbo = 0;
    let rivals = [];
    const records = JSON.parse(localStorage.getItem('lp-race-records') || '{}');
    const road = this.add.graphics().setDepth(0);
    const drawCar = (color, hero = false) => {
      const g = this.add.graphics();
      g.fillStyle(0x000000, .35); g.fillEllipse(0, 58, 210, 34);
      g.fillStyle(0x111111, 1); g.fillRoundedRect(-104, 6, 42, 58, 12); g.fillRoundedRect(62, 6, 42, 58, 12);
      g.fillStyle(color, 1); g.fillRoundedRect(-92, -38, 184, 96, 30);
      g.fillStyle(0x14213d, 1); g.fillRoundedRect(-62, -86, 124, 58, 22);
      g.fillStyle(0x90e0ef, .85); g.fillRoundedRect(-52, -78, 104, 30, 14);
      g.fillStyle(0x111111, 1); g.fillRoundedRect(-108, -102, 216, 20, 9);
      g.fillStyle(0xffd166, 1); g.fillRoundedRect(-84, -8, 52, 18, 8); g.fillRoundedRect(32, -8, 52, 18, 8);
      g.fillStyle(0xffffff, 1); g.fillRoundedRect(-34, 26, 68, 24, 6);
      const c = this.add.container(450, 470, [g]).setDepth(20);
      // Piloto estilo Friends Stars: bolita con ojos, mejillas y gorro
      const pg = this.add.graphics();
      const skin = hero ? 0xffd23f : [0x2f9bff, 0xff5aa8, 0x4ee06b, 0xb04dff, 0xff8a3d][Math.floor(Math.random() * 5)];
      pg.fillStyle(skin, 1); pg.fillCircle(0, -78, 34);
      pg.fillStyle(0xffffff, 1); pg.fillCircle(-12, -84, 10); pg.fillCircle(12, -84, 10);
      pg.fillStyle(0x1d1440, 1); pg.fillCircle(-12, -82, 5); pg.fillCircle(12, -82, 5);
      pg.fillStyle(0xff8fc7, .9); pg.fillCircle(-22, -66, 7); pg.fillCircle(22, -66, 7);
      pg.lineStyle(4, 0x1d1440, 1); pg.beginPath(); pg.arc(0, -70, 11, .15 * Math.PI, .85 * Math.PI); pg.strokePath();
      pg.fillStyle(hero ? 0xff4d5e : 0x1d1440, 1); pg.fillEllipse(0, -106, 72, 30);
      pg.fillRoundedRect(-8, -124, 16, 14, 5);
      c.add(pg);
      if (hero) c.add(this.add.text(0, 38, 'HERO', { fontFamily: '"Lilita One",system-ui', fontSize: '17px', color: '#1d1440' }).setOrigin(.5));
      return c;
    };
    const hero = drawCar(0xef233c, true);
    let rivalSprites = [];
    const curveAt = z => (Math.sin(z / 2600) * 1.6 + Math.sin(z / 1100) * .7) * (circuit?.curve || 1);
    // Menú de circuitos
    const menu = this.add.container(0, 0).setDepth(30);
    const title = this.add.text(450, 92, 'GRAN CARRERA HÉROE', { fontFamily: '"Lilita One",system-ui', fontSize: '58px', color: '#ffd23f', stroke: '#1d1440', strokeThickness: 10 }).setOrigin(.5);
    menu.add(title);
    CIRCUITS.forEach((c, i) => {
      const x = 225 + i * 225;
      const card = this.add.rectangle(x, 300, 205, 230, 0x2a1b5e, .97).setStrokeStyle(6, 0xffd23f)
        .setInteractive({ useHandCursor: true });
      const label = this.add.text(x, 245, c.name, { fontFamily: '"Lilita One",system-ui', fontSize: '31px', color: '#ffffff' }).setOrigin(.5);
      const rec = this.add.text(x, 315, records[c.name] ? `🏆 Récord: ${records[c.name]}` : 'Sin récord aún',
        { fontFamily: '"Lilita One",system-ui', fontSize: '21px', color: '#7ff0ff' }).setOrigin(.5);
      const diff = this.add.text(x, 360, '⭐'.repeat(i + 1), { fontSize: '30px' }).setOrigin(.5);
      menu.add([card, label, rec, diff]);
      card.on('pointerdown', () => startRace(c));
    });
    msg.textContent = 'Elige circuito. Adelanta sin chocar; las llamas dan turbo.';
    hud.textContent = 'Gran Carrera Héroe';
    const startRace = c => {
      circuit = c; menu.destroy(); state = 'countdown';
      time = c.time; score = 0; speed = 0; position = 0; playerX = 0; overtaken = 0; crashes = 0; turbo = 0;
      rivals = Array.from({ length: c.rivals }, (_, i) => ({
        z: 1000 + i * 1250 + Math.random() * 450,
        lane: [-0.55, 0, 0.55][i % 3],
        color: [0x4361ee, 0xffd166, 0x06d6a0, 0x7209b7, 0xf72585][i % 5], passed: false,
      }));
      rivalSprites = rivals.map(r => drawCar(r.color));
      controls.innerHTML = '<button id="left" style="pointer-events:auto;font-size:2.4rem;min-width:96px;min-height:96px;border-radius:50%;background:rgba(255,255,255,.28);border:3px solid rgba(255,255,255,.7)">⬅️</button><button id="right" style="pointer-events:auto;font-size:2.4rem;min-width:96px;min-height:96px;border-radius:50%;background:rgba(255,255,255,.28);border:3px solid rgba(255,255,255,.7)">➡️</button>';
      const hold = (id, v) => { const b = controls.querySelector(id);
        b.onpointerdown = e => { e.preventDefault(); steer = v; };
        b.onpointerup = b.onpointerleave = () => { if (steer === v) steer = 0; }; };
      hold('#left', -1); hold('#right', 1);
      let n = 3;
      const count = this.add.text(450, 250, '3', { fontFamily: 'system-ui', fontSize: '130px', fontStyle: '900', color: '#ffd166', stroke: '#14213d', strokeThickness: 12 }).setOrigin(.5).setDepth(40);
      const tick = () => {
        if (n > 0) { count.setText(String(n)); this.tweens.add({ targets: count, scale: 1.35, duration: 300, yoyo: true }); n--; this.time.delayedCall(750, tick); }
        else { count.setText('¡VAMOS!'); state = 'race';
          this.time.delayedCall(600, () => count.destroy());
          this.time.addEvent({ delay: 1000, repeat: time - 1, callback: () => {
            time--;
            if (time <= 0) {
              const pos = Math.max(1, circuit.rivals + 1 - overtaken + crashes);
              score += Math.max(0, (circuit.rivals + 1 - pos)) * 5;
              if (!records[circuit.name] || score > records[circuit.name]) {
                records[circuit.name] = score;
                localStorage.setItem('lp-race-records', JSON.stringify(records));
              }
              msg.textContent = `🏁 Posición ${pos}º de ${circuit.rivals + 1} en ${circuit.name}`;
              finish(score);
            } } });
        }
      };
      tick();
    };
    this.input.on('pointerdown', p => { if (state === 'race') steer = p.x < 450 ? -1 : 1; });
    this.input.on('pointerup', () => steer = 0);
    this.events.on('update', (t, delta) => {
      const c = circuit || CIRCUITS[0];
      road.clear();
      if (state === 'menu') { road.fillGradientStyle(0x1d1440, 0x1d1440, 0x3a0ca3, 0x3a0ca3, 1); road.fillRect(0, 0, 900, 560); hero.setPosition(450, 478); return; }
      road.fillGradientStyle(c.sky[0], c.sky[0], c.sky[1], c.sky[1], 1); road.fillRect(0, 0, 900, 215);
      road.fillStyle(0xffd166, 1); road.fillCircle(805, 62, 34);
      const dt = delta / 1000;
      if (state === 'race') {
        turbo = Math.max(0, turbo - dt);
        speed = Math.min(turbo > 0 ? 340 : 265, speed + dt * (turbo > 0 ? 130 : 55));
        position += speed * dt * 9;
        playerX = Phaser.Math.Clamp(playerX + steer * dt * 1.7 - curveAt(position) * dt * .16, -1.25, 1.25);
        hud.textContent = `${score} pts · ${Math.round(speed)} km/h · posición ${Math.max(1, c.rivals + 1 - overtaken + crashes)}º · ${time}s${turbo > 0 ? ' 🔥' : ''}`;
      }
      let x = 450 - playerX * 300, dx = 0;
      for (let i = 24; i >= 0; i--) {
        const z = position + i * 160;
        const scale = 1 / (1 + i * .16);
        const y = 560 - i * 14 * (1 + i * .045);
        const w = 430 * scale + 30;
        const cx = x + dx;
        dx += curveAt(z) * scale * 26;
        const alt = Math.floor(z / 320) % 2;
        road.fillStyle(alt ? c.grass[0] : c.grass[1], 1); road.fillRect(0, y - 31, 900, 34);
        road.fillStyle(alt ? 0xffffff : 0xef476f, 1);
        road.fillRect(cx - w - 26 * scale, y - 31, 26 * scale, 34);
        road.fillRect(cx + w, y - 31, 26 * scale, 34);
        road.fillStyle(alt ? 0x343a40 : 0x3d434b, 1);
        road.fillRect(cx - w, y - 31, w * 2, 34);
        if (alt) { road.fillStyle(0xffd166, 1); road.fillRect(cx - 4 * scale, y - 31, 8 * scale, 34); }
        // Llamas de turbo en la carretera
        if (Math.floor(z / 1600) !== Math.floor((z - 160) / 1600) && i > 2 && i < 22) {
          const fx = cx + Math.sin(z) * w * .5;
          road.fillStyle(0xff8500, 1); road.fillCircle(fx, y - 26, 8 + scale * 20); road.fillStyle(0xffd166, 1); road.fillCircle(fx, y - 26, 4 + scale * 10);
          if (state === 'race' && i <= 3 && Math.abs(playerX - Math.sin(z) * .5) < .3 && turbo <= 0) {
            turbo = 2.2; score += 5; this.boom(hero.x, 430, 0xff8500, 26);
          }
        }
      }
      hero.x = 450 + playerX * 90;
      hero.angle = steer * 7;
      hero.y = 470 + Math.sin(t / 90) * 2;
      if (turbo > 0) this.boom(hero.x, 530, 0xff8500, 2);
      rivals.forEach((r, i) => {
        const dz = r.z - position;
        const sp = rivalSprites[i];
        if (!sp) return;
        if (dz < -220) { r.z = position + 7500 + Math.random() * 2500;
          r.lane = [-0.55, 0, 0.55][Phaser.Math.Between(0, 2)]; r.passed = false; }
        const scale = Phaser.Math.Clamp(620 / Math.max(160, dz), .08, 1.05);
        const y = 215 + (1 - Math.min(1, dz / 6500)) * 285;
        const curveShift = curveAt(r.z) * (1 - scale) * 130;
        sp.setPosition(450 + (r.lane - playerX * .55) * 330 * scale + curveShift, y).setScale(scale);
        sp.setVisible(dz > -120 && dz < 6800).setDepth(10 - scale);
        if (state === 'race' && !r.passed && dz < 60 && dz > -160) {
          r.passed = true;
          if (Math.abs(r.lane - playerX) < .34) {
            crashes++; score = Math.max(0, score - 8); speed = Math.max(70, speed - 90);
            this.boom(hero.x, 450, 0xef476f, 26); this.cameras.main.shake(200, .008);
          } else { overtaken++; score += 15; this.boom(hero.x, 420, 0xffd166, 20); }
        }
      });
      hero.setDepth(20);
    });
  },
}), 'Elige circuito y adelanta sin chocar.');

export const motoJump = (el, back) => launch(el, back, 'Saltos de moto', '🏍️', api => baseScene(api, {
  create({ hud, finish, msg, controls }) {
    this.gradient(0x90e0ef, 0xcaf0f8);
    this.emoji('☀️', 100, 74, 74); this.emoji('☁️', 650, 78, 78); this.emoji('🌳', 175, 382, 94);
    const g = this.add.graphics();
    g.fillStyle(0x95d5b2, 1); g.fillRect(0, 440, 900, 120);
    g.fillStyle(0x6c757d, 1); g.fillRect(0, 452, 900, 16);
    g.fillStyle(0xffd166, .9); g.fillRect(520, 444, 100, 10);
    g.fillStyle(0x4361ee, 1); g.fillTriangle(560, 452, 652, 452, 652, 390);
    this.emoji('🏁', 828, 402, 66);
    let score = 0, jumps = 0, state = 'ride';
    const moto = this.physics.add.sprite(50, 408).setVisible(false);
    const motoEmoji = this.emoji('🏍️', 50, 408, 100);
    motoEmoji.setShadow(0, 12, 'rgba(0,0,0,.35)', 12, true, true);
    controls.style.justifyContent='flex-end'; controls.innerHTML = '<button id="jump" style="pointer-events:auto;font-size:1.6rem;min-width:150px;min-height:96px;border-radius:999px;background:rgba(255,209,102,.92);border:3px solid #fff">🚀 SALTAR</button>';
    const setup = text => {
      msg.textContent = text; hud.textContent = `${jumps}/5 saltos · ${score} puntos`;
      motoEmoji.setPosition(50, 408).setAngle(0); state = 'ride';
    };
    controls.querySelector('#jump').onclick = () => {
      if (state !== 'ride') return;
      const x = motoEmoji.x;
      const quality = x >= 520 && x <= 620 ? 20 : x >= 440 && x <= 700 ? 10 : 0;
      state = 'air';
      this.tweens.add({ targets: motoEmoji, x: 802, duration: 950, ease: 'Linear' });
      this.tweens.add({ targets: motoEmoji, y: 408 - (quality === 20 ? 195 : quality === 10 ? 135 : 72),
        duration: 475, yoyo: true, ease: 'Sine.easeOut',
        onComplete: () => {
          jumps++; score += quality;
          this.boom(802, 432, quality ? 0xffd166 : 0xadb5bd, 28);
          this.time.delayedCall(650, () => jumps >= 5 ? finish(score)
            : setup(quality === 20 ? '🏆 ¡Salto perfecto! +20' : quality === 10 ? '👍 Buen salto. +10' : 'Casi… ajusta el momento.'));
        } });
      this.tweens.add({ targets: motoEmoji, angle: -22, duration: 475, yoyo: true, ease: 'Sine.easeInOut' });
    };
    setup('Pulsa SALTAR al llegar a la rampa. La zona dorada es perfecta.');
    this.events.on('update', (time, delta) => {
      if (state === 'ride') {
        motoEmoji.x += delta * .42;
        if (motoEmoji.x >= 802) { state = 'done'; jumps++;
          this.time.delayedCall(500, () => jumps >= 5 ? finish(score) : setup('💨 Sin salto. Pulsa antes de la rampa.')); }
      }
    });
  },
}));
