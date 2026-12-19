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
  <div style="position:relative"><div id="phaser" style="border-radius:1.5rem;overflow:hidden;box-shadow:0 18px 40px rgba(20,33,61,.25)"></div>
  <div id="controls" style="position:absolute;left:0;right:0;bottom:14px;display:flex;justify-content:space-between;padding:0 18px;pointer-events:none"></div></div>
  <p id="msg" aria-live="polite">${msg}</p></section>`;
  el.querySelector('#fullscreen').onclick = () => {
    const w = el.querySelector('#stage-wrap');
    if (document.fullscreenElement) document.exitFullscreen();
    else w.requestFullscreen?.().catch(() => {});
  };
  await loadPhaser();
  const hud = el.querySelector('#hud'), controls = el.querySelector('#controls');
  let game;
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
      this.time.delayedCall(Math.max(540, 980 - (30 - time) * 16), () => { if (active?.active) pop(); });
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
    g.lineStyle(4, 0xffffff, .8);
    for (let i = 0; i < 5; i++) g.lineBetween(0, 452 + i * 22, 900, 452 + i * 22);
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
      const fav = history.length && Math.random() < .45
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
    ready('Traza con el dedo la ruta del balón hacia la portería.');
  },
}));

export const carRace = (el, back) => launch(el, back, 'Carrera de coches', '🏎️', api => baseScene(api, {
  create({ hud, finish, controls }) {
    this.gradient(0x87ceeb, 0xcaf0f8);
    this.emoji('☀️', 812, 68, 72); this.emoji('🌳', 66, 320, 96); this.emoji('🌳', 838, 350, 96);
    const road = this.add.graphics();
    road.fillStyle(0x343a40, 1);
    road.fillPoints([{ x: 360, y: 90 }, { x: 540, y: 90 }, { x: 855, y: 560 }, { x: 45, y: 560 }], true);
    this.dashes = [];
    for (let i = 0; i < 9; i++) [-.5, .5].forEach(off => {
      const d = this.add.rectangle(450 + off * 120, 90 + i * 58, 9, 34, 0xffd166);
      d.off = off; this.dashes.push(d);
    });
    let lane = 1, score = 0, time = 30, speed = 5;
    const carEmoji = this.add.container(450, 478);
    const cg = this.add.graphics();
    cg.fillStyle(0x000000, .35); cg.fillEllipse(0, 58, 210, 34);                    // sombra
    cg.fillStyle(0x111111, 1); cg.fillRoundedRect(-104, 6, 42, 58, 12); cg.fillRoundedRect(62, 6, 42, 58, 12); // ruedas
    cg.fillStyle(0xef233c, 1); cg.fillRoundedRect(-92, -38, 184, 96, 30);           // carrocería
    cg.fillStyle(0xd90429, 1); cg.fillRoundedRect(-92, 22, 184, 36, 16);            // paragolpes
    cg.fillStyle(0x14213d, 1); cg.fillRoundedRect(-62, -86, 124, 58, 22);           // cabina/cristal
    cg.fillStyle(0x90e0ef, .85); cg.fillRoundedRect(-52, -78, 104, 30, 14);         // luna trasera
    cg.fillStyle(0x111111, 1); cg.fillRoundedRect(-108, -102, 216, 20, 9);          // alerón
    cg.fillRect(-70, -86, 14, 26); cg.fillRect(56, -86, 14, 26);
    cg.fillStyle(0xffd166, 1); cg.fillRoundedRect(-84, -8, 52, 18, 8); cg.fillRoundedRect(32, -8, 52, 18, 8); // faros traseros
    cg.fillStyle(0xffffff, 1); cg.fillRoundedRect(-34, 26, 68, 24, 6);              // matrícula
    cg.fillStyle(0x6c757d, 1); cg.fillCircle(-48, 52, 11); cg.fillCircle(48, 52, 11); // escapes
    carEmoji.add(cg);
    carEmoji.add(this.add.text(0, 38, 'HERO', { fontFamily: 'system-ui', fontSize: '17px', fontStyle: '900', color: '#14213d' }).setOrigin(.5));
    this.tweens.add({ targets: carEmoji, y: 474, duration: 130, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    const items = this.physics.add.group();
    const laneX = (l, y) => 450 + (l - 1) * (92 + Math.max(0, y) * .44);
    controls.innerHTML = '<button id="left" style="pointer-events:auto;font-size:2.4rem;min-width:96px;min-height:96px;border-radius:50%;background:rgba(255,255,255,.28);backdrop-filter:blur(4px);border:3px solid rgba(255,255,255,.7)">⬅️</button><button id="right" style="pointer-events:auto;font-size:2.4rem;min-width:96px;min-height:96px;border-radius:50%;background:rgba(255,255,255,.28);backdrop-filter:blur(4px);border:3px solid rgba(255,255,255,.7)">➡️</button>';
    controls.querySelector('#left').onclick = () => lane = Math.max(0, lane - 1);
    controls.querySelector('#right').onclick = () => lane = Math.min(2, lane + 1);
    this.input.on('pointerdown', p => lane = p.x < 450 ? Math.max(0, lane - 1) : Math.min(2, lane + 1));
    this.time.addEvent({ delay: 640, loop: true, callback: () => {
      const coin = Math.random() < .35, l = Phaser.Math.Between(0, 2);
      const it = this.emoji(coin ? '🪙' : '🚧', laneX(l, 80), 80, 30);
      it.lane = l; it.coin = coin; items.add(it);
    } });
    this.time.addEvent({ delay: 1000, repeat: 29, callback: () => { time--; if (time <= 0) finish(score); } });
    this.events.on('update', () => {
      speed = 5 + (30 - time) * .24;
      hud.textContent = `${score} puntos · ${time}s`;
      this.dashes.forEach(d => { d.y += speed * 1.7; if (d.y > 580) d.y = 80;
        d.x = 450 + d.off * (92 + d.y * .44) * 1.02; d.setScale(.5 + d.y / 620); });
      const target = laneX(lane, 482);
      carEmoji.x += (target - carEmoji.x) * .2;
      carEmoji.angle = Phaser.Math.Clamp((target - carEmoji.x) * .09, -14, 14);
      items.getChildren().slice().forEach(it => {
        it.y += speed * (.55 + it.y / 300);
        it.x = laneX(it.lane, it.y);
        it.setFontSize(28 + it.y * .14);
        if (it.y > 438 && it.y < 525 && it.lane === lane) {
          if (it.coin) { score += 5; this.boom(it.x, it.y, 0xffd166, 16); }
          else { score = Math.max(0, score - 5); this.boom(it.x, it.y, 0xef476f, 20); this.cameras.main.shake(150, .005); }
          it.destroy();
        } else if (it.y >= 585) { if (!it.coin) score += 3; it.destroy(); }
      });
    });
  },
}), 'Cambia de carril, recoge monedas y esquiva conos.');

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
