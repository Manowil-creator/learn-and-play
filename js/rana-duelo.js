// Duelo de la rana (v4.82): la pantalla partida, una charca para cada niño, como en Corta la fruta (fruta-duelo.js). Los dos dan de comer a la vez
// y con las mismas pantallas. Las reglas están en rana.js y los dibujos y los gestos en rana-mesa.js.
import { DUELO, tanda, puntosDuelo, campoDuelo, nivel, camino, mundoDe, AYUDA } from './rana.js';
import { creaMesa } from './rana-mesa.js';
import { campo, cual, dentro, EQUIPOS } from './fruta-duelo.js';
import { ganadas, acabado, campeon } from './frutas.js';
import { unidad, escenaCharca } from './escenarios.js';
import { sfx, haptic } from './audio.js';

const GORRO = ['gorra', 'lana'], BARRO = Array.from({ length: 9 }, (_, i) => [.1 + (i * .37) % .82, .22 + (i * .53) % .62, .055 + (i % 3) * .024]);
export function creaDueloRana(cv, ctx, T, alAcabar) {
  const { text, fxMake, pintaFilo, nota, estrella } = T;
  const nuevo = i => { const esc = escenaCharca(), fx = fxMake(); return { i, esc, fx, mesa: creaMesa(ctx, esc, fx, T), pts: 0, k: 0, fallos: 0, espera: 0, got: 0, come: false, guia: null, barro: 0, dice: '' }; };
  const F = [nuevo(0), nuevo(1)], dedos = new Map(), rondas = []; let fase = 'cuenta', t = 0, W = cv.width, H = cv.height, ultimo = 0, lista = [];
  const sitio = f => { const c = campo(f.i, W, H), u = unidad(c.w, c.h); return { c, u, G: campoDuelo(c.w, c.h, 92 * u) }; };
  // Pone la pantalla que le toca. Quien perdió la ronda anterior, o falla dos veces, ve el camino dibujado
  function ponNivel(f) { const n = lista[f.k % lista.length], N = nivel(n, false), atras = rondas.length && rondas.at(-1)[f.i] < rondas.at(-1)[1 - f.i]; f.n = n; f.mesa.pon(N, sitio(f).G); f.got = 0; f.come = false; f.espera = 0; f.dice = f.fallos ? '' : AYUDA[n] || ''; f.guia = atras || f.fallos >= DUELO.fallos ? camino(N, false) : null; }
  // A la siguiente si ha comido; y tras cuatro fallos también, para que nadie se quede atascado toda la ronda
  function pasa(f) { if (f.come || f.fallos >= DUELO.pasa) { f.k++; f.fallos = 0; } }
  function prepara() { lista = tanda(rondas.length + 1); dedos.clear(); F.forEach(f => { Object.assign(f, { pts: 0, k: 0, fallos: 0, barro: 0 }); f.fx.clear(); ponNivel(f); }); fase = 'cuenta'; t = 0; ultimo = 4; }
  function come(f) {
    const m = f.mesa, u = m.u, x = m.X(m.s.rana.x), y = m.Y(m.s.rana.y), p = puntosDuelo(f.got); f.come = true; m.eatT = DUELO.hueco; m.salto = 1; f.pts += p; f.fallos = 0; f.espera = DUELO.hueco; f.dice = ''; haptic(30); sfx('win');
    f.fx.burst(x, y - 20 * u, '#ff8fab', 18, 420); const ancho = sitio(f).c.w, px = Math.max(90 * u, Math.min(ancho - 90 * u, x)); f.fx.pop(px, y - 80 * u, `¡Ñam! +${p}`); if (f.got === 3) { const o = F[1 - f.i]; o.barro = DUELO.barro; const s = sitio(o).c; o.fx.pop(s.w / 2, s.h * .36, '¡Te han salpicado!', '#ffd9a8'); f.fx.pop(ancho / 2, y - 125 * u, '¡Barro para el otro!', '#8ff0a4'); }
  }
  function falla(f, r) { const m = f.mesa, x = m.X(m.s.c.x), y = m.Y(m.s.c.y), c = sitio(f).c; f.fallos++; f.espera = DUELO.hueco; if (r === 'cae' && m.s.c.y > m.s.H * .9) { sfx('splash'); f.fx.burst(x, c.h * .95, '#bdf0ff', 18, 440); } else { sfx('bad'); f.fx.burst(x, y, '#ff4d6d', 14, 360); } f.dice = r === 'pincha' ? '¡Ay, pincha!' : r === 'sube' ? '¡Se fue volando!' : '¡Otra vez!'; if (f.fallos >= DUELO.pasa) f.dice = '¡Vamos a por otra!'; }
  function juega(f, dt) {
    f.barro = Math.max(0, f.barro - dt);
    if (f.espera > 0) { if ((f.espera -= dt) <= 0) { pasa(f); ponNivel(f); } return; }
    const r = f.mesa.avanza(dt * (f.guia ? .85 : 1), () => { f.got++; }); if (r === 'come') come(f); else if (r) falla(f, r);
  }
  // Si se gira el móvil a media ronda, cada uno repite la pantalla en la que iba
  function mide() { if (cv.width === W && cv.height === H) return; W = cv.width; H = cv.height; dedos.clear(); F.forEach(f => { if (f.espera > 0) pasa(f); ponNivel(f); }); }
  function avanza(dt) {
    t += dt;
    if (fase === 'cuenta') { const n = Math.ceil(3 - t); if (n < ultimo && n > 0) { ultimo = n; nota(440, .12); } if (t >= 3) { fase = 'juego'; t = 0; nota(880, .3); } }
    else if (fase === 'juego') {
      F.forEach(f => juega(f, dt)); const q = Math.ceil(DUELO.seg - t); if (q <= 5 && q < Math.ceil(DUELO.seg - t + dt) && q > 0) nota(520, .1);
      if (t >= DUELO.seg) { dedos.clear(); rondas.push(F.map(f => f.pts)); fase = 'ronda'; t = 0; const [a, b] = rondas.at(-1); F.forEach((f, i) => { f.barro = 0; if (a !== b && i === (a > b ? 0 : 1)) { f.mesa.salto = 1; f.fx.fiesta(campo(i, W, H).w, 40); } }); sfx('win'); }
    } else if (fase === 'ronda' && t >= 3.4) { if (acabado(rondas)) { fase = 'fin'; alAcabar(rondas); } else prepara(); }
  }
  function pintaCampo(f, dt, now) {
    const { c, u } = sitio(f), { w, h } = c, yo = EQUIPOS[f.i], seg = now / 1000;
    ctx.save(); ctx.beginPath(); ctx.rect(c.x, c.y, w, h); ctx.clip(); if (c.gira) { ctx.translate(c.x + w, c.y + h); ctx.rotate(Math.PI); } else ctx.translate(c.x, c.y);
    f.esc.fondo(ctx, w, h, seg, mundoDe(f.n));
    f.mesa.pinta(h, seg, dt, { guia: f.come ? null : f.guia, atenta: fase === 'juego' && !f.espera, oculto: f.espera > 0, gorro: GORRO[f.i] });
    if (f.barro > 0) { ctx.globalAlpha = .9 * Math.min(1, f.barro * 1.6); BARRO.forEach(([x, y, r], i) => { const q = r * Math.min(w, h), yy = y * h + (DUELO.barro - f.barro) * 14 * u; ctx.fillStyle = i % 2 ? '#7a5230' : '#6a4426'; ctx.beginPath(); ctx.arc(x * w, yy, q, 0, 7); ctx.arc(x * w + q * .9, yy + q * .5, q * .45, 0, 7); ctx.fill(); ctx.fillRect(x * w - q * .2, yy, q * .4, q * 1.5); ctx.beginPath(); ctx.arc(x * w, yy + q * 1.5, q * .2, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(255,235,205,.35)'; ctx.beginPath(); ctx.arc(x * w - q * .35, yy - q * .35, q * .2, 0, 7); ctx.fill(); }); ctx.globalAlpha = 1; }
    dedos.forEach(d => { if (d.f === f.i) pintaFilo(ctx, d.trail, u, now); }); f.fx.draw(ctx, dt);
    // Marcador: puntos en grande, segundos y rondas ganadas
    const g = ganadas(rondas), queda = fase === 'juego' ? Math.max(0, Math.ceil(DUELO.seg - t)) : DUELO.seg;
    ctx.fillStyle = 'rgba(29,20,64,.72)'; ctx.beginPath(); ctx.roundRect(w / 2 - 128 * u, 8 * u, 256 * u, 50 * u, 25 * u); ctx.fill();
    text(ctx, String(f.pts), w / 2, 47 * u, 40 * u, yo.c); text(ctx, String(queda), w / 2 - 84 * u, 42 * u, 25 * u, fase === 'juego' && queda <= 5 ? '#ff4d5e' : '#fff');
    for (let k = 0; k < 2; k++) estrella(ctx, w / 2 + (68 + k * 28) * u, 33 * u, 11 * u, k < g[f.i] ? '#ffd23f' : '#6b5a7a');
    if (fase === 'juego' && f.dice) { let z = 19 * u; ctx.font = `${z}px 'Lilita One',system-ui`; z *= Math.min(1, w * .84 / ctx.measureText(f.dice).width); text(ctx, f.dice, w / 2, 82 * u, z); }
    if (fase !== 'juego') { ctx.fillStyle = 'rgba(29,20,64,.45)'; ctx.fillRect(0, 0, w, h); }
    const medio = h * .55;
    if (fase === 'cuenta') { text(ctx, `Ronda ${rondas.length + 1}`, w / 2, medio - 40 * u, 30 * u); const n = Math.max(1, Math.ceil(3 - t)); text(ctx, String(n), w / 2, medio + 40 * u, 76 * u * (1 + (Math.max(0, 3 - t) % 1) * .25), '#ffd23f'); text(ctx, yo.n, w / 2, medio + 78 * u, 26 * u, yo.c); if (f.guia && f.fallos < DUELO.fallos) text(ctx, 'Llevas el camino dibujado', w / 2, medio + 108 * u, 19 * u); }
    if (fase === 'ronda' || fase === 'fin') { const fin = fase === 'fin' || acabado(rondas), s = fin ? campeon(rondas) : campeon([rondas.at(-1)]), mio = s === f.i; text(ctx, s < 0 ? '¡Empate!' : mio ? (fin ? '¡Has ganado!' : '¡Ronda para ti!') : fin ? '¡Buen duelo!' : '¡Casi!', w / 2, medio, 44 * u, s < 0 || mio ? '#ffd23f' : '#fff'); text(ctx, rondas.map(r => `${r[f.i]} a ${r[1 - f.i]}`).join(' · '), w / 2, medio + 36 * u, 22 * u); }
    ctx.restore();
  }
  const libre = f => fase === 'juego' && !F[f].espera;
  prepara();
  return {
    paso(dt, now) { mide(); if (fase !== 'fin') avanza(dt); F.forEach(f => pintaCampo(f, dt, now)); ctx.fillStyle = '#1d1440'; const g = 6 * unidad(W, H); if (W > H) ctx.fillRect(W / 2 - g / 2, 0, g, H); else ctx.fillRect(0, H / 2 - g / 2, W, g); },
    // El dedo se queda en la charca en la que se apoyó, aunque se salga: no se puede cortar en la del otro. La charca es pequeña: el dedo tiene que cruzar la cuerda, para no cortar la de al lado
    baja(id, x, y) { if (fase !== 'juego') return; const f = cual(x, y, W, H), [a, b] = dentro(campo(f, W, H), x, y); dedos.set(id, { f, x: a, y: b, trail: [{ x: a, y: b, t: performance.now() }] }); if (libre(f) && F[f].mesa.toca(a, b)) F[f].dice = ''; },
    mueve(id, x, y) { const d = dedos.get(id); if (fase !== 'juego') return; if (!d) { this.baja(id, x, y); return; } const [a, b] = dentro(campo(d.f, W, H), x, y); d.trail.push({ x: a, y: b, t: performance.now() }); if (libre(d.f) && F[d.f].mesa.corta(d.x, d.y, a, b, 6 * F[d.f].mesa.u)) F[d.f].dice = ''; d.x = a; d.y = b; },
    sube(id) { dedos.delete(id); },
    get estado() { return { fase, t, rondas, F, lista }; },
  };
}
