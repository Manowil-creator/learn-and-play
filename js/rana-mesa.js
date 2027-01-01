// Una charca con su caramelo: la física de rana.js dibujada, y lo que hacen los dedos. La usan la partida de siempre (cutRope, en fun.js) y el duelo (rana-duelo.js).
// T: los dibujos de fun.js (rana, estrella, caramelo, nota); si se importaran, el navegador cargaría fun.js dos veces
import { crea, mueve, boca, cortar, explotar, soplar, soltar, cruza, BURBUJA, SETA, ZARZA, ALCANCE as SOPLA, CUELGA, PORTAL, VIAJES } from './rana.js';
import { burbuja, brillo } from './escenarios.js';
import { sfx, haptic } from './audio.js';

export function creaMesa(ctx, esc, fx, T) {
  const cabos = [], soplos = [], X = x => M.G.x + x * M.G.k, Y = y => M.G.y + y * M.G.k;
  const M = { s: null, G: null, X, Y, eatT: 0, salto: 0, giro: 0, pon, avanza, pinta, toca, corta, get u() { return M.G.k / 3.9; } };
  function pon(nivel, G) { M.G = G; M.s = crea(nivel, G.vertical); M.eatT = M.giro = 0; cabos.length = soplos.length = 0; return M.s; }
  // Un paso de la partida. coge(i): estrella recogida. Devuelve lo que devuelve mueve()
  function avanza(dt, coge) {
    const { s } = M, { u } = M, vivas = s.cuerdas.filter(c => !c.cut), cx = s.c.x, cy = s.c.y, r = mueve(s, dt); M.giro += s.c.vx / s.W * dt * 4;
    s.estrellas.forEach((e, i) => { if (e.got && !e.visto) { e.visto = true; sfx('coin'); fx.aro(X(e.x), Y(e.y), 24 * u, '#ffd23f'); fx.burst(X(e.x), Y(e.y), '#ffd23f', 12, 360); coge(i, X(e.x), Y(e.y)); } });
    (s.pasa || []).forEach(q => {
      if (q === 'portal') { sfx('whoosh'); haptic(20); s.portales.forEach(o => o.bocas.forEach((b, i) => { fx.aro(X(b.x), Y(b.y), 34 * u, i ? '#ffd23f' : '#8fe3ff'); fx.burst(X(b.x), Y(b.y), i ? '#ffd23f' : '#8fe3ff', 10, 300); })); vivas.forEach(c => cabos.push({ ax: X(c.ax), ay: Y(c.ay), bx: X(cx), by: Y(cy), L: c.L * M.G.k, t: 0 })); return; }
      sfx('pop'); if (q === 'iman') { T.nota(180, .18, .14); haptic(20); fx.aro(X(s.sujeto?.x ?? cx), Y((s.sujeto?.y ?? cy) + CUELGA), 36 * u, '#fff'); return; }
      if (q === 'seta') { T.nota(330, .2, .14); haptic(12); } else fx.aro(X(s.c.x), Y(s.c.y), 40 * u, '#bfeaff');
    }); s.pasa = null; return r;
  }
  function cuerda(ax, ay, bx, by, L, u) {
    const sag = Math.sqrt(Math.max(0, L * L - (bx - ax) ** 2 - (by - ay) ** 2)) * .45, mx = (ax + bx) / 2, my = (ay + by) / 2 + sag;
    ctx.lineCap = 'round'; [['#6e4420', 8], ['#d9a05b', 5]].forEach(([c, g]) => { ctx.strokeStyle = c; ctx.lineWidth = g * u; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo(mx, my, bx, by); ctx.stroke(); });
    ctx.strokeStyle = 'rgba(110,68,32,.8)'; ctx.lineWidth = 1.8 * u; const n = Math.max(3, Math.floor(L / (9 * u))); for (let i = 1; i < n; i++) { const t = i / n, q = 1 - t, x = q * q * ax + 2 * q * t * mx + t * t * bx, y = q * q * ay + 2 * q * t * my + t * t * by; ctx.beginPath(); ctx.moveTo(x - 2.4 * u, y - 2.4 * u); ctx.lineTo(x + 2.4 * u, y + 2.4 * u); ctx.stroke(); }
  }
  function piezas(H, u, t) {
    const { s, G } = M, palo = (x, y) => { if (y < H * .9) esc.poste(ctx, x, y, H, u); };
    s.ventiladores.forEach(v => palo(X(v.x) - v.d * 19 * u, Y(v.y) + 14 * u)); s.setas.forEach(e => palo(X(e.x), Y(e.y) + SETA * G.k * 1.2));
    if (s.rana.y < s.H * .78) { [-1, 1].forEach(k => palo(X(s.rana.x) + k * 62 * u, Y(s.rana.y) + 54 * u)); esc.tronco(ctx, X(s.rana.x), Y(s.rana.y) + 44 * u, u); }
    s.setas.forEach(e => esc.seta(ctx, X(e.x), Y(e.y), SETA * G.k, Math.max(0, 1 - (s.t - e.t) * 4)));
    s.zarzas.forEach(e => esc.zarza(ctx, X(e.x), Y(e.y), ZARZA * G.k));
    s.imanes.forEach(m => esc.iman(ctx, X(m.x), Y(m.y), 8 * G.k, t, s.sujeto === m, m.cansado));
    s.burbujas.forEach(b => { if (b.usada) return; const y = Y(b.y) + Math.sin(t * 2 + b.x) * 2 * u; burbuja(ctx, X(b.x), y, BURBUJA * G.k, false, t); brillo(ctx, X(b.x), y, BURBUJA * G.k); });
    s.ventiladores.forEach(v => { const a = s.t - v.t; esc.ventilador(ctx, X(v.x), Y(v.y), v.d, u, a < .8 ? t * 26 : t * 1.5); });
    for (let i = soplos.length - 1; i >= 0; i--) { const p = soplos[i]; p.t += p.dt; if (p.t > .5) { soplos.splice(i, 1); continue; } ctx.strokeStyle = '#fff'; ctx.lineCap = 'round'; ctx.lineWidth = 3.5 * u; ctx.globalAlpha = .85 * (1 - p.t / .5); for (let j = -1; j < 2; j++) { const x = X(p.x) + p.d * (14 + p.t * 2 * (SOPLA - 18) + Math.abs(j) * -6) * G.k, y = Y(p.y) + j * 8 * G.k; ctx.beginPath(); ctx.moveTo(x - p.d * 13 * G.k, y); ctx.quadraticCurveTo(x - p.d * 6 * G.k, y + 3 * u * (j || 1), x, y); ctx.stroke(); } ctx.globalAlpha = 1; }
  }
  // H: alto de la escena. guia: camino dibujado; atenta: la rana mira el caramelo; oculto: el caramelo ya no está; texto(i): lo que lleva dentro una estrella
  function pinta(H, t, dt, { guia = null, atenta = false, oculto = false, gorro = '', texto = null }) {
    const { s, G, u } = M; if (M.eatT > 0) M.eatT -= dt; M.salto = Math.max(0, M.salto - dt * 1.4); soplos.forEach(p => { p.dt = dt; });
    if (guia) { ctx.fillStyle = 'rgba(255,255,255,.75)'; guia.forEach(([x, y], i) => { if (i % 3 === 0) { ctx.beginPath(); ctx.arc(X(x), Y(y), 4 * u, 0, 7); ctx.fill(); } }); }
    piezas(H, u, t);
    s.cuerdas.forEach(r => { const ax = X(r.ax), ay = Y(r.ay); ctx.fillStyle = '#8a5a34'; ctx.beginPath(); ctx.roundRect(ax - 19 * u, ay - 17 * u, 38 * u, 15 * u, 6 * u); ctx.fill(); ctx.strokeStyle = '#5d3a1c'; ctx.lineWidth = 2.5 * u; ctx.stroke(); if (!r.cut) cuerda(ax, ay, X(s.c.x), Y(s.c.y), r.L * G.k, u); ctx.fillStyle = '#cfd8e3'; ctx.beginPath(); ctx.arc(ax, ay, 7 * u, 0, 7); ctx.fill(); ctx.strokeStyle = '#5b6b7d'; ctx.lineWidth = 2.5 * u; ctx.stroke(); });
    for (let i = cabos.length - 1; i >= 0; i--) { const c = cabos[i]; c.t += dt; if (c.t > .7) { cabos.splice(i, 1); continue; } ctx.globalAlpha = 1 - c.t / .7; cuerda(c.ax, c.ay, c.ax + (c.bx - c.ax) * (1 - c.t), c.ay + (c.by - c.ay) * (1 - c.t) + c.t * 50 * u, c.L * (1 - c.t * .4), u); ctx.globalAlpha = 1; }
    // La rana sigue el caramelo y abre la boca cuando se acerca
    const b = boca(s), cerca = atenta && Math.hypot(b.x - s.c.x, b.y - s.c.y) < 44, rx = X(s.rana.x), ry = Y(s.rana.y); if (s.rana.y >= s.H * .78) esc.hoja(ctx, rx, ry + 42 * u, 82 * u);
    T.rana(ctx, rx, ry - Math.sin(M.salto * Math.PI) * 24 * u, u * (cerca ? 1.04 : .94), M.eatT > 0 ? 'eat' : cerca ? 'open' : 'idle', t, gorro);
    s.portales.forEach(o => o.bocas.forEach((b, i) => esc.portal(ctx, X(b.x), Y(b.y), PORTAL * G.k, t, i, Math.max(0, 1 - (s.t - o.t) * 3), s.viajes >= VIAJES)));
    s.estrellas.forEach((e, i) => { if (!e.got) { const k = 1 + Math.sin(t * 3 + i) * .09, x = X(e.x), y = Y(e.y); ctx.fillStyle = 'rgba(255,230,120,.35)'; ctx.beginPath(); ctx.arc(x, y, 25 * u * k, 0, 7); ctx.fill(); T.estrella(ctx, x, y, (texto ? 23 : 18) * u * k); if (texto) T.text(ctx, texto(i), x, y + 8 * u, 22 * u); } });
    if (!oculto) { const x = X(s.c.x), y = Y(s.c.y); if (s.burbuja) burbuja(ctx, x, y, BURBUJA * G.k, false, t); T.caramelo(ctx, x, y, 25 * u, M.giro + Math.sin(t * 1.7) * .1); if (s.burbuja) brillo(ctx, x, y, BURBUJA * G.k); }
  }
  // Un toque: suelta el imán, explota la burbuja o sopla el ventilador. Devuelve si ha hecho algo
  function toca(x, y) {
    const { s, G, u } = M;
    if (s.sujeto && Math.min(Math.hypot(x - X(s.sujeto.x), y - Y(s.sujeto.y)), Math.hypot(x - X(s.c.x), y - Y(s.c.y))) < 15 * G.k) { const m = s.sujeto; soltar(s); sfx('pop'); haptic(12); fx.aro(X(m.x), Y(m.y), 38 * u, '#ff8a8a'); return true; }
    if (s.burbuja && Math.hypot(x - X(s.c.x), y - Y(s.c.y)) < (BURBUJA + 6) * G.k) { explotar(s); sfx('pop'); haptic(12); fx.aro(x, y, 40 * u, '#bfeaff'); fx.burst(x, y, '#d6f3ff', 14, 300); return true; }
    const i = s.ventiladores.findIndex(v => Math.hypot(x - X(v.x), y - Y(v.y)) < 15 * G.k); if (i < 0 || !soplar(s, i)) return false;
    const v = s.ventiladores[i]; sfx('whoosh'); haptic(12); soplos.push({ x: v.x, y: v.y, d: v.d, t: 0, dt: 0 }); return true;
  }
  // Un trazo del dedo, de a hasta b: corta las cuerdas que cruza. Devuelve cuántas
  function corta(x0, y0, x, y, margen = 12 * M.u) {
    const { s, G } = M; let n = 0;
    s.cuerdas.forEach((c, i) => { const ax = X(c.ax), ay = Y(c.ay), bx = X(s.c.x), by = Y(s.c.y); if (!c.cut && cruza(x0, y0, x, y, ax, ay, bx, by, margen)) { cortar(s, i); n++; cabos.push({ ax, ay, bx, by, L: c.L * G.k, t: 0 }); sfx('pop'); haptic(12); fx.burst(x, y, '#d9a05b', 8, 240); } });
    return n;
  }
  return M;
}
