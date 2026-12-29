// Duelo de Corta la fruta (v4.49): la pantalla partida, un lado para cada niño. De pie, uno enfrente del otro (el campo de arriba va girado);
// tumbado, uno al lado del otro. Cada campo tiene su fruta, su marcador y sus dedos. Las reglas están en frutas.js.
// fun.js le pasa sus dibujos en T: si los importara, el navegador cargaría fun.js dos veces (va con ?v=).
import { unidad, fruta, PULPA, escenaMercado } from './escenarios.js';
import { TALLA, GIGANTE, HUECO, DUELO, premioCombo, salidasDuelo, ganadas, acabado, campeon } from './frutas.js';
import { sfx, haptic } from './audio.js';

export const EQUIPOS = [{ n: 'Rojo', c: '#ff6b6b' }, { n: 'Azul', c: '#5cb8ff' }];
// Sitio de cada campo en la pantalla, y de un punto de la pantalla a uno del campo
export function campo(i, W, H) {
  if (W > H) return { w: W / 2, h: H, x: i ? W / 2 : 0, y: 0, gira: false };
  return { w: W, h: H / 2, x: 0, y: i ? H / 2 : 0, gira: !i };
}
export const cual = (x, y, W, H) => W > H ? +(x >= W / 2) : +(y >= H / 2);
export const dentro = (c, x, y) => c.gira ? [c.w - (x - c.x), c.h - (y - c.y)] : [x - c.x, y - c.y];

export function creaDuelo(cv, ctx, T, alAcabar) {
  const { text, fxMake, pintaFruta, pintaFilo, nota, estrella } = T;
  const nuevo = i => ({ i, esc: escenaMercado(), fx: fxMake(), items: [], halves: [], manchas: [], pts: 0, frio: 0, shake: 0, cola: [], envios: [] });
  const F = [nuevo(0), nuevo(1)], dedos = new Map(), rondas = [];
  let fase = 'cuenta', t = 0, reloj = 0, W = cv.width, H = cv.height, ultimo = 0;
  const radio = (it, u) => 42 * u * (TALLA[it.e] || 1);
  function prepara() { const l = salidasDuelo(rondas.length + 1); F.forEach(f => { Object.assign(f, { items: [], halves: [], manchas: [], pts: 0, frio: 0, shake: 0, cola: l.slice(), envios: [] }); f.fx.clear(); }); dedos.clear(); fase = 'cuenta'; t = 0; ultimo = 4; }
  function lanza(f, s, c) {
    const u = unidad(c.w, c.h), g = s.e === 'gigante', x = Math.max(40 * u, Math.min(c.w - 40 * u, c.w * s.c + s.k * Math.min(c.w * .2, 120 * u)));
    f.items.push({ x, y: c.h + (g ? 90 : 60) * u, vx: (c.w / 2 - c.w * s.c) * .28, vy: -c.h * (g ? .64 : s.alto), g: g ? .3 : 1, e: s.e, bomb: s.e === 'bomba', golpes: 0, toque: -1, cortes: [], rot: g ? 0 : Math.random() * 6, vr: g ? .5 : (Math.random() - .5) * 5 });
  }
  function cierraCombo(d) {
    const f = F[d.f], n = d.n, x = premioCombo(n); d.n = 0; if (!x) return;
    f.pts += x; f.fx.pop(d.cx, d.cy - 24 * d.u, `¡Combo x${n}! +${x}`);
    if (n >= DUELO.regalo && fase === 'juego') { F[1 - d.f].envios.push(reloj + .5); f.fx.pop(d.cx, d.cy + 12 * d.u, '¡Bomba para el otro!', '#ffb3b3'); }
  }
  function parte(f, it, ang, u, e = it.e) { const c = Math.cos(ang), s = Math.sin(ang), r = radio(it, u); for (const side of [-1, 1]) f.halves.push({ x: it.x + side * c * 9 * u, y: it.y + side * s * 9 * u, vx: it.vx * .5 + side * c * 190 * u, vy: it.vy * .45 + side * s * 120 * u, rot: ang, vr: side * (2.2 + Math.random() * 2), e, side, r }); }
  function mancha(f, it, u, col, z = 1) { f.manchas.push({ x: it.x, y: it.y, c: col, t: 0, g: Array.from({ length: 8 }, () => { const a = Math.random() * 6.28, q = Math.random() * 38 * u * z; return [Math.cos(a) * q, Math.sin(a) * q, (5 + Math.random() * 13) * u * z]; }) }); if (f.manchas.length > 8) f.manchas.shift(); f.fx.burst(it.x, it.y, col, 10 * z, 420); }
  function corta(d, ax, ay, bx, by) {
    const f = F[d.f], c = campo(d.f, W, H), u = d.u = unidad(c.w, c.h), ang = Math.atan2(by - ay, bx - ax) - Math.PI / 2, dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy || 1, nuevas = []; let hay = 0;
    f.items = f.items.filter(it => {
      const k = Math.max(0, Math.min(1, ((it.x - ax) * dx + (it.y - ay) * dy) / l2));
      if (reloj < it.libre || Math.hypot(it.x - ax - k * dx, it.y - ay - k * dy) >= radio(it, u) + 10 * u) return true;
      if (it.bomb) { sfx('crash'); haptic(60); f.pts = Math.max(0, f.pts - DUELO.bomba); f.shake = .35; d.n = 0; f.fx.burst(it.x, it.y, '#ff4d5e', 18, 520); f.fx.aro(it.x, it.y, 50 * u, '#ff9f1c'); f.fx.pop(it.x, it.y, `-${DUELO.bomba}`, '#ff4d5e'); return false; }
      if (it.e === 'gigante') {
        if (it.toque >= 0 && reloj - it.toque < .16) return true;
        it.toque = reloj; it.golpes++; f.pts++; hay++; mancha(f, it, u, PULPA.sandia);
        if (it.golpes < GIGANTE) { it.cortes.push(ang + Math.PI / 2 - it.rot); it.vy = Math.min(it.vy, -c.h * (it.y > c.h * .3 ? .13 : 0)); return true; }
        f.pts += 5; f.shake = .2; haptic(40); f.fx.burst(it.x, it.y, '#ff4d6d', 30, 700); f.fx.pop(it.x, it.y, '¡Sandía gigante! +5'); parte(f, it, ang, u, 'sandia'); return false;
      }
      f.pts += it.e === 'dorada' ? 5 : 1; hay++; d.n++; d.tc = reloj; d.cx = it.x; d.cy = it.y; mancha(f, it, u, PULPA[it.e], it.e === 'uva' ? .5 : 1);
      if (it.e === 'racimo') { for (let i = 0; i < 5; i++) nuevas.push({ x: it.x + (i - 2) * 14 * u, y: it.y, vx: (i - 2) * 80 * u, vy: -c.h * (.5 + (i % 2) * .09), g: 1, e: 'uva', cortes: [], rot: 0, vr: 3, libre: reloj + .18 }); f.fx.pop(it.x, it.y, '¡Racimo!', '#d9a6ff'); return false; }
      if (it.e === 'hielo') { f.frio = 3.5; f.fx.pop(it.x, it.y, '¡Todo despacio!', '#bfeaff'); }
      if (it.e === 'dorada') f.fx.pop(it.x, it.y, '¡Fruta de oro! +5');
      parte(f, it, ang, u); return false;
    });
    f.items.push(...nuevas); if (hay) { sfx('pop'); haptic(10); if (d.n > 1) nota(440 * 2 ** (Math.min(12, d.n * 2) / 12), .18, .1); }
  }
  // Si se gira el móvil a media ronda, todo se recoloca en el campo nuevo
  function mide() { if (cv.width === W && cv.height === H) return; const a = campo(0, W, H); W = cv.width; H = cv.height; const b = campo(0, W, H), x = b.w / a.w, y = b.h / a.h; F.forEach(f => { f.manchas = []; f.halves = []; f.items.forEach(it => { it.x *= x; it.vx *= x; it.y *= y; it.vy *= y; }); }); dedos.clear(); }
  function avanza(dt) {
    reloj += dt; t += dt; dedos.forEach(d => { if (d.n && reloj - d.tc > HUECO) cierraCombo(d); });
    if (fase === 'cuenta') { const n = Math.ceil(3 - t); if (n < ultimo && n > 0) { ultimo = n; nota(440, .12); } if (t >= 3) { fase = 'juego'; t = 0; nota(880, .3); } }
    else if (fase === 'juego') {
      F.forEach((f, i) => { const c = campo(i, W, H); while (f.cola.length && f.cola[0].t <= t) lanza(f, f.cola.shift(), c); while (f.envios.length && f.envios[0] <= reloj) { f.envios.shift(); lanza(f, { e: 'bomba', c: .2 + Math.random() * .6, k: 0, alto: 1.2 }, c); } });
      if (t >= DUELO.seg) { dedos.forEach(cierraCombo); dedos.clear(); rondas.push(F.map(f => f.pts)); fase = 'ronda'; t = 0; const [a, b] = rondas.at(-1); F.forEach((f, i) => { f.items = []; if (a !== b && i === (a > b ? 0 : 1)) f.fx.fiesta(campo(i, W, H).w, 40); }); sfx('win'); }
    } else if (fase === 'ronda' && t >= 3.4) { if (acabado(rondas)) { fase = 'fin'; alAcabar(rondas); } else prepara(); }
  }
  function pintaCampo(f, dt, now) {
    const c = campo(f.i, W, H), { w, h } = c, u = unidad(w, h), q = dt * (f.frio > 0 ? .4 : 1), caida = h * 1.15 * q; if (f.frio > 0) f.frio -= dt;
    ctx.save(); ctx.beginPath(); ctx.rect(c.x, c.y, w, h); ctx.clip(); if (c.gira) { ctx.translate(c.x + w, c.y + h); ctx.rotate(Math.PI); } else ctx.translate(c.x, c.y);
    ctx.save(); if (f.shake > 0) { f.shake -= dt; const s = 40 * u * Math.max(0, f.shake); ctx.translate((Math.random() - .5) * s, (Math.random() - .5) * s); }
    f.esc.fondo(ctx, w, h);
    f.manchas = f.manchas.filter(m => { m.t += dt; if (m.t > 4) return false; ctx.globalAlpha = .5 * Math.min(1, (4 - m.t) / 2); ctx.fillStyle = m.c; m.g.forEach(([x, y, r]) => { ctx.beginPath(); ctx.arc(m.x + x, m.y + y, r, 0, 7); ctx.fill(); }); ctx.globalAlpha = 1; return true; });
    f.items = f.items.filter(it => { it.vy += caida * it.g; it.x += it.vx * q; it.y += it.vy * q; it.rot += q * it.vr; pintaFruta(ctx, it, now, u, reloj); return !(it.y > h + radio(it, u) * 2 && it.vy > 0); });
    f.halves = f.halves.filter(m => { m.vy += caida; m.x += m.vx * q; m.y += m.vy * q; m.rot += m.vr * q; fruta(ctx, m.e, m.x, m.y, m.r, m.rot, m.side); return m.y < h + m.r * 2.2; });
    f.esc.frente(ctx, w, h, f.i); // toldo rojo o azul
    if (f.frio > 0) { ctx.fillStyle = `rgba(120,205,255,${.26 * Math.min(1, f.frio * 2)})`; ctx.fillRect(0, 0, w, h); }
    dedos.forEach(d => { if (d.f === f.i) pintaFilo(ctx, d.trail, u, now); });
    f.fx.draw(ctx, dt); ctx.restore();
    // Marcador: puntos en grande, segundos y rondas ganadas
    const g = ganadas(rondas), queda = fase === 'juego' ? Math.max(0, Math.ceil(DUELO.seg - t)) : DUELO.seg, yo = EQUIPOS[f.i];
    text(ctx, String(f.pts), w / 2, 84 * u, 44 * u, yo.c); if (fase === 'juego') text(ctx, String(queda), w / 2 - 78 * u, 78 * u, 26 * u, queda <= 5 ? '#ff4d5e' : '#fff');
    for (let k = 0; k < 2; k++) estrella(ctx, w / 2 + (62 + k * 27) * u, 70 * u, 11 * u, k < g[f.i] ? '#ffd23f' : '#6b5a7a');
    if (fase !== 'juego') { ctx.fillStyle = 'rgba(29,20,64,.38)'; ctx.fillRect(0, 0, w, h); }
    const medio = h * .55;
    if (fase === 'cuenta') { text(ctx, `Ronda ${rondas.length + 1}`, w / 2, medio - 34 * u, 30 * u); const n = Math.max(1, Math.ceil(3 - t)); text(ctx, String(n), w / 2, medio + 46 * u, 76 * u * (1 + (Math.max(0, 3 - t) % 1) * .25), '#ffd23f'); text(ctx, yo.n, w / 2, medio + 84 * u, 26 * u, yo.c); }
    if (fase === 'ronda' || fase === 'fin') { const fin = fase === 'fin' || acabado(rondas), s = fin ? campeon(rondas) : campeon([rondas.at(-1)]), mio = s === f.i; text(ctx, s < 0 ? '¡Empate!' : mio ? (fin ? '¡Has ganado!' : '¡Ronda para ti!') : fin ? '¡Buen duelo!' : '¡Casi!', w / 2, medio, 44 * u, s < 0 || mio ? '#ffd23f' : '#fff'); text(ctx, rondas.map(r => `${r[f.i]} a ${r[1 - f.i]}`).join(' · '), w / 2, medio + 36 * u, 22 * u); }
    ctx.restore();
  }
  const quita = id => { const d = dedos.get(id); if (d) { cierraCombo(d); dedos.delete(id); } };
  prepara();
  return {
    paso(dt, now) { mide(); if (fase !== 'fin') avanza(dt); F.forEach(f => pintaCampo(f, dt, now)); ctx.fillStyle = '#1d1440'; const g = 6 * unidad(W, H); if (W > H) ctx.fillRect(W / 2 - g / 2, 0, g, H); else ctx.fillRect(0, H / 2 - g / 2, W, g); },
    // El dedo se queda en el campo en el que se apoyó, aunque se salga: no se puede cortar en el del otro
    baja(id, x, y) { if (fase !== 'juego') return; const f = cual(x, y, W, H), c = campo(f, W, H), [a, b] = dentro(c, x, y); dedos.set(id, { f, x: a, y: b, n: 0, tc: 0, u: unidad(c.w, c.h), trail: [{ x: a, y: b, t: performance.now() }] }); },
    mueve(id, x, y) { const d = dedos.get(id); if (fase !== 'juego') return; if (!d) return this.baja(id, x, y); const [a, b] = dentro(campo(d.f, W, H), x, y), ax = d.x, ay = d.y; d.x = a; d.y = b; d.trail.push({ x: a, y: b, t: performance.now() }); corta(d, ax, ay, a, b); },
    sube: quita,
    get estado() { return { fase, t, rondas, F, dedos }; },
  };
}
