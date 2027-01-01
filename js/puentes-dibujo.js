// Cómo se ve la Carrera de puentes (v4.76): las islas de cada mundo, el agua, las trampas y la cámara. Las reglas, en puentes.js.
import { oval, disco, vert, azar } from './escenarios.js';
import { H, geiser, COLORES } from './puentes.js';

const K = '#1d1440';
// agua: arriba, medio y abajo; orilla; arena y su sombra; suelo, su sombra y las matas
const MUNDO = [
  { agua: ['#26c1e0', '#0d97cf', '#0a7dbb'], orilla: '255,255,255', arena: ['#ffe0a0', '#b98238'], suelo: ['#6fd36a', '#3b9a45', '#4db553'] },
  { agua: ['#4fe0d8', '#1fb6cf', '#138fbd'], orilla: '255,255,255', arena: ['#fff0c4', '#c79a55'], suelo: ['#ffdc8c', '#d9a95a', '#e9bd68'] },
  { agua: ['#9adcf2', '#58aedb', '#3b86c2'], orilla: '240,252,255', arena: ['#d3ebf7', '#86aecb'], suelo: ['#f6fcff', '#b6d6ea', '#cfe5f2'] },
  { agua: ['#ffb23d', '#ff7a2b', '#e04a1f'], orilla: '255,226,120', arena: ['#6d4a4c', '#3d2529'], suelo: ['#94736f', '#5c4143', '#7c5c5a'] },
];
// mitad: pantalla partida. En vertical se vería diminuto: se amplía y la cámara va con el corredor; en horizontal, también cuando las islas no caben
export function camara(w, h, x, ancho, antes = null, mitad = false) {
  const s = mitad ? Math.min(h / H, w / 430) : w >= h ? Math.min(h / H, w / 1000) : Math.max(w / 1000, Math.min(h * .74 / H, w / 430)), v = w / s, oy = Math.max(0, h - H * s) * (w >= h ? .5 : .45);
  if (v >= ancho) return { s, ox: (w - ancho * s) / 2, oy, cam: null };
  const meta = Math.max(0, Math.min(ancho - v, x - v * .42)), cam = antes === null ? meta : antes + (meta - antes) * .14;
  return { s, ox: -cam * s, oy, cam };
}

const tronco = (c, x, y, a, b) => { c.strokeStyle = K; c.lineWidth = 13; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + a * .2, y + b * .5, x + a, y + b); c.stroke(); c.strokeStyle = '#a9713c'; c.lineWidth = 8; c.stroke(); };
const ADORNO = [
  (c, x, y, i, sprite) => { const [k, z] = [['treeLarge', 92], ['treeSmall', 66], ['rock', 50]][i % 3]; oval(c, x + 8, y + 10, z * .46, z * .42, 'rgba(20,70,40,.25)'); sprite(c, k, x, y, z, z); },
  (c, x, y, i) => { if (i % 3 === 2) { oval(c, x + 6, y + 8, 34, 22, 'rgba(120,80,20,.25)'); for (let k = 0; k < 8; k++) { c.fillStyle = k % 2 ? '#fff' : '#ff6b6b'; c.beginPath(); c.moveTo(x, y); c.arc(x, y, 34, k * Math.PI / 4, (k + 1) * Math.PI / 4); c.fill(); } c.strokeStyle = K; c.lineWidth = 3; c.beginPath(); c.arc(x, y, 34, 0, 7); c.stroke(); disco(c, x, y, 5, '#ffd23f'); return; }
    oval(c, x + 8, y + 24, 36, 11, 'rgba(120,80,20,.28)'); tronco(c, x, y + 24, 8, -44); for (let k = 0; k < 6; k++) { c.save(); c.translate(x + 8, y - 20); c.rotate(k * Math.PI / 3 + .3); c.fillStyle = k % 2 ? '#2fa35c' : '#4cc274'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(22, -16, 42, 2); c.quadraticCurveTo(22, 8, 0, 0); c.fill(); c.strokeStyle = K; c.lineWidth = 2.5; c.stroke(); c.restore(); } disco(c, x + 4, y - 14, 6, '#8a5a34'); disco(c, x + 14, y - 14, 6, '#8a5a34'); },
  (c, x, y, i) => { if (i % 3 === 2) { oval(c, x + 4, y + 26, 28, 9, 'rgba(60,110,150,.25)'); [[20, 21], [-4, 16], [-25, 12]].forEach(([dy, r]) => { disco(c, x, y + dy - 8, r + 2.5, K); disco(c, x, y + dy - 8, r, '#fff'); }); disco(c, x - 4, y - 35, 2, K); disco(c, x + 4, y - 35, 2, K); c.fillStyle = '#ff8c42'; c.beginPath(); c.moveTo(x, y - 32); c.lineTo(x + 14, y - 29); c.lineTo(x, y - 27); c.fill(); return; }
    oval(c, x + 6, y + 30, 32, 10, 'rgba(60,110,150,.28)'); c.fillStyle = '#7d4f27'; c.fillRect(x - 6, y + 14, 12, 18); [[16, 34, 34], [-4, 28, 32], [-24, 20, 30]].forEach(([dy, r, a]) => { c.beginPath(); c.moveTo(x - r, y + dy); c.lineTo(x, y + dy - a); c.lineTo(x + r, y + dy); c.closePath(); c.fillStyle = '#3d8f7a'; c.fill(); c.strokeStyle = K; c.lineWidth = 3; c.lineJoin = 'round'; c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(x - r * .5, y + dy - a * .5); c.lineTo(x, y + dy - a + 3); c.lineTo(x + r * .5, y + dy - a * .5); c.quadraticCurveTo(x, y + dy - a * .28, x - r * .5, y + dy - a * .5); c.fill(); }); },
  (c, x, y, i) => { if (i % 3 === 1) { oval(c, x + 6, y + 14, 34, 16, 'rgba(30,10,10,.3)'); c.fillStyle = '#4b3135'; c.strokeStyle = K; c.lineWidth = 3; c.beginPath(); c.moveTo(x - 30, y + 14); c.lineTo(x - 20, y - 18); c.lineTo(x + 4, y - 28); c.lineTo(x + 28, y - 4); c.lineTo(x + 30, y + 14); c.closePath(); c.fill(); c.stroke(); c.fillStyle = 'rgba(255,255,255,.16)'; c.beginPath(); c.moveTo(x - 20, y - 18); c.lineTo(x + 4, y - 28); c.lineTo(x - 2, y - 2); c.fill(); return; }
    oval(c, x + 6, y + 30, 46, 13, 'rgba(30,10,10,.35)'); c.fillStyle = '#5a3a3d'; c.strokeStyle = K; c.lineWidth = 3.5; c.lineJoin = 'round'; c.beginPath(); c.moveTo(x - 44, y + 30); c.quadraticCurveTo(x - 20, y + 6, x - 15, y - 30); c.lineTo(x + 15, y - 30); c.quadraticCurveTo(x + 20, y + 6, x + 44, y + 30); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#ff7a2b'; c.beginPath(); c.moveTo(x - 14, y - 29); c.lineTo(x + 14, y - 29); c.lineTo(x + 9, y - 6); c.lineTo(x + 3, y - 14); c.lineTo(x - 3, y + 6); c.lineTo(x - 9, y - 12); c.closePath(); c.fill(); c.fillStyle = '#ffd23f'; c.beginPath(); c.ellipse(x, y - 30, 13, 4, 0, 0, 7); c.fill(); },
];
function mancha(c, x, y, r, col, q) { c.beginPath(); for (let i = 0; i <= 40; i++) { const a = i * Math.PI / 20, k = r * (.9 + .12 * Math.sin(a * 3 + q)); c.lineTo(x + Math.cos(a) * k, y + Math.sin(a) * k * .8); } c.closePath(); c.fillStyle = col; c.fill(); }
// Lo que no se mueve se pinta una vez, con un tope de tamaño: las carreras largas no caben en un solo lienzo a toda resolución
function suelo(c, m, sprite, izq) {
  const M = MUNDO[m.mundo], q = azar(m.n * 7 + 3), N = m.islas.length, der = m.ancho + izq;
  m.islas.forEach(([a, b], i) => { const x0 = i ? a + 16 : 18 - izq, x1 = i < N - 1 ? b - 18 : der - 18, forma = (g, k) => { c.beginPath(); c.roundRect(x0 - g, 40 - g, x1 - x0 + g * 2, 508 + g * 2, 46 + g); c.fillStyle = k; c.fill(); };
    forma(30, `rgba(${M.orilla},.28)`); forma(20, `rgba(${M.orilla},.5)`); c.save(); c.translate(0, 12); forma(12, M.arena[1]); c.restore(); forma(12, M.arena[0]); c.save(); c.translate(0, 5); forma(-6, M.suelo[1]); c.restore(); forma(-6, M.suelo[0]);
    c.save(); c.beginPath(); c.roundRect(x0 + 6, 46, x1 - x0 - 12, 496, 40); c.clip(); c.fillStyle = 'rgba(255,255,255,.07)'; for (let k = 1; k < 12; k += 2) c.fillRect(x0, 46 + k * 42, x1 - x0, 42);
    for (let k = 0; k < (x1 - x0) / 11; k++) { const x = x0 + 14 + q() * (x1 - x0 - 28), y = 62 + q() * 466; if (m.mundo) { oval(c, x, y, 4 + q() * 7, 2 + q() * 3, M.suelo[2]); if (m.mundo === 1 && k % 6 === 0) { disco(c, x + 14, y, 5, '#ffb3a1'); disco(c, x + 14, y + 1, 2.5, '#fff'); } } else { c.strokeStyle = M.suelo[2]; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - 5, y - 7); c.lineTo(x, y); c.lineTo(x + 5, y - 7); c.stroke(); if (k % 4 === 0) { for (let f = 0; f < 5; f++) disco(c, x + 14 + Math.cos(f * 1.257) * 4, y + Math.sin(f * 1.257) * 4, 3, ['#fff', '#ffb3d6', '#ffe169'][k % 3]); disco(c, x + 14, y, 2.4, '#ff9f1c'); } } }
    c.restore();
    const A = ADORNO[m.mundo]; (i === 0 ? [[x0 + 36, 84, 0], [x1 - 42, 80, 1], [x0 + 40, 512, 1], [x1 - 38, 518, 0], [(a + b) / 2, 62, 2]] : i < N - 1 ? [[x0 + 50, 78, 1], [x1 - 50, 520, 0], [(a + b) / 2 + 10, 66, 2]] : [[x1 - 50, 514, 0], [x1 - 40, 92, 1], [a + 78, 524, 2]]).concat(izq > 110 && i === 0 ? [[x0 + 50, 240, 0], [x0 + 46, 386, 2]] : izq > 110 && i === N - 1 ? [[x1 - 46, 300, 0], [x1 - 100, 420, 1]] : []).forEach(([x, y, k]) => A(c, x, y, k, sprite)); });
  for (let f = 0; f < 13; f++) for (let k = 0; k < 2; k++) { c.fillStyle = (f + k) % 2 ? K : '#fff'; c.fillRect(m.meta + 32 + k * 18, 62 + f * 36, 18, 36); }
  m.rios.forEach(r => m.carriles.forEach(y => [r.x0 - 28, r.x1 - 4].forEach(x => { c.fillStyle = '#6e4420'; c.beginPath(); c.roundRect(x, y - 34, 32, 72, 8); c.fill(); c.fillStyle = '#a36a35'; c.beginPath(); c.roundRect(x, y - 38, 32, 70, 8); c.fill(); c.strokeStyle = 'rgba(60,30,10,.45)'; c.lineWidth = 2.5; for (let k = 1; k < 4; k++) { c.beginPath(); c.moveTo(x + k * 8, y - 36); c.lineTo(x + k * 8, y + 30); c.stroke(); } [-36, 30].forEach(k => { disco(c, x + 16, y + k, 8, '#7d4f27'); disco(c, x + 16, y + k - 3, 6, '#c98b4c'); }); })));
  m.trampas.forEach(t => {
    if (t.k === 'barro') { mancha(c, t.x, t.y, t.r + 6, '#6b4423', t.fase); mancha(c, t.x, t.y - 3, t.r, '#8b5a2f', t.fase); [[-20, -8, 7], [14, 10, 9], [24, -14, 5]].forEach(([a, b, z]) => { disco(c, t.x + a, t.y + b, z, '#a9713c'); disco(c, t.x + a - z * .3, t.y + b - z * .3, z * .3, 'rgba(255,255,255,.6)'); }); }
    if (t.k === 'hielo') { mancha(c, t.x, t.y, t.r + 6, '#6fb7dd', t.fase); mancha(c, t.x, t.y - 2, t.r, '#aee4fb', t.fase); c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 6; c.lineCap = 'round'; [[-34, 4, 22], [-8, -22, 30], [6, 22, 26]].forEach(([a, b, l]) => { c.beginPath(); c.moveTo(t.x + a, t.y + b + l * .4); c.lineTo(t.x + a + l, t.y + b - l * .4); c.stroke(); }); }
    if (t.k === 'geiser') { mancha(c, t.x, t.y, t.r + 4, '#4b3135', t.fase); mancha(c, t.x, t.y, t.r * .62, '#2c1a1f', t.fase); mancha(c, t.x, t.y + 2, t.r * .42, '#ff7a2b', t.fase); }
    if (t.k === 'bola') { c.fillStyle = 'rgba(90,150,190,.28)'; c.beginPath(); c.roundRect(t.x - 30, 52, 60, 484, 24); c.fill(); }
  });
}
const humo = (c, x, y, r, a, col = '255,255,255') => { c.fillStyle = `rgba(${col},${a})`; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };

// D: { sprite, img, listo(), corredor(ctx, a, nombre) }. Devuelve pinta(ctx, w, h, t, s, cam, extra): s es la carrera de puentes.js y cam, lo que da camara()
export function escenaPuentes(D) {
  let lienzo = null, clave = '', izq = 0, k = 1; const puesto = new Map();
  function fondo(m, w, s) {
    const g = Math.ceil(Math.max(0, w / s - m.ancho) / 2) + 20, l = D.listo(), c = `${m.n}|${g}|${s.toFixed(3)}|${l}`; if (c === clave) return; clave = c; izq = g; const an = m.ancho + 2 * g; k = Math.min(s, 4000 / an, Math.sqrt(7e6 / (an * H)));
    lienzo = lienzo || document.createElement('canvas'); lienzo.width = Math.ceil(an * k); lienzo.height = Math.ceil(H * k); const x = lienzo.getContext('2d'); x.scale(k, k); x.translate(g, 0); suelo(x, m, D.sprite, g);
  }
  return {
    puesto,
    mar(ctx, w, h, mundo) { ctx.fillStyle = vert(ctx, 0, h, ...MUNDO[mundo].agua); ctx.fillRect(0, 0, w, h); },
    pinta(ctx, w, h, t, s, { s: z, ox, oy }, { yo = 0, nombres = false, sobre = () => {} } = {}) {
      const m = s.m; fondo(m, w, z); this.mar(ctx, w, h, m.mundo); ctx.save(); ctx.translate(ox, oy); ctx.scale(z, z); ctx.drawImage(lienzo, -izq, 0, lienzo.width / k, lienzo.height / k);
      const a0 = -ox / z - 60, a1 = (w - ox) / z + 60, ve = x => x > a0 && x < a1;
      for (const r of m.rios) { const an = r.x1 - r.x0; for (let i = 0; i < an / 21; i++) { const y = 26 + (i * 33) % 560, x = r.x0 + 24 + ((i * 83 + t * (m.mundo === 3 ? 16 : 34)) % (an - 76)); if (!ve(x)) continue; ctx.strokeStyle = `rgba(${MUNDO[m.mundo].orilla},${.3 + .2 * Math.sin(t * 2 + i)})`; ctx.lineWidth = 3.6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(x, y, 13, Math.PI * .15, Math.PI * .85); ctx.stroke(); ctx.beginPath(); ctx.arc(x + 27, y, 13, Math.PI * .15, Math.PI * .85); ctx.stroke(); }
        m.carriles.slice(1).forEach((y1, i) => { const y0 = (m.carriles[i] + y1) / 2, px = r.x0 + an * (i % 2 ? .7 : .28) + Math.sin(t * .5 + i * 2) * Math.min(46, an * .18), py = y0 + Math.sin(t * 2 + i) * 2, dir = Math.cos(t * .5 + i * 2) > 0 ? 1 : -1; if (ve(px)) flota(ctx, m.mundo, px, py, dir, t + i); }); }
      // META
      if (ve(m.meta + 146)) { [70, 532].forEach((y, i) => { const X = m.meta + 100; ctx.strokeStyle = '#8a5a34'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(X, y); ctx.lineTo(X, y - 54); ctx.stroke(); ctx.fillStyle = i ? '#ff5d6c' : '#ffd23f'; ctx.beginPath(); ctx.moveTo(X + 2, y - 54); for (let f = 0; f <= 6; f++) ctx.lineTo(X + 2 + f * 7, y - 54 + Math.sin(t * 6 - f * .8) * f * .7 + f * 1.5); for (let f = 6; f >= 0; f--) ctx.lineTo(X + 2 + f * 7, y - 26 + Math.sin(t * 6 - f * .8) * f * .7 - f * 1.5); ctx.fill(); });
        ctx.fillStyle = 'rgba(255,235,120,.4)'; ctx.beginPath(); ctx.arc(m.meta + 146, 252, 48 + Math.sin(t * 3) * 5, 0, 7); ctx.fill(); D.estrella(ctx, m.meta + 146, 252 + Math.sin(t * 2.4) * 5, 36); D.text(ctx, 'META', m.meta + 146, 328, 32, '#fff'); }
      // Puentes: cada tablón entra con un saltito, y el que va a romper el pulpo tiembla
      s.puentes.forEach((R, ri) => R.forEach((fila, li) => fila.forEach((de, c) => { if (de < 0) return; const r = m.rios[ri], C = r.cel, x = r.x0 + c * C, y = m.carriles[li]; if (!ve(x)) return; const n = Math.min(1, (t - (puesto.get(`${ri}-${li}-${c}`) || 0)) / .22), q = n < 1 ? .5 + .5 * n + Math.sin(n * Math.PI) * .22 : 1, P = s.pulpos.find(p => p.sale > 0 && p.rio === ri && p.carril === li && p.c === c), [col, osc] = COLORES[de];
        ctx.fillStyle = 'rgba(8,40,90,.35)'; ctx.beginPath(); ctx.roundRect(x + 3, y - 18, C - 4, 66, 9); ctx.fill();
        ctx.save(); ctx.translate(x + C / 2, y); if (P) ctx.rotate(Math.sin(t * 30) * .09); ctx.scale(q, q); ctx.translate(-C / 2, 0);
        ctx.fillStyle = osc; ctx.beginPath(); ctx.roundRect(1.5, -24, C - 3, 62, 8); ctx.fill(); ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(1.5, -31, C - 3, 60, 8); ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(29,20,64,.5)'; ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,.42)'; ctx.beginPath(); ctx.roundRect(6, -27, C - 12, 6, 3); ctx.fill(); ctx.strokeStyle = 'rgba(29,20,64,.18)'; ctx.lineWidth = 2; [-9, 6].forEach(o => { ctx.beginPath(); ctx.moveTo(7, o); ctx.lineTo(C - 7, o); ctx.stroke(); }); ctx.fillStyle = 'rgba(255,255,255,.75)'; [-15, 18].forEach(o => { ctx.beginPath(); ctx.arc(C / 2, o, 3.2, 0, 7); ctx.fill(); }); ctx.restore(); })));
      s.pulpos.forEach(p => { if (!(p.sale > 0)) return; const r = m.rios[p.rio], x = r.x0 + (p.c + .5) * r.cel, y = m.carriles[p.carril], q = Math.min(1, (1.5 - p.sale) * 3); oval(ctx, x, y + 46, 40, 11, 'rgba(255,255,255,.5)'); D.img(ctx, 'octopus', x, y + 44 - 30 * q + Math.sin(t * 8) * 3, 74, Math.sin(t * 6) * .12); D.text(ctx, '!', x + 38, y - 14, 44, '#ffd23f'); });
      // Fichas: las mías brillan
      s.fichas.forEach(f => { if (f.vuelve > 0 && !f.suelta || !ve(f.x) || f.suelta < 1.6 && Math.sin(t * 22) > .3) return; const b = Math.sin(t * 3.4 + f.bota) * 3.5, [col, osc] = COLORES[f.color]; ctx.fillStyle = 'rgba(29,20,64,.25)'; ctx.beginPath(); ctx.ellipse(f.x, f.y + 13, 17, 5, 0, 0, 7); ctx.fill();
        if (f.color === yo) { ctx.strokeStyle = m.mundo === 2 ? `rgba(255,190,40,${.6 + .35 * Math.sin(t * 4 + f.bota)})` : `rgba(255,255,255,${.55 + .35 * Math.sin(t * 4 + f.bota)})`; ctx.lineWidth = 7; ctx.beginPath(); ctx.roundRect(f.x - 20, f.y - 11 + b, 40, 24, 9); ctx.stroke(); }
        ctx.fillStyle = osc; ctx.beginPath(); ctx.roundRect(f.x - 19, f.y - 4 + b, 38, 17, 7); ctx.fill(); ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(f.x - 19, f.y - 10 + b, 38, 17, 7); ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(29,20,64,.5)'; ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.beginPath(); ctx.roundRect(f.x - 13, f.y - 7 + b, 16, 4, 2); ctx.fill(); });
      s.botas.forEach(b => { if (!b.hay || !ve(b.x)) return; ctx.fillStyle = `rgba(255,225,80,${.45 + .2 * Math.sin(t * 5)})`; ctx.beginPath(); ctx.arc(b.x, b.y, 32, 0, 7); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.stroke(); D.img(ctx, 'running-shoe', b.x, b.y + Math.sin(t * 4) * 4, 46, -.15); });
      sobre(ctx, t);
      // Lo que se mueve y los corredores, ordenados por altura: el de más abajo, delante
      const l = s.actores.filter(a => ve(a.x)).map(a => [a.y, () => { const v = a.bota > 0 && Math.hypot(a.vx, a.vy) > 20; if (v) for (let i = 1; i < 4; i++) { ctx.globalAlpha = .28 - i * .07; disco(ctx, a.x - a.dir.x * i * 22, a.y - a.dir.y * i * 22, 24, '#ffd23f'); } ctx.globalAlpha = a.inm > 0 && a.mareo <= 0 && Math.sin(t * 24) > 0 ? .55 : 1; D.corredor(ctx, a, a.i === yo ? a.yo && s.dos ? a.n.toUpperCase() : 'TÚ' : ''); ctx.globalAlpha = 1; if (a.mareo > 0) for (let i = 0; i < 3; i++) D.estrella(ctx, a.x + Math.cos(t * 7 + i * 2.1) * 30, a.y - 46 + Math.sin(t * 7 + i * 2.1) * 9, 9); if (nombres && a.i !== yo) D.text(ctx, a.n, a.x, a.y + 58, 21, '#fff'); }]);
      m.trampas.forEach(q => { if (!ve(q.x)) return;
        if (q.k === 'cangrejo') l.push([q.y, () => { oval(ctx, q.x, q.y + 20, 24, 7, 'rgba(29,20,64,.28)'); D.img(ctx, 'crab', q.x, q.y + Math.abs(Math.sin(t * 9)) * -5, 62, Math.sin(t * 9) * .1); }]);
        if (q.k === 'bola') { if (q.y > -40) l.push([q.y, () => { oval(ctx, q.x, q.y + 32, 34, 10, 'rgba(40,80,120,.3)'); disco(ctx, q.x, q.y, 38, K); disco(ctx, q.x, q.y, 34.5, '#f4fbff'); ctx.strokeStyle = '#a9cfe6'; ctx.lineWidth = 5; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { const g = q.y / 30 + i * 2.1; ctx.beginPath(); ctx.arc(q.x, q.y, 22 - i * 5, g, g + 1.1); ctx.stroke(); } }]); if (q.viene) D.text(ctx, '!', q.x, 160 + Math.sin(t * 14) * 5, 64, '#ff4d5e'); }
        if (q.k === 'geiser') { const g = geiser(q, s.t); if (g === 'humo') l.push([q.y, () => { for (let i = 0; i < 5; i++) { const v = (t * 1.1 + i * .2) % 1; humo(ctx, q.x + Math.sin(i * 2 + t * 3) * 12, q.y - v * 52, 9 + v * 15, .75 * (1 - v)); } ctx.strokeStyle = `rgba(255,220,70,${.55 + .4 * Math.sin(t * 16)})`; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(q.x, q.y, q.r, q.r * .8, 0, 0, 7); ctx.stroke(); }]);
          if (g === 'chorro') l.push([q.y + 30, () => { ctx.fillStyle = 'rgba(255,90,30,.4)'; ctx.beginPath(); ctx.ellipse(q.x, q.y, q.r, q.r * .8, 0, 0, 7); ctx.fill(); for (const [an, al, col] of [[30, 150, '#ff6a24'], [18, 128, '#ffb02e'], [8, 100, '#fff0a0']]) { const z = Math.sin(t * 30) * 6; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(q.x - an, q.y + 8); ctx.quadraticCurveTo(q.x - an * .6, q.y - al * .6, q.x - an * 1.1, q.y - al + z); ctx.quadraticCurveTo(q.x, q.y - al * 1.25 - z, q.x + an * 1.1, q.y - al - z); ctx.quadraticCurveTo(q.x + an * .6, q.y - al * .6, q.x + an, q.y + 8); ctx.closePath(); ctx.fill(); } }]); } });
      l.sort((a, b) => a[0] - b[0]).forEach(x => x[1]()); ctx.restore();
    },
  };
}
// Lo que flota en cada mundo: patitos, peces que saltan, trozos de hielo y burbujas de lava
function flota(c, mundo, x, y, dir, t) {
  c.save(); c.translate(x, y); if (mundo === 0) { c.scale(dir, 1); oval(c, 0, 10, 24, 6, 'rgba(255,255,255,.35)'); c.fillStyle = '#ffd23f'; c.beginPath(); c.ellipse(-2, 3, 18, 11, 0, 0, 7); c.fill(); disco(c, 11, -9, 9.5, '#ffdf6b'); c.fillStyle = '#ff8c42'; c.beginPath(); c.ellipse(21, -7, 6, 3.4, 0, 0, 7); c.fill(); disco(c, 13, -11, 2, K); oval(c, -4, 2, 9, 5.5, '#f2b91f', -.2); }
  else if (mundo === 1) { const s = Math.sin(t * 1.6); oval(c, 0, 12, 22, 6, 'rgba(255,255,255,.45)'); if (s > 0) { c.scale(dir, 1); c.translate(0, -s * 22); c.rotate(-.5 + (1 - s)); c.fillStyle = '#ff8c42'; c.strokeStyle = K; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-10, 0); c.lineTo(-22, -9); c.lineTo(-22, 9); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.ellipse(2, 0, 15, 9, 0, 0, 7); c.fill(); c.stroke(); disco(c, 9, -2, 2.2, K); } }
  else if (mundo === 2) { c.rotate(Math.sin(t) * .05); c.fillStyle = '#7fb8d8'; c.beginPath(); c.roundRect(-32, -8, 64, 26, 9); c.fill(); c.fillStyle = '#f4fbff'; c.beginPath(); c.roundRect(-32, -14, 64, 24, 9); c.fill(); }
  else { const s = (t * .8) % 1; c.globalAlpha = 1 - s * .7; disco(c, 0, 0, 6 + s * 14, '#ffd23f'); disco(c, 0, 0, 3 + s * 10, '#ff9a3a'); disco(c, 26, 12, 4 + (1 - s) * 6, '#ffd23f'); }
  c.restore();
}
