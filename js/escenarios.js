// Escenarios de la Zona de juegos: un lugar distinto para cada juego, dibujado en canvas.
// Lo que no se mueve se pinta una sola vez en una capa (capa()) y se copia cada fotograma: en móvil es lo que mantiene la fluidez.
// w,h en píxeles de canvas; u = unidad de pantalla (1 u ≈ 1 px en un móvil apaisado de 390 de alto); t en segundos.
export const unidad = (w, h) => Math.min(w, h) / 390;
export function azar(semilla) { let s = semilla >>> 0; return () => { s = (s + 0x6D2B79F5) | 0; let x = Math.imul(s ^ (s >>> 15), 1 | s); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; }
export function capa() {
  let cv = null, clave = '';
  return (ctx, w, h, pinta, extra = '') => {
    const k = `${w}x${h}${extra}`;
    if (k !== clave) { cv = cv || document.createElement('canvas'); cv.width = w; cv.height = h; pinta(cv.getContext('2d')); clave = k; }
    ctx.drawImage(cv, 0, 0);
  };
}
export function vert(c, y0, y1, ...cols) { const g = c.createLinearGradient(0, y0, 0, y1); cols.forEach((k, i) => g.addColorStop(i / (cols.length - 1), k)); return g; }
export function disco(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, 7); c.fill(); }
export function oval(c, x, y, rx, ry, col, rot = 0) { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, 7); c.fill(); }
function luz(c, x, y, r, col, fin) { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, fin); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); }
export function nube(c, x, y, s, col = 'rgba(255,255,255,.92)') { c.fillStyle = col; c.beginPath(); c.arc(x - s * .9, y, s * .5, 0, 7); c.arc(x - s * .25, y - s * .35, s * .68, 0, 7); c.arc(x + s * .5, y - s * .12, s * .55, 0, 7); c.arc(x + s, y + s * .08, s * .38, 0, 7); c.fill(); c.fillRect(x - s * .9, y, s * 1.9, s * .46); }
function colina(c, w, h, y, amp, n, fase, col) { c.fillStyle = col; c.beginPath(); c.moveTo(0, h); for (let i = 0; i <= 48; i++) { const x = w * i / 48; c.lineTo(x, y + Math.sin(i / 48 * Math.PI * n + fase) * amp + Math.sin(i / 48 * Math.PI * n * 2.3 + fase * 2) * amp * .3); } c.lineTo(w, h); c.fill(); }

// ---------- Corta la fruta: puesto de mercado al atardecer ----------
export function escenaMercado() {
  const fondo = capa(), toldo = capa();
  return {
    fondo(ctx, w, h, mundo = 0) {
      fondo(ctx, w, h, c => {
        if (mundo) { FONDOS[mundo](c, w, h, unidad(w, h)); return; }
        const u = unidad(w, h), r = azar(7), alto = h / Math.max(5, Math.round(h / (74 * u)));
        for (let y = 0, i = 0; y < h; y += alto, i++) { // pared de tablones con vetas y nudos
          c.fillStyle = vert(c, y, y + alto, ['#b9723c', '#ad6733', '#c07a43'][i % 3], ['#a5622f', '#9b5a2b', '#ad6a36'][i % 3]); c.fillRect(0, y, w, alto + 1);
          c.strokeStyle = 'rgba(84,42,15,.20)'; c.lineWidth = 1.6 * u;
          for (let k = 0; k < 5; k++) { const yy = y + alto * (.15 + .17 * k), o = r() * 9; c.beginPath(); for (let x = 0; x <= w; x += 26 * u) c.lineTo(x, yy + Math.sin(x / (90 * u) + o) * 3 * u); c.stroke(); }
          for (let k = 0; k < 2; k++) { const x = r() * w, yy = y + alto * (.3 + r() * .4); c.strokeStyle = 'rgba(84,42,15,.4)'; for (let q = 1; q < 4; q++) { c.beginPath(); c.ellipse(x, yy, 6 * q * u, 3 * q * u, 0, 0, 7); c.stroke(); } }
          c.fillStyle = 'rgba(60,28,8,.55)'; c.fillRect(0, y + alto - 3 * u, w, 3 * u); c.fillStyle = 'rgba(255,220,170,.22)'; c.fillRect(0, y, w, 2 * u);
          const j = w * (.2 + r() * .6); c.fillStyle = 'rgba(60,28,8,.5)'; c.fillRect(j, y, 2.5 * u, alto);
          [-10, 12].forEach(k => disco(c, j + k * u, y + alto / 2, 2.6 * u, 'rgba(60,28,8,.6)'));
        }
        luz(c, w * .5, h * .42, Math.max(w, h) * .55, 'rgba(255,214,130,.42)', 'rgba(255,214,130,0)');
        const v = c.createRadialGradient(w / 2, h / 2, Math.min(w, h) * .4, w / 2, h / 2, Math.max(w, h) * .72); v.addColorStop(0, 'rgba(50,18,8,0)'); v.addColorStop(1, 'rgba(50,18,8,.5)'); c.fillStyle = v; c.fillRect(0, 0, w, h);
      }, mundo);
    },
    frente(ctx, w, h, mundo = 0) { // toldo de rayas y cajas de fruta en las esquinas
      toldo(ctx, w, h, c => {
        const u = unidad(w, h), n = Math.max(6, Math.round(w / (58 * u))), a = w / n, y = 30 * u;
        c.fillStyle = 'rgba(40,14,5,.28)'; c.fillRect(0, y + a * .3, w, 14 * u);
        for (let i = 0; i < n; i++) { c.fillStyle = i % 2 ? '#fff4df' : ['#e8483f', '#1c9bd6', '#3f6fd1', '#7a3fc4'][mundo]; c.beginPath(); c.moveTo(i * a, 0); c.lineTo((i + 1) * a, 0); c.lineTo((i + 1) * a, y); c.arc((i + .5) * a, y, a / 2, 0, Math.PI); c.closePath(); c.fill(); c.strokeStyle = 'rgba(60,20,8,.25)'; c.lineWidth = 1.5 * u; c.stroke(); }
        c.fillStyle = vert(c, 0, y, 'rgba(60,20,8,.35)', 'rgba(60,20,8,0)'); c.fillRect(0, 0, w, y);
        [[-14 * u, ['#ff9f1c', '#ffb84d', '#ff8c00']], [w - 106 * u, [['#e63946', '#ff5d5d', '#d62839'], ['#8a5a34', '#a06c42', '#7a4d2b'], ['#4263c9', '#5f80e6', '#3550a8'], ['#e0338a', '#ff5fa8', '#c42476']][mundo]]].forEach(([x, cols]) => {
          const by = h - 34 * u; for (let i = 0; i < 5; i++) { const fx = x + (18 + i * 21) * u, fy = by - (i % 2 ? 9 : 2) * u; disco(c, fx, fy, 15 * u, cols[i % 3]); disco(c, fx - 5 * u, fy - 6 * u, 3.6 * u, 'rgba(255,255,255,.55)'); }
          for (let k = 0; k < 2; k++) { c.fillStyle = k ? '#d99a55' : '#e7ad69'; c.beginPath(); c.roundRect(x, by + k * 18 * u, 120 * u, 16 * u, 4 * u); c.fill(); c.strokeStyle = 'rgba(84,42,15,.6)'; c.lineWidth = 2 * u; c.stroke(); }
        });
      }, mundo);
    },
  };
}
const FONDOS = {
  1(c, w, h, u) { // playa: cielo, mar y arena
    c.fillStyle = vert(c, 0, h * .5, '#58c4f2', '#bdeefb'); c.fillRect(0, 0, w, h); luz(c, w * .78, h * .2, 150 * u, 'rgba(255,240,170,.9)', 'rgba(255,240,170,0)'); disco(c, w * .78, h * .2, 30 * u, '#fff3b0');
    nube(c, w * .22, h * .2, 30 * u); nube(c, w * .55, h * .29, 20 * u, 'rgba(255,255,255,.75)');
    c.fillStyle = vert(c, h * .44, h * .74, '#1e9fd0', '#4fd0dd'); c.fillRect(0, h * .44, w, h * .32); c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 2.5 * u; c.lineCap = 'round'; const r = azar(4);
    for (let i = 0; i < 16; i++) { const x = r() * w, y = h * (.47 + r() * .2), l = (14 + r() * 26) * u; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + l / 2, y - 5 * u, x + l, y); c.stroke(); }
    colina(c, w, h, h * .715, 7 * u, 5, 1, 'rgba(255,255,255,.85)'); colina(c, w, h, h * .735, 7 * u, 5, 1, '#f7d993'); c.fillStyle = vert(c, h * .76, h, 'rgba(214,150,70,0)', 'rgba(214,150,70,.45)'); c.fillRect(0, h * .76, w, h * .24);
    for (let i = 0; i < 70; i++) disco(c, r() * w, h * (.78 + r() * .22), (1 + r() * 1.6) * u, 'rgba(176,116,50,.4)');
  },
  2(c, w, h, u) { // nieve: montañas, pinos y copos
    c.fillStyle = vert(c, 0, h, '#6fa9dc', '#bfe0f5', '#e6f4fc'); c.fillRect(0, 0, w, h); const r = azar(12);
    for (let i = 0; i < 5; i++) { const x = w * (i * .25), a = h * (.24 + (i % 2) * .08), b = w * .24 + 40 * u, y = h * .68; c.fillStyle = '#7d9fc6'; c.beginPath(); c.moveTo(x - b, y); c.lineTo(x, y - a); c.lineTo(x + b, y); c.fill(); c.fillStyle = '#f7fcff'; c.beginPath(); c.moveTo(x - b * .3, y - a * .7); c.lineTo(x, y - a); c.lineTo(x + b * .3, y - a * .7); c.lineTo(x + b * .1, y - a * .78); c.lineTo(x - b * .08, y - a * .66); c.fill(); }
    colina(c, w, h, h * .66, 12 * u, 3, 2, '#d3e8f6');
    for (let i = 0; i < 9; i++) { const x = w * (.04 + i * .115), y = h * (.7 + (i % 3) * .02), s = (26 + r() * 16) * u; for (let k = 0; k < 3; k++) { c.fillStyle = k % 2 ? '#3f8f78' : '#357d69'; c.beginPath(); c.moveTo(x - s * (.6 - k * .13), y - k * s * .5); c.lineTo(x, y - s * (.9 + k * .5)); c.lineTo(x + s * (.6 - k * .13), y - k * s * .5); c.fill(); } disco(c, x, y - s * 1.8, s * .12, '#fff'); }
    colina(c, w, h, h * .78, 14 * u, 2, 4, '#f4fafe'); for (let i = 0; i < 60; i++) disco(c, r() * w, r() * h, (1.2 + r() * 2.4) * u, 'rgba(255,255,255,.8)');
  },
  3(c, w, h, u) { // noche: luna, casas y farolillos
    c.fillStyle = vert(c, 0, h, '#1c1b4d', '#3b2f7d', '#6b3f8e'); c.fillRect(0, 0, w, h); const r = azar(31);
    for (let i = 0; i < 70; i++) disco(c, r() * w, r() * h * .6, (.7 + r() * 1.5) * u, 'rgba(255,255,255,.75)');
    luz(c, w * .2, h * .24, 110 * u, 'rgba(255,246,200,.45)', 'rgba(255,246,200,0)'); disco(c, w * .2, h * .24, 28 * u, '#fff3c4'); disco(c, w * .2 + 11 * u, h * .24 - 6 * u, 24 * u, '#2d2768');
    for (let x = -10 * u, i = 0; x < w; i++) { const a = (54 + r() * 34) * u, b = (70 + r() * 70) * u, y = h * .86 - b; c.fillStyle = i % 2 ? '#241d57' : '#2c2363'; c.fillRect(x, y, a, h); c.beginPath(); c.moveTo(x - 6 * u, y); c.lineTo(x + a / 2, y - 26 * u); c.lineTo(x + a + 6 * u, y); c.fill(); for (let k = 0; k < 4; k++) if (r() < .6) { c.fillStyle = 'rgba(255,209,102,.75)'; c.fillRect(x + a * (k % 2 ? .6 : .2), y + (12 + (k >> 1) * 30) * u, a * .2, 14 * u); } x += a; }
    const n = Math.max(4, Math.round(w / (90 * u))), y0 = h * .3; c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 2 * u; c.beginPath(); c.moveTo(0, y0 - 20 * u); c.quadraticCurveTo(w / 2, y0 + 50 * u, w, y0 - 20 * u); c.stroke();
    for (let i = 0; i < n; i++) { const t = (i + .5) / n, x = w * t, y = y0 - 20 * u + 140 * u * t * (1 - t) + 14 * u, col = ['#ff6b6b', '#ffd23f', '#5fd0ff', '#ff8fc7'][i % 4]; luz(c, x, y, 44 * u, 'rgba(255,220,140,.4)', 'rgba(255,220,140,0)'); oval(c, x, y, 12 * u, 14 * u, col); c.fillStyle = 'rgba(40,14,60,.5)'; c.fillRect(x - 6 * u, y - 16 * u, 12 * u, 4 * u); c.fillRect(x - 6 * u, y + 12 * u, 12 * u, 4 * u); }
  },
};

// Fruta propia, entera y cortada por dentro (los iconos no enseñan la pulpa). Se guarda ya dibujada: hay muchas a la vez.
const PIEL = { sandia: ['#5dbb4a', '#1f7a35'], manzana: ['#ff6b6b', '#c81d2f'], naranja: ['#ffb347', '#f07d00'], fresa: ['#ff6680', '#d61f3e'], pina: ['#ffd65a', '#e39a10'], kiwi: ['#b08a55', '#775428'], melocoton: ['#ffc48f', '#ff8a5c'], dorada: ['#fff6b8', '#ffb703'], hielo: ['#f2fcff', '#6cc7f5'], coco: ['#a8744a', '#5f3a1f'], arandano: ['#7f9bf0', '#2f459e'], pitaya: ['#ff7fbd', '#d11f76'], uva: ['#c58bff', '#6a2fb5'] };
export const PULPA = { sandia: '#ff4d6d', manzana: '#fff1c9', naranja: '#ffa62b', fresa: '#ff8fa3', pina: '#ffe169', kiwi: '#8ac926', melocoton: '#ffb56b', dorada: '#ffe45c', hielo: '#d6f3ff', coco: '#fffdf5', arandano: '#a9b9ff', pitaya: '#fff5fa', uva: '#d9b3ff', racimo: '#b98aff' };
function contorno(c, tipo, r) {
  c.beginPath();
  if (tipo === 'fresa') { c.moveTo(0, r * 1.05); c.bezierCurveTo(-r * .75, r * .7, -r * 1.25, -r * .45, -r * .55, -r * .75); c.quadraticCurveTo(0, -r * .95, r * .55, -r * .75); c.bezierCurveTo(r * 1.25, -r * .45, r * .75, r * .7, 0, r * 1.05); }
  else if (tipo === 'manzana' || tipo === 'dorada' || tipo === 'melocoton') { c.moveTo(0, -r * .68); c.bezierCurveTo(-r * .55, -r * 1.12, -r * 1.15, -r * .6, -r * .98, r * .1); c.bezierCurveTo(-r * .86, r * .78, -r * .4, r * 1.05, 0, r * .88); c.bezierCurveTo(r * .4, r * 1.05, r * .86, r * .78, r * .98, r * .1); c.bezierCurveTo(r * 1.15, -r * .6, r * .55, -r * 1.12, 0, -r * .68); }
  else if (tipo === 'pina') c.ellipse(0, r * .12, r * .8, r * .98, 0, 0, 7);
  else if (tipo === 'kiwi') c.ellipse(0, 0, r * .98, r * .84, 0, 0, 7);
  else if (tipo === 'hielo') c.roundRect(-r * .9, -r * .9, r * 1.8, r * 1.8, r * .38);
  else c.arc(0, 0, r, 0, 7);
  c.closePath();
}
function hoja(c, x, y, l, rot, col = '#4caf50') { c.save(); c.translate(x, y); c.rotate(rot); c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(l * .5, -l * .42, l, 0); c.quadraticCurveTo(l * .5, l * .42, 0, 0); c.fill(); c.strokeStyle = 'rgba(20,70,30,.6)'; c.lineWidth = l * .06; c.stroke(); c.restore(); }
function pintaEntera(c, tipo, r) {
  if (tipo === 'racimo') { // uvas en triángulo, con su rabito y su hoja
    c.strokeStyle = '#6b3f1d'; c.lineWidth = r * .12; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -r * .7); c.lineTo(r * .1, -r * 1.15); c.stroke(); hoja(c, r * .05, -r * .85, r * .8, -.3);
    [[-.62, -.5], [0, -.58], [.62, -.5], [-.34, 0], [.34, 0], [0, .52]].forEach(([x, y]) => { c.save(); c.translate(x * r, y * r); pintaEntera(c, 'uva', r * .42); c.restore(); }); return;
  }
  const [cl, os] = PIEL[tipo];
  if (tipo === 'pitaya') for (let i = 0; i < 9; i++) { const a = i * .7; hoja(c, Math.cos(a) * r * .72, Math.sin(a) * r * .72, r * .52, a - .35, '#8fd14f'); }
  if (tipo === 'pina') for (let i = -3; i <= 3; i++) hoja(c, 0, -r * .72, r * (.95 - Math.abs(i) * .1), -Math.PI / 2 + i * .32, i % 2 ? '#2f9e44' : '#51b85a');
  const g = c.createRadialGradient(-r * .35, -r * .4, r * .1, 0, 0, r * 1.15); g.addColorStop(0, cl); g.addColorStop(1, os);
  contorno(c, tipo, r); c.fillStyle = g; c.fill();
  c.save(); c.clip();
  if (tipo === 'sandia') { c.strokeStyle = '#14532d'; c.lineWidth = r * .13; for (let i = -3; i <= 3; i++) { c.beginPath(); for (let k = 0; k <= 10; k++) { const a = -Math.PI / 2 + Math.PI * k / 10; c.lineTo(Math.cos(a) * r * i * .34 + (k % 2 ? 1 : -1) * r * .05, Math.sin(a) * r * 1.02); } c.stroke(); } }
  if (tipo === 'naranja') { const q = azar(3); for (let i = 0; i < 34; i++) disco(c, (q() - .5) * r * 1.9, (q() - .5) * r * 1.9, r * .03, 'rgba(190,85,0,.4)'); }
  if (tipo === 'fresa') for (let y = -2; y <= 3; y++) for (let x = -3; x <= 3; x++) oval(c, (x + (y & 1) * .5) * r * .32, y * r * .3, r * .045, r * .075, '#ffe08a');
  if (tipo === 'pina') { c.strokeStyle = 'rgba(150,85,0,.6)'; c.lineWidth = r * .06; for (let i = -7; i <= 7; i++) { c.beginPath(); c.moveTo(i * r * .33 - r, -r); c.lineTo(i * r * .33 + r, r * 1.3); c.moveTo(i * r * .33 + r, -r); c.lineTo(i * r * .33 - r, r * 1.3); c.stroke(); } }
  if (tipo === 'kiwi') { const q = azar(9); c.strokeStyle = 'rgba(70,45,15,.45)'; c.lineWidth = r * .03; for (let i = 0; i < 60; i++) { const x = (q() - .5) * r * 2, y = (q() - .5) * r * 1.8; c.beginPath(); c.moveTo(x, y); c.lineTo(x + r * .07, y + r * .05); c.stroke(); } }
  if (tipo === 'hielo') { c.strokeStyle = '#fff'; c.lineWidth = r * .1; c.lineCap = 'round'; for (let i = 0; i < 6; i++) { c.save(); c.rotate(i * Math.PI / 3); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -r * .62); c.moveTo(-r * .17, -r * .54); c.lineTo(0, -r * .36); c.lineTo(r * .17, -r * .54); c.stroke(); c.restore(); } }
  if (tipo === 'coco') { const q = azar(17); c.strokeStyle = 'rgba(225,180,130,.5)'; c.lineWidth = r * .035; for (let i = 0; i < 46; i++) { const x = (q() - .5) * r * 2, y = (q() - .5) * r * 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x + r * .05, y + r * .2); c.stroke(); } [[-.2, -.5], [.2, -.5], [0, -.2]].forEach(([x, y]) => disco(c, x * r, y * r, r * .11, '#2e1a0c')); }
  if (tipo === 'arandano') { c.fillStyle = '#26377f'; c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, k = r * (i % 2 ? .17 : .4); c.lineTo(Math.cos(a) * k, -r * .35 + Math.sin(a) * k * .75); } c.fill(); }
  if (tipo === 'melocoton') { luz(c, r * .5, r * .2, r * .9, 'rgba(230,60,60,.5)', 'rgba(230,60,60,0)'); c.strokeStyle = 'rgba(190,70,40,.55)'; c.lineWidth = r * .06; c.beginPath(); c.moveTo(0, -r * .7); c.quadraticCurveTo(-r * .4, 0, -r * .05, r * .85); c.stroke(); }
  c.restore();
  oval(c, -r * .42, -r * .42, r * .25, r * .13, 'rgba(255,255,255,.6)', -.7);
  if (tipo === 'manzana' || tipo === 'melocoton' || tipo === 'dorada') { c.strokeStyle = '#6b3f1d'; c.lineWidth = r * .11; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -r * .66); c.quadraticCurveTo(r * .02, -r * .95, r * .12, -r * 1.12); c.stroke(); hoja(c, r * .06, -r * .9, r * .6, -.35); }
  if (tipo === 'naranja') { disco(c, 0, -r * .84, r * .1, '#4c8c2b'); hoja(c, 0, -r * .86, r * .55, -.4); }
  if (tipo === 'fresa') for (let i = 0; i < 5; i++) hoja(c, 0, -r * .84, r * .6, Math.PI * (.02 + i * .24), '#43a047');
  contorno(c, tipo, r); c.strokeStyle = 'rgba(40,14,20,.55)'; c.lineWidth = r * .075; c.stroke();
}
// Media fruta: el lado (−1/1) conserva la piel y enseña el corte ovalado con su pulpa
function pintaMedia(c, tipo, r, lado) {
  c.save(); c.beginPath(); c.rect(lado < 0 ? -r * 2 : 0, -r * 2, r * 2, r * 4); c.clip(); pintaEntera(c, tipo, r); c.restore();
  const ry = tipo === 'pina' ? r * .98 : tipo === 'kiwi' ? r * .84 : tipo === 'fresa' ? r * .88 : r * .9, cy = tipo === 'pina' ? r * .12 : tipo === 'fresa' ? r * .08 : 0, rx = r * .4;
  if (tipo === 'sandia') { oval(c, 0, cy, rx, ry, '#2b8a3e'); oval(c, 0, cy, rx * .88, ry * .93, '#e9ffd9'); oval(c, 0, cy, rx * .74, ry * .85, PULPA.sandia); for (let i = -2; i <= 2; i++) oval(c, (i % 2 ? .12 : -.1) * r, i * r * .27, r * .035, r * .07, '#241015'); return; }
  oval(c, 0, cy, rx, ry, PIEL[tipo][1]); oval(c, 0, cy, rx * .86, ry * .93, tipo === 'naranja' ? '#fff0d0' : PULPA[tipo]);
  if (tipo === 'naranja') { oval(c, 0, cy, rx * .74, ry * .84, PULPA.naranja); c.strokeStyle = '#fff0d0'; c.lineWidth = r * .045; for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4; c.beginPath(); c.moveTo(Math.cos(a) * rx * .7, Math.sin(a) * ry * .8); c.lineTo(-Math.cos(a) * rx * .7, -Math.sin(a) * ry * .8); c.stroke(); } }
  if (tipo === 'coco') oval(c, 0, 0, rx * .5, ry * .6, '#dcefee');
  if (tipo === 'pitaya') { const q = azar(5); for (let i = 0; i < 22; i++) { const a = q() * 6.3, k = Math.sqrt(q()) * .75; oval(c, Math.cos(a) * rx * k, Math.sin(a) * ry * k, r * .03, r * .045, '#2b1b2e'); } }
  if (tipo === 'kiwi') { oval(c, 0, 0, rx * .3, ry * .3, '#f4ffd6'); for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; oval(c, Math.cos(a) * rx * .46, Math.sin(a) * ry * .46, r * .025, r * .045, '#1b2a10'); } }
  if (tipo === 'manzana' || tipo === 'dorada') [-1, 1].forEach(k => oval(c, k * r * .06, r * .05, r * .045, r * .1, '#6b3f1d'));
  if (tipo === 'melocoton') { oval(c, 0, r * .05, rx * .45, ry * .4, '#a4512b'); oval(c, -r * .03, 0, rx * .22, ry * .24, '#c77445'); }
  if (tipo === 'fresa') oval(c, 0, cy, rx * .32, ry * .55, '#ffe3e8');
  if (tipo === 'pina') oval(c, 0, cy, rx * .28, ry * .75, '#fff0a8');
}
const _frutas = new Map();
export function fruta(ctx, tipo, x, y, r, rot = 0, lado = 0) {
  const R = Math.max(8, Math.round(r)), k = `${tipo}${R}${lado}`; let s = _frutas.get(k);
  if (!s) { if (_frutas.size > 80) _frutas.clear(); s = document.createElement('canvas'); s.width = s.height = Math.ceil(R * 4); const c = s.getContext('2d'); c.translate(R * 2, R * 2); lado ? pintaMedia(c, tipo, R, lado) : pintaEntera(c, tipo, R); _frutas.set(k, s); }
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.drawImage(s, -R * 2, -R * 2); ctx.restore();
}

// ---------- Burbujas: fondo del mar ----------
export function escenaMar(dibuja) { // dibuja(ctx,slug,x,y,tam,rot) → iconos Fluent
  const fondo = capa(), BANCOS = [[['tropical-fish', .22, 34, .9], ['fish', .36, 30, -.7], ['turtle', .55, 46, .45], ['tropical-fish', .66, 28, -1.1], ['octopus', .78, 40, .3]],
    [['spouting-whale', .3, 74, .35], ['fish', .48, 26, -.9], ['fish', .56, 30, -.8], ['dolphin', .7, 52, 1]], [['fish', .25, 28, .8], ['shark', .42, 62, -.6], ['tropical-fish', .62, 26, 1], ['octopus', .76, 46, -.3]], [['octopus', .3, 50, .3], ['tropical-fish', .5, 26, -.8], ['fish', .68, 30, .6]]];
  return {
    fondo(ctx, w, h, t, mar = 0) { // mar: arrecife, hielo, barco hundido o abismo
      const u = unidad(w, h);
      fondo(ctx, w, h, c => {
        c.fillStyle = vert(c, 0, h, ...AGUA[mar]); c.fillRect(0, 0, w, h);
        colina(c, w, h, h * .74, 26 * u, 3, 1, LEJOS[mar][0]); colina(c, w, h, h * .82, 18 * u, 4, 3, LEJOS[mar][1]); if (HONDO[mar]) HONDO[mar](c, w, h, u);
        const q = azar(21);
        c.fillStyle = vert(c, h * .86, h, ...SUELO[mar]); c.beginPath(); c.moveTo(0, h); for (let i = 0; i <= 30; i++) c.lineTo(w * i / 30, h * .9 + Math.sin(i * .7) * 7 * u); c.lineTo(w, h); c.fill();
        for (let i = 0; i < 60; i++) disco(c, q() * w, h * (.93 + q() * .07), (1 + q() * 2) * u, 'rgba(160,100,40,.35)');
        for (let i = 0; i < 9; i++) { // corales ramificados y esponjas
          const x = w * (.03 + i * .118 + q() * .03), y = h * .93, s = (24 + q() * 26) * u, col = CORAL[mar][i % 4];
          if (i % 3 === 2) { [-.7, 0, .7].forEach((k, j) => { const a = s * (j === 1 ? 1.2 : .8); c.fillStyle = col; c.beginPath(); c.roundRect(x + k * s * .5 - s * .17, y - a, s * .34, a + 6 * u, s * .16); c.fill(); oval(c, x + k * s * .5, y - a + s * .1, s * .12, s * .06, 'rgba(60,10,50,.5)'); }); }
          else { c.strokeStyle = col; c.lineCap = 'round'; const rama = (x0, y0, a, l, g) => { const x1 = x0 + Math.cos(a) * l, y1 = y0 + Math.sin(a) * l; c.lineWidth = g; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); if (g > 3 * u) { rama(x1, y1, a - .5, l * .72, g * .7); rama(x1, y1, a + .5, l * .72, g * .7); } }; rama(x, y + 4 * u, -Math.PI / 2, s * .55, 9 * u); }
        }
        [[.2, 30], [.52, 24], [.86, 34]].forEach(([x, s]) => { oval(c, w * x, h * .95, s * 1.3 * u, s * .7 * u, '#5b7690'); oval(c, w * x - s * .3 * u, h * .93, s * .7 * u, s * .3 * u, 'rgba(255,255,255,.18)'); });
        c.save(); c.translate(w * .68, h * .955); for (let i = 0; i < 5; i++) { c.rotate(Math.PI * .4); oval(c, 0, -9 * u, 5.5 * u, 11 * u, '#ff8c42'); } disco(c, 0, 0, 5 * u, '#ffb27a'); c.restore();
      }, mar);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; // rayos de sol
      for (let i = 0; i < 5; i++) { const x = w * (.08 + i * .22) + Math.sin(t * .35 + i) * 24 * u; ctx.fillStyle = `rgba(190,245,255,${(mar === 3 ? .4 : 1) * (.07 + .04 * Math.sin(t * .8 + i * 2))})`; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 46 * u, 0); ctx.lineTo(x - 40 * u, h * .88); ctx.lineTo(x - 150 * u, h * .88); ctx.fill(); }
      ctx.restore();
      BANCOS[mar].forEach(([slug, y, s, v], i) => { const ancho = w + 160 * u, x = ((t * Math.abs(v) * 34 * u + i * ancho * .37) % ancho), px = v > 0 ? x - 80 * u : w + 80 * u - x; ctx.save(); ctx.globalAlpha = mar === 3 ? .35 : .5; ctx.translate(px, h * y + Math.sin(t * 1.3 + i) * 9 * u); if (v > 0) ctx.scale(-1, 1); dibuja(ctx, slug, 0, 0, s * u, Math.sin(t * 3 + i) * .06); ctx.restore(); });
      for (let i = 0; i < 9; i++) { // algas
        const x = w * (.06 + i * .11), n = 7, l = (60 + (i * 37) % 60) * u; ctx.strokeStyle = ALGA[mar][i % 2]; ctx.lineCap = 'round'; ctx.lineWidth = 7 * u; ctx.beginPath(); ctx.moveTo(x, h * .95);
        for (let k = 1; k <= n; k++) ctx.lineTo(x + Math.sin(t * 1.4 + i + k * .5) * k * 2.6 * u, h * .95 - l * k / n); ctx.stroke();
      }
      if (mar === 3) for (let i = 0; i < 22; i++) { const x = w * ((i * .381 + .03) % 1) + Math.sin(t * .5 + i * 2) * 14 * u, y = h * ((i * .237 + .1 - t * .008 + 9) % .9), k = .5 + .5 * Math.sin(t * 1.6 + i * 1.7); luz(ctx, x, y, (8 + 7 * k) * u, `rgba(130,255,230,${.3 + .45 * k})`, 'rgba(130,255,230,0)'); } // plancton que brilla
    },
  };
}
const AGUA = [['#5fe0f0', '#1fb0dc', '#0b78b8', '#0a4a8c'], ['#d9f5ff', '#86cfee', '#3f93cb', '#2465a3'], ['#7fd6b8', '#3a9c8f', '#1b6a70', '#123f52'], ['#3a3f9a', '#26266f', '#171650', '#0e0c38']];
const LEJOS = [['rgba(8,60,120,.55)', 'rgba(6,48,100,.6)'], ['rgba(60,125,180,.5)', 'rgba(40,100,160,.55)'], ['rgba(14,60,66,.55)', 'rgba(10,46,56,.6)'], ['rgba(70,50,150,.45)', 'rgba(40,28,100,.7)']];
const SUELO = [['#ffe2a0', '#e0a95a'], ['#f4fbff', '#b9daee'], ['#d9c48a', '#a3854a'], ['#5a4a9a', '#33296b']];
const CORAL = [['#ff6b9d', '#ff9f1c', '#b67bff', '#ff5d5d'], ['#a9dcf5', '#c9b8ff', '#8fc7f0', '#e6f6ff'], ['#d98a4a', '#c9637a', '#e0b04a', '#8f7bd0'], ['#5ff0d0', '#ff7bd5', '#8f8bff', '#ffd76b']];
const ALGA = [['#2fbf71', '#1f9d6b'], ['#5fb8a8', '#4aa39a'], ['#5d9a3c', '#3f7f3a'], ['#3fd6c0', '#7a5fe0']];
// Lo propio de cada mar, detrás de la arena
const HONDO = {
  1(c, w, h, u) { // témpanos: la punta fuera y lo gordo debajo del agua
    c.fillStyle = 'rgba(255,255,255,.55)'; c.fillRect(0, 0, w, 5 * u);
    [[.12, 120, .34], [.5, 90, .2], [.88, 140, .4]].forEach(([x, a, p]) => { const X = w * x, A = a * u, P = h * p; c.fillStyle = 'rgba(255,255,255,.6)'; c.beginPath(); c.moveTo(X - A * .7, 0); c.lineTo(X + A * .7, 0); c.lineTo(X + A * .46, P * .5); c.lineTo(X + A * .1, P); c.lineTo(X - A * .3, P * .72); c.closePath(); c.fill(); c.fillStyle = 'rgba(130,195,232,.5)'; c.beginPath(); c.moveTo(X + A * .7, 0); c.lineTo(X + A * .46, P * .5); c.lineTo(X + A * .1, P); c.lineTo(X + A * .16, 0); c.fill(); });
  },
  2(c, w, h, u) { // un barco pirata volcado y un cofre
    const s = Math.min(w * .5, 330 * u); c.save(); c.translate(w * .5, h * .9); c.rotate(-.13); c.fillStyle = '#4a3a34'; c.strokeStyle = 'rgba(20,24,40,.55)'; c.lineWidth = 3 * u;
    [[-.16, .62], [.18, .5]].forEach(([x, a]) => { c.fillRect(s * x - 5 * u, -s * a, 10 * u, s * a); c.fillRect(s * x - s * .13, -s * a * .82, s * .26, 6 * u); c.save(); c.fillStyle = 'rgba(226,214,180,.5)'; c.beginPath(); c.moveTo(s * x - s * .12, -s * a * .8); c.lineTo(s * x + s * .12, -s * a * .8); c.quadraticCurveTo(s * x + s * .07, -s * a * .6, s * x + s * .1, -s * a * .46); c.lineTo(s * x + s * .02, -s * a * .52); c.lineTo(s * x - s * .09, -s * a * .44); c.closePath(); c.fill(); c.restore(); });
    c.fillStyle = '#6b4a35'; c.beginPath(); c.moveTo(-s * .52, -s * .24); c.lineTo(-s * .32, -s * .16); c.lineTo(s * .3, -s * .16); c.lineTo(s * .5, -s * .27); c.quadraticCurveTo(s * .44, s * .08, s * .2, s * .1); c.lineTo(-s * .3, s * .1); c.quadraticCurveTo(-s * .48, 0, -s * .52, -s * .24); c.fill(); c.stroke();
    for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-s * .44, -s * .1 + i * s * .06); c.lineTo(s * .42, -s * .1 + i * s * .06); c.stroke(); } for (let i = 0; i < 4; i++) { disco(c, -s * .24 + i * s * .16, -s * .07, s * .032, '#2a2030'); } c.restore();
  },
  3(c, w, h, u) { // montes oscuros y chimeneas que brillan
    [[.2, 60], [.55, 90], [.83, 50]].forEach(([x, a]) => { luz(c, w * x, h * .86 - a * u, 90 * u, 'rgba(255,120,200,.3)', 'rgba(255,120,200,0)'); c.fillStyle = '#1b1648'; c.beginPath(); c.moveTo(w * x - 34 * u, h); c.lineTo(w * x - 12 * u, h * .88 - a * u); c.lineTo(w * x + 12 * u, h * .88 - a * u); c.lineTo(w * x + 34 * u, h); c.fill(); oval(c, w * x, h * .88 - a * u, 12 * u, 4 * u, '#ff7bd5'); });
  },
};
export function burbuja(ctx, x, y, r, dorada, t = 0) {
  const g = ctx.createRadialGradient(x - r * .3, y - r * .35, r * .1, x, y, r);
  if (dorada) { g.addColorStop(0, 'rgba(255,250,210,.5)'); g.addColorStop(.7, 'rgba(255,214,70,.35)'); g.addColorStop(1, 'rgba(255,170,0,.75)'); }
  else { g.addColorStop(0, 'rgba(255,255,255,.12)'); g.addColorStop(.72, 'rgba(180,240,255,.18)'); g.addColorStop(.9, 'rgba(255,170,240,.35)'); g.addColorStop(1, 'rgba(150,235,255,.8)'); }
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, r * (1 + Math.sin(t * 4 + x) * .025), r * (1 - Math.sin(t * 4 + x) * .025), 0, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = r * .055; ctx.stroke();
}
export function brillo(ctx, x, y, r) { // reflejo por encima de lo que va dentro de la burbuja
  ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = r * .1; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(x, y, r * .76, Math.PI * 1.08, Math.PI * 1.36); ctx.stroke(); disco(ctx, x - r * .2, y - r * .74, r * .05, '#fff'); disco(ctx, x + r * .5, y + r * .52, r * .07, 'rgba(255,255,255,.6)');
}

// ---------- Memoria: claro del bosque ----------
export function escenaBosque() {
  const fondo = capa();
  return { fondo(ctx, w, h, t, mundo = 1) {
    const u = unidad(w, h);
    fondo(ctx, w, h, c => {
      if (mundo === 0) { // la granja: colinas, granero y valla
        const q = azar(4); c.fillStyle = vert(c, 0, h, '#8fdcff', '#d9f5ff', '#f4fbe0'); c.fillRect(0, 0, w, h); disco(c, w * .8, h * .16, 30 * u, '#fff1a8'); disco(c, w * .8, h * .16, 22 * u, '#ffd84d'); nube(c, w * .24, h * .14, 24 * u); nube(c, w * .58, h * .1, 18 * u);
        colina(c, w, h, h * .46, 18 * u, 2, 1, '#b5e39a'); const x = w * .12, y = h * .5, z = 64 * u; c.fillStyle = '#d9483b'; c.fillRect(x - z * .5, y - z * .7, z, z * .8); c.beginPath(); c.moveTo(x - z * .6, y - z * .66); c.lineTo(x - z * .34, y - z * 1.05); c.lineTo(x + z * .34, y - z * 1.05); c.lineTo(x + z * .6, y - z * .66); c.closePath(); c.fillStyle = '#8f2d2a'; c.fill(); c.fillStyle = '#fff3dc'; c.fillRect(x - z * .2, y - z * .4, z * .4, z * .5); c.fillStyle = '#d9483b'; c.fillRect(x - z * .16, y - z * .36, z * .32, z * .46);
        colina(c, w, h, h * .56, 14 * u, 3, 0, '#93d37c'); colina(c, w, h, h * .74, 12 * u, 2, 2, '#74c065'); for (let i = 0; i < 9; i++) { c.strokeStyle = 'rgba(60,130,50,.22)'; c.lineWidth = 7 * u; c.beginPath(); c.moveTo(w * (i / 8), h); c.lineTo(w * (.3 + i / 20), h * .78); c.stroke(); }
        c.strokeStyle = '#fff8e8'; c.lineCap = 'round'; c.lineWidth = 7 * u; [.93, .965].forEach(k => { c.beginPath(); c.moveTo(0, h * k); c.lineTo(w, h * k); c.stroke(); }); for (let x = 20 * u; x < w; x += 46 * u) { c.beginPath(); c.moveTo(x, h * .9); c.lineTo(x, h); c.stroke(); } for (let i = 0; i < 18; i++) disco(c, w * q(), h * (.6 + q() * .28), 3 * u, ['#fff', '#ffd23f', '#ff8fc7'][i % 3]); return; }
      if (mundo === 3) { // la selva, al atardecer
        const q = azar(9); c.fillStyle = vert(c, 0, h, '#ffb65c', '#ff9a55', '#c9683f', '#3f6b3f'); c.fillRect(0, 0, w, h); disco(c, w * .5, h * .34, 66 * u, 'rgba(255,240,170,.5)'); disco(c, w * .5, h * .34, 48 * u, '#fff0a8'); colina(c, w, h, h * .62, 16 * u, 3, 1, '#4f8a4a'); colina(c, w, h, h * .78, 12 * u, 4, 2, '#3a7040');
        for (let i = 0; i < 7; i++) { const x = w * ((i + .3 + q() * .4) / 7), b = h * (.66 + q() * .2), a = (120 + q() * 90) * u, d = (q() - .5) * 50 * u; c.strokeStyle = '#4a3325'; c.lineWidth = 11 * u; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, b); c.quadraticCurveTo(x, b - a * .6, x + d, b - a); c.stroke(); for (let k = 0; k < 7; k++) { c.save(); c.translate(x + d, b - a); c.rotate(k * .9); c.fillStyle = k % 2 ? '#2f6b3c' : '#3c8048'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(30 * u, -18 * u, 62 * u, 8 * u); c.quadraticCurveTo(28 * u, 6 * u, 0, 0); c.fill(); c.restore(); } }
        for (let i = 0; i < 22; i++) { const x = w * (i + q()) / 22; oval(c, x, h * .99, 34 * u, 15 * u, ['#1f5230', '#2b6a3b', '#184527'][i % 3], -1 + q() * 2); } return; }
      const q = azar(12); c.fillStyle = vert(c, 0, h, '#bdf0a8', '#6fcf7c', '#2c9462', '#1c6b4c'); c.fillRect(0, 0, w, h);
      luz(c, w * .5, h * .1, Math.max(w, h) * .6, 'rgba(255,250,190,.85)', 'rgba(255,250,190,0)');
      [['rgba(70,160,105,.55)', 11, 14], ['rgba(35,115,80,.75)', 8, 24]].forEach(([col, n, g]) => { for (let i = 0; i < n; i++) { const x = w * (i + q()) / n, a = g * (.7 + q() * .7) * u; c.fillStyle = col; c.beginPath(); c.moveTo(x - a / 2, 0); c.lineTo(x + a / 2, 0); c.lineTo(x + a * .75, h * .85); c.lineTo(x - a * .75, h * .85); c.fill(); } });
      colina(c, w, h, h * .8, 12 * u, 3, 2, '#2f8f55'); colina(c, w, h, h * .9, 9 * u, 5, 0, '#3fae5f');
      [[0, 0], [w, 0]].forEach(([x, y], s) => { for (let i = 0; i < 26; i++) { const a = q() * 1.57 + (s ? 1.57 : 0), d = q() * 105 * u, x0 = x + Math.cos(a) * d * 1.25, y0 = y + Math.sin(a) * d * .8; oval(c, x0, y0, 30 * u, 13 * u, ['#1f7a48', '#2b9958', '#176039'][i % 3], a + q()); } });
      for (let i = 0; i < 16; i++) { const x = w * q(), y = h * (.9 + q() * .09), col = ['#fff', '#ffd23f', '#ff8fc7'][i % 3]; for (let k = 0; k < 5; k++) disco(c, x + Math.cos(k * 1.257) * 4.5 * u, y + Math.sin(k * 1.257) * 4.5 * u, 3 * u, col); disco(c, x, y, 2.4 * u, '#ff9f1c'); }
      [[.05, 22], [.95, 26]].forEach(([x, s]) => { c.fillStyle = '#fff3dc'; c.beginPath(); c.roundRect(w * x - s * .25 * u, h * .92 - s * .5 * u, s * .5 * u, s * u, 5 * u); c.fill(); c.fillStyle = '#e8483f'; c.beginPath(); c.arc(w * x, h * .92 - s * .4 * u, s * .8 * u, Math.PI, 0); c.fill(); [-.4, .05, .45].forEach((k, j) => disco(c, w * x + k * s * u, h * .92 - s * (j === 1 ? .9 : .62) * u, s * .13 * u, '#fff')); });
    }, mundo);
    if (mundo) for (let i = 0; i < 16; i++) { const x = (Math.sin(i * 7.3) * .5 + .5) * w + Math.sin(t * .6 + i) * 22 * u, y = h * (.15 + ((i * .137) % .8)) + Math.cos(t * .8 + i * 2) * 14 * u, a = .35 + .35 * Math.sin(t * 2.4 + i * 1.7); disco(ctx, x, y, 7 * u, `rgba(255,250,170,${a * .3})`); disco(ctx, x, y, 2.4 * u, `rgba(255,255,220,${a})`); }
  } };
}

// ---------- Simón: escenario de concierto ----------
// Los cuatro escenarios del mapa de Simón: cielo del fondo, suelo y adorno
const TEATRO = [['#1a0b3d', '#43168a', '#7a1fa8', '#5b2b86', '#2a1050'], ['#5a1230', '#b23a3f', '#e8853f', '#8a3b2a', '#4a1a1c'], ['#0c3550', '#176f8f', '#45b3c4', '#1f6a80', '#0e3446'], ['#070b2e', '#16256e', '#3a2f9a', '#2a2a78', '#10123f']];
export function escenaConcierto() {
  const fondo = capa();
  return { fondo(ctx, w, h, t, color, golpe, mundo = 0) {
    const u = unidad(w, h), T = TEATRO[mundo];
    fondo(ctx, w, h, c => {
      c.fillStyle = vert(c, 0, h, T[0], T[1], T[2]); c.fillRect(0, 0, w, h);
      const n = Math.max(8, Math.round(w / (46 * u))), a = w / n; // telón
      for (let i = 0; i < n; i++) { const g = c.createLinearGradient(i * a, 0, (i + 1) * a, 0); g.addColorStop(0, 'rgba(0,0,0,.32)'); g.addColorStop(.5, 'rgba(255,120,220,.12)'); g.addColorStop(1, 'rgba(0,0,0,.32)'); c.fillStyle = g; c.fillRect(i * a, 0, a, h * .84); }
      if (mundo === 1) for (let i = 0; i < 16; i++) { c.fillStyle = i % 2 ? 'rgba(255,240,200,.16)' : 'rgba(120,10,30,.16)'; const a0 = Math.PI * i / 16, L = w + h; c.beginPath(); c.moveTo(w / 2, -20 * u); c.lineTo(w / 2 + Math.cos(a0) * L, Math.sin(a0) * L); c.lineTo(w / 2 + Math.cos(a0 + Math.PI / 16) * L, Math.sin(a0 + Math.PI / 16) * L); c.fill(); } // la carpa
      if (mundo === 2) { const q = azar(8); for (let i = 0; i < 16; i++) { const x = w * (i + .5) / 16, y = h * (.12 + q() * .6), z = (16 + q() * 22) * u; c.fillStyle = `rgba(225,250,255,${.1 + q() * .16})`; c.strokeStyle = 'rgba(255,255,255,.28)'; c.lineWidth = 2 * u; c.beginPath(); c.moveTo(x, y - z * 1.4); c.lineTo(x + z, y); c.lineTo(x, y + z * 1.4); c.lineTo(x - z, y); c.closePath(); c.fill(); c.stroke(); } }
      if (mundo === 3) { const q = azar(3); for (let i = 0; i < 70; i++) disco(c, w * q(), h * .8 * q(), (.8 + q() * 2) * u, `rgba(255,255,${200 + Math.floor(q() * 55)},${.35 + q() * .6})`); }
      c.fillStyle = vert(c, h * .84, h, T[3], T[4]); c.fillRect(0, h * .84, w, h * .16); c.fillStyle = 'rgba(255,210,63,.85)'; c.fillRect(0, h * .84, w, 3 * u);
      for (let i = -8; i <= 8; i++) { c.strokeStyle = 'rgba(255,255,255,.08)'; c.lineWidth = 2 * u; c.beginPath(); c.moveTo(w / 2 + i * w * .07, h * .84); c.lineTo(w / 2 + i * w * .14, h); c.stroke(); }
      [[.015, 1], [.985, -1]].forEach(([x, s]) => { const bx = s > 0 ? w * x : w * x - 84 * u; [0, 1].forEach(k => { const y = h * .9 - (k + 1) * 92 * u; c.fillStyle = '#17102e'; c.beginPath(); c.roundRect(bx, y, 84 * u, 88 * u, 8 * u); c.fill(); c.strokeStyle = '#6b4bb0'; c.lineWidth = 3 * u; c.stroke(); disco(c, bx + 42 * u, y + 46 * u, 32 * u, '#3a2a66'); disco(c, bx + 42 * u, y + 46 * u, 24 * u, '#241742'); disco(c, bx + 42 * u, y + 46 * u, 9 * u, '#8f75d6'); }); });
    }, `|${mundo}`);
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    ['255,80,120', '80,160,255', '90,240,140', '255,215,90'].forEach((k, i) => { const x = w * (.14 + i * .24), a = Math.sin(t * .8 + i * 1.6) * .32; ctx.save(); ctx.translate(x, -10 * u); ctx.rotate(a); const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, `rgba(${k},.38)`); g.addColorStop(1, `rgba(${k},0)`); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-8 * u, 0); ctx.lineTo(8 * u, 0); ctx.lineTo(95 * u, h); ctx.lineTo(-95 * u, h); ctx.fill(); ctx.restore(); });
    ctx.restore();
    const n = 22, a = w / n; for (let i = 0; i < n; i++) { const v = (.25 + .75 * Math.abs(Math.sin(t * 3.1 + i * 1.9) * Math.sin(t * 1.7 + i))) * (14 + 46 * golpe) * u; ctx.fillStyle = color || 'rgba(190,140,255,.55)'; ctx.globalAlpha = .7; ctx.fillRect(i * a + a * .18, h * .84 - v, a * .64, v); } ctx.globalAlpha = 1;
  } };
}

// ---------- Rana: charca ----------
// Las cuatro charcas del mapa: cielo, sol (o luna), dos colinas, copas de los árboles, agua, orilla y nubes
const TINTA_R = '#1d1440';
const CHARCA = [
  { cielo: ['#86dcff', '#cdf3ff', '#fff6cf'], sol: '#ffe066', halo: 'rgba(255,240,150,.5)', col: ['#a5dfa0', '#74c77e'], copa: ['#4fae62', '#72c77a'], agua: ['#4fc3d9', '#1b7fa6'], orilla: '#5cb85f', nube: 'rgba(255,255,255,.92)' },
  { cielo: ['#7fa8ff', '#ffc2e2', '#ffe9c7'], sol: '#fff1a8', halo: 'rgba(255,225,190,.6)', col: ['#b9a7ea', '#8f86d8'], copa: ['#e77fb3', '#ffa9cf'], agua: ['#5fd6d0', '#2380a8'], orilla: '#63b98c', nube: 'rgba(255,245,252,.92)' },
  { cielo: ['#5cc1ea', '#bfe9f2', '#ffe7b0'], sol: '#ffd45c', halo: 'rgba(255,220,130,.5)', col: ['#f0c46a', '#d98f45'], copa: ['#e2703a', '#f5a04c'], agua: ['#58b7cf', '#22708f'], orilla: '#c99a45', nube: 'rgba(255,255,255,.95)' },
  { cielo: ['#141a4d', '#2f3a86', '#5a5fb0'], sol: '#fff6d6', halo: 'rgba(255,246,214,.22)', col: ['#2c3a78', '#21305f'], copa: ['#1f5a5c', '#2c7a70'], agua: ['#2b5f9c', '#122f5e'], orilla: '#2f6d5e', nube: 'rgba(190,200,255,.25)' },
  { cielo: ['#3f8f9e', '#a9dccb', '#ffe2b8'], sol: '#fff0c2', halo: 'rgba(255,235,190,.5)', col: ['#7f9fb0', '#5d7d94'], copa: ['#3f7f86', '#63a79f'], agua: ['#4fb0b8', '#1d5f78'], orilla: '#6f8f6a', nube: 'rgba(255,255,255,.85)' },
  { cielo: ['#4a2a86', '#9a55c4', '#ffb3d6'], sol: '#ffe9b0', halo: 'rgba(255,220,240,.4)', col: ['#7b4db0', '#5c3894'], copa: ['#c0569f', '#ee8fc4'], agua: ['#6f6fe0', '#2d2f86'], orilla: '#8a5ab8', nube: 'rgba(255,225,250,.55)' },
];
export function escenaCharca() {
  const fondo = capa();
  return {
    fondo(ctx, w, h, t, mundo = 0) {
      const u = unidad(w, h), agua = h * .74, P = CHARCA[mundo] || CHARCA[0], noche = mundo === 3;
      fondo(ctx, w, h, c => {
        const q = azar(5); c.fillStyle = vert(c, 0, agua, ...P.cielo); c.fillRect(0, 0, w, agua);
        if (noche) for (let i = 0; i < 60; i++) disco(c, q() * w, q() * h * .5, (.7 + q() * 1.5) * u, 'rgba(255,255,255,.8)');
        disco(c, w * .85, h * .2, 44 * u, P.halo); disco(c, w * .85, h * .2, 31 * u, P.sol); if (noche) { disco(c, w * .85 - 9 * u, h * .2 - 6 * u, 6 * u, '#e6dcb8'); disco(c, w * .85 + 10 * u, h * .2 + 9 * u, 4 * u, '#e6dcb8'); }
        if (mundo !== 2) { nube(c, w * .2, h * .2, 34 * u, P.nube); nube(c, w * .62, h * .13, 24 * u, P.nube); } colina(c, w, agua, h * .56, 24 * u, 3, 0, P.col[0]); colina(c, w, agua, h * .64, 16 * u, 4, 2, P.col[1]);
        for (let i = 0; i < 9; i++) { const x = w * (i + q() * .8) / 9, s = (22 + q() * 20) * u, y = h * .66; c.fillStyle = noche ? '#3d3352' : '#8a5a34'; c.fillRect(x - s * .1, y - s * .2, s * .2, s * .7); disco(c, x, y - s * .5, s * .55, P.copa[0]); disco(c, x - s * .15, y - s * .65, s * .3, P.copa[1]); }
        c.fillStyle = vert(c, agua, h, ...P.agua); c.fillRect(0, agua, w, h - agua); c.fillStyle = P.orilla; c.beginPath(); c.moveTo(0, agua + 5 * u); for (let i = 0; i <= 40; i++) c.lineTo(w * i / 40, agua - (5 + Math.sin(i * 1.3) * 4) * u); c.lineTo(w, agua + 5 * u); c.fill();
        [[.13, .9, 34], [.3, .97, 26], [.72, .96, 30], [.9, .88, 38]].forEach(([x, y, s], i) => { nenufar(c, w * x, h * y, s * u); if (i % 2) flor(c, w * x, h * y - 6 * u, 11 * u); });
      }, mundo);
      if (mundo === 1) for (let i = 0; i < 8; i++) { const r = (4 + i % 3 * 3) * u, k = (t * .05 + i * .137) % 1; ctx.globalAlpha = .5 * Math.sin(k * Math.PI); burbuja(ctx, w * ((i * .29 + .06) % 1) + Math.sin(t + i) * 12 * u, agua * (1 - k), r, false, t); ctx.globalAlpha = 1; }
      if (mundo === 4) for (let i = 0; i < 5; i++) tuerca(ctx, w * (.1 + i * .2), h * (.3 + (i % 3) * .1) + Math.sin(t * .8 + i) * 8 * u, (13 + i % 3 * 5) * u, t * (i % 2 ? .4 : -.3) + i, 'rgba(60,90,110,.28)');
      if (mundo === 5) for (let i = 0; i < 14; i++) { const a = Math.max(0, Math.sin(t * 1.6 + i * 2.1)), x = w * ((i * .37 + .04) % 1), y = h * (.12 + (i % 7) * .08), r = (5 + i % 3 * 3) * u * a; ctx.fillStyle = `rgba(255,245,200,${(a * .8).toFixed(2)})`; ctx.beginPath(); for (let k = 0; k < 8; k++) { const d = k % 2 ? r * .3 : r, g = k * Math.PI / 4; ctx.lineTo(x + Math.cos(g) * d, y + Math.sin(g) * d); } ctx.fill(); }
      if (mundo === 2) { [0, 1, 2].forEach(i => nube(ctx, (i * .4 * w + t * (22 + i * 9) * u) % (w + 160 * u) - 80 * u, h * (.13 + i * .07), (30 - i * 5) * u, P.nube)); for (let i = 0; i < 6; i++) { const x = (i * 173 * u + t * 60 * u) % (w + 40 * u) - 20 * u; oval(ctx, x, h * (.3 + i * .06) + Math.sin(t * 2 + i) * 16 * u, 6 * u, 3 * u, i % 2 ? '#e2703a' : '#f2b13c', t * 2 + i); } }
      for (let i = 0; i < 9; i++) { const y = agua + (h - agua) * (.18 + i * .09), x = (i * 137 * u + t * (8 + i) * u) % (w + 80 * u) - 40 * u; ctx.strokeStyle = `rgba(255,255,255,${noche ? .2 : .4})`; ctx.lineWidth = 2.5 * u; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (18 + i * 3) * u, y); ctx.stroke(); }
      [[.03, 1], [.055, 1.25], [.945, 1.2], [.975, .95]].forEach(([x, s], i) => { const b = Math.sin(t * 1.2 + i) * 5 * u, y0 = h * .86, l = 105 * s * u; ctx.strokeStyle = '#3f8f45'; ctx.lineWidth = 5 * u; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(w * x, y0); ctx.quadraticCurveTo(w * x, y0 - l * .5, w * x + b, y0 - l); ctx.stroke(); ctx.strokeStyle = '#7a4a24'; ctx.lineWidth = 11 * u; ctx.beginPath(); ctx.moveTo(w * x + b, y0 - l); ctx.lineTo(w * x + b * 1.1, y0 - l - 22 * u); ctx.stroke(); });
      if (noche) for (let i = 0; i < 9; i++) { const x = w * ((i * .23 + .05) % 1) + Math.sin(t * .8 + i * 2) * 24 * u, y = h * (.42 + (i % 4) * .07) + Math.sin(t * 1.3 + i) * 12 * u, a = .4 + .4 * Math.sin(t * 3 + i * 2); disco(ctx, x, y, 7 * u, `rgba(255,235,120,${(a * .35).toFixed(2)})`); disco(ctx, x, y, 2.4 * u, `rgba(255,245,170,${(.2 + a).toFixed(2)})`); }
      else [0, 1].forEach(i => { const x = w * (i ? .78 : .22) + Math.sin(t * .7 + i * 3) * 60 * u, y = h * (i ? .48 : .4) + Math.sin(t * 1.9 + i) * 16 * u, al = Math.sin(t * 34) * .5; ctx.save(); ctx.translate(x, y); if (Math.cos(t * .7 + i * 3) < 0) ctx.scale(-1, 1); [-1, 1].forEach(k => oval(ctx, -2 * u, -5 * u, 13 * u, 3.6 * u, 'rgba(255,255,255,.75)', -1.1 * k + al * k)); ctx.strokeStyle = i ? '#e8483f' : '#2f7bd6'; ctx.lineWidth = 3.6 * u; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-15 * u, 1 * u); ctx.lineTo(8 * u, 0); ctx.stroke(); disco(ctx, 10 * u, 0, 4 * u, i ? '#b02a24' : '#1f5aa3'); ctx.restore(); });
    },
    hoja: nenufar,
    // El imán cuelga de una barra de metal; tira: 0 a 1, cuánto se ven las ondas; tiene: lleva el caramelo
    iman(c, x, y, r, t, tiene, cansado) {
      c.lineCap = 'butt'; c.strokeStyle = TINTA_R; c.lineWidth = r * .44; c.beginPath(); c.moveTo(x, 0); c.lineTo(x, y - r * .8); c.stroke(); c.strokeStyle = '#aebccb'; c.lineWidth = r * .24; c.stroke();
      if (!tiene && !cansado) for (let i = 0; i < 2; i++) { const k = (t * .7 + i * .5) % 1; c.globalAlpha = .7 * k; c.strokeStyle = '#fff'; c.lineWidth = r * .12; c.beginPath(); c.arc(x, y + r * .7, r * (1.5 - k), .2 * Math.PI, .8 * Math.PI); c.stroke(); } c.globalAlpha = 1;
      c.save(); c.translate(x + (tiene ? Math.sin(t * 40) * r * .03 : 0), y);
      const arco = (col, g) => { c.strokeStyle = col; c.lineWidth = g; c.beginPath(); c.moveTo(-r * .62, r * .62); c.lineTo(-r * .62, -r * .1); c.arc(0, -r * .1, r * .62, Math.PI, 0); c.lineTo(r * .62, r * .62); c.stroke(); };
      arco(TINTA_R, r * .68); c.fillStyle = TINTA_R; [-1, 1].forEach(k => c.fillRect(k * r * .62 - r * .34, r * .5, r * .68, r * .28)); arco('#e8483f', r * .48); c.fillStyle = cansado ? '#9fb0c0' : '#f2f7fb'; [-1, 1].forEach(k => c.fillRect(k * r * .62 - r * .24, r * .32, r * .48, r * .36));
      c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = r * .1; c.lineCap = 'round'; c.beginPath(); c.arc(0, -r * .1, r * .72, Math.PI * 1.1, Math.PI * 1.4); c.stroke(); c.restore(); },
    // Una boca del portal: remolino; azul y naranja para ver cuál es la pareja de cuál
    portal(c, x, y, r, t, k, golpe, apagado) { const q = r * (1 + golpe * .35 + Math.sin(t * 3 + k * 2) * .04), col = k ? ['#ff8a3d', '#ffd23f'] : ['#2f7bd6', '#8fe3ff']; c.save(); c.globalAlpha = apagado ? .35 : 1; c.translate(x, y);
      disco(c, 0, 0, q * 1.45, k ? 'rgba(255,190,90,.3)' : 'rgba(120,200,255,.35)'); disco(c, 0, 0, q * 1.14, TINTA_R); disco(c, 0, 0, q * 1.02, col[0]); disco(c, 0, 0, q * .78, '#3a1f6e');
      c.rotate(t * (k ? -2.4 : 2.4)); c.lineCap = 'round'; c.strokeStyle = col[1]; for (let i = 0; i < 3; i++) { c.rotate(Math.PI * 2 / 3); c.lineWidth = q * .14; c.beginPath(); for (let j = 0; j <= 10; j++) { const a = j * .2, d = q * (.1 + j * .062); c.lineTo(Math.cos(a) * d, Math.sin(a) * d); } c.stroke(); } disco(c, 0, 0, q * .14, '#fff'); c.restore(); },
    // Postes hasta el agua, para que ninguna pieza flote en el aire
    poste(c, x, y, h, u) { c.lineCap = 'round'; c.strokeStyle = TINTA_R; c.lineWidth = 11 * u; c.beginPath(); c.moveTo(x, y); c.lineTo(x, h * .93); c.stroke(); c.strokeStyle = '#7fae4e'; c.lineWidth = 6 * u; c.stroke(); c.strokeStyle = '#5c8638'; c.lineWidth = 6 * u; for (let k = y + 26 * u; k < h * .92; k += 30 * u) { c.beginPath(); c.moveTo(x, k); c.lineTo(x, k + 1.5 * u); c.stroke(); } oval(c, x, h * .935, 20 * u, 5 * u, 'rgba(255,255,255,.35)'); },
    // Repisa de madera para cuando la rana está en alto. Las piezas se dibujan aquí; dónde van y qué hacen, en rana.js
    tronco(c, x, y, u) { c.strokeStyle = TINTA_R; c.lineWidth = 3 * u; c.fillStyle = '#9a6238'; c.beginPath(); c.roundRect(x - 92 * u, y - 9 * u, 184 * u, 24 * u, 12 * u); c.fill(); c.stroke(); c.fillStyle = '#e2b27a'; c.beginPath(); c.ellipse(x + 82 * u, y + 3 * u, 8 * u, 12 * u, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#6dbb4f'; c.beginPath(); c.roundRect(x - 80 * u, y - 13 * u, 150 * u, 10 * u, 5 * u); c.fill(); },
    seta(c, x, y, r, golpe) { const k = 1 - golpe * .22; c.strokeStyle = TINTA_R; c.lineWidth = r * .08; c.fillStyle = '#fff1d6'; c.beginPath(); c.roundRect(x - r * .32, y, r * .64, r * 1.3, r * .25); c.fill(); c.stroke();
      c.save(); c.translate(x, y + r * .3); c.scale(1 + golpe * .14, k); c.fillStyle = '#f0476a'; c.beginPath(); c.moveTo(-r * 1.12, 0); c.bezierCurveTo(-r * 1.1, -r * 1.7, r * 1.1, -r * 1.7, r * 1.12, 0); c.quadraticCurveTo(0, r * .34, -r * 1.12, 0); c.fill(); c.stroke(); [[-.55, -.5, .2], [.1, -.85, .24], [.62, -.4, .17]].forEach(([a, b, s]) => disco(c, a * r, b * r, s * r, '#fff')); c.restore(); },
    zarza(c, x, y, r) { c.fillStyle = TINTA_R; c.beginPath(); for (let i = 0; i < 20; i++) { const a = i * Math.PI / 10, d = i % 2 ? r * .72 : r * 1.28; c.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d); } c.closePath(); c.fill(); c.strokeStyle = '#ff6b7d'; c.lineWidth = r * .12; c.stroke(); disco(c, x, y, r * .7, '#7b2f8f'); [-1, 1].forEach(k => { disco(c, x + k * r * .27, y - r * .06, r * .19, '#fff'); disco(c, x + k * r * .23, y - r * .02, r * .09, TINTA_R); c.strokeStyle = TINTA_R; c.lineWidth = r * .1; c.beginPath(); c.moveTo(x + k * r * .5, y - r * .36); c.lineTo(x + k * r * .1, y - r * .22); c.stroke(); }); c.beginPath(); c.arc(x, y + r * .46, r * .2, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); },
    ventilador(c, x, y, d, u, giro) { c.save(); c.translate(x, y); c.scale(d, 1); c.strokeStyle = TINTA_R; c.lineWidth = 3.5 * u; c.fillStyle = '#3f7fe0'; c.beginPath(); c.roundRect(-34 * u, -20 * u, 30 * u, 40 * u, 10 * u); c.fill(); c.stroke(); c.fillStyle = '#e8f3ff'; c.beginPath(); c.ellipse(4 * u, 0, 19 * u, 34 * u, 0, 0, 7); c.fill(); c.stroke();
      c.fillStyle = '#ffd23f'; for (let i = 0; i < 3; i++) { const a = giro + i * Math.PI * 2 / 3; c.beginPath(); c.ellipse(4 * u + Math.cos(a) * 8 * u, Math.sin(a) * 15 * u, 7 * u, 13 * u, Math.atan2(Math.sin(a) * 1.8, Math.cos(a)) + Math.PI / 2, 0, 7); c.fill(); } disco(c, 4 * u, 0, 5.5 * u, '#f0476a'); c.restore(); },
  };
}
function tuerca(c, x, y, r, a, col) { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = col; c.beginPath(); for (let i = 0; i < 32; i++) { const d = i % 4 < 2 ? r : r * .76; c.lineTo(Math.cos(i * Math.PI / 16) * d, Math.sin(i * Math.PI / 16) * d); } c.closePath(); c.moveTo(r * .34, 0); c.arc(0, 0, r * .34, 0, Math.PI * 2, true); c.fill(); c.restore(); }
function nenufar(c, x, y, s) { oval(c, x, y + s * .12, s * 1.25, s * .42, 'rgba(10,60,80,.3)'); c.fillStyle = '#3fa654'; c.beginPath(); c.moveTo(x, y); c.ellipse(x, y, s * 1.2, s * .4, 0, .25, Math.PI * 2 - .12); c.closePath(); c.fill(); c.strokeStyle = '#2b7f3d'; c.lineWidth = s * .05; c.stroke(); c.strokeStyle = 'rgba(200,255,190,.4)'; for (let i = 1; i < 7; i++) { const a = .3 + i * .85; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * s, y + Math.sin(a) * s * .33); c.stroke(); } }
function flor(c, x, y, s) { for (let i = 0; i < 7; i++) oval(c, x + Math.cos(Math.PI + i * Math.PI / 6) * s * .55, y + Math.sin(Math.PI + i * Math.PI / 6) * s * .45, s * .62, s * .27, i % 2 ? '#ff9ecb' : '#ffc4e0', Math.PI + i * Math.PI / 6); disco(c, x, y - s * .1, s * .26, '#ffd23f'); }

// ---------- Ordena las bolas: laboratorio ----------
export function escenaLaboratorio() {
  const fondo = capa();
  return { fondo(ctx, w, h, t, mesa) { // mesa: y donde apoyan los tubos
    const u = unidad(w, h);
    fondo(ctx, w, h, c => {
      c.fillStyle = vert(c, 0, h, '#8fe3e8', '#54b9d6'); c.fillRect(0, 0, w, h); const l = 46 * u; c.strokeStyle = 'rgba(255,255,255,.22)'; c.lineWidth = 2 * u; for (let x = 0; x < w; x += l) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); } for (let y = 0; y < h; y += l) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
      const vx = w * .06, vy = mesa - 210 * u; // ventana y estantes solo si hay sitio a los lados
      if (w > h) {
        c.fillStyle = '#fff'; c.beginPath(); c.roundRect(vx - 7 * u, vy - 7 * u, 104 * u, 94 * u, 10 * u); c.fill(); c.fillStyle = vert(c, vy, vy + 80 * u, '#4aa8ff', '#c9efff'); c.fillRect(vx, vy, 90 * u, 80 * u); nube(c, vx + 46 * u, vy + 32 * u, 15 * u); c.fillStyle = '#fff'; c.fillRect(vx + 43 * u, vy, 5 * u, 80 * u);
        const sx = w - 118 * u, sy = mesa - 120 * u; c.fillStyle = '#b9743c'; c.beginPath(); c.roundRect(sx - 6 * u, sy, 118 * u, 9 * u, 4 * u); c.fill();
        [['#ff6b9d', 0], ['#ffd23f', 1], ['#7ee081', 2]].forEach(([k, i]) => { const x = sx + (18 + i * 34) * u, y = sy; c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.moveTo(x - 5 * u, y - 38 * u); c.lineTo(x + 5 * u, y - 38 * u); c.lineTo(x + 5 * u, y - 24 * u); c.lineTo(x + 15 * u, y); c.lineTo(x - 15 * u, y); c.lineTo(x - 5 * u, y - 24 * u); c.closePath(); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 2 * u; c.stroke(); c.fillStyle = k; c.beginPath(); c.moveTo(x - 9 * u, y - 14 * u); c.lineTo(x + 9 * u, y - 14 * u); c.lineTo(x + 14 * u, y - 1.5 * u); c.lineTo(x - 14 * u, y - 1.5 * u); c.fill(); });
      } else { nube(c, w * .2, h * .16, 26 * u, 'rgba(255,255,255,.5)'); nube(c, w * .8, h * .2, 20 * u, 'rgba(255,255,255,.5)'); }
      c.fillStyle = vert(c, mesa, h, '#f3b06a', '#c9803d'); c.fillRect(0, mesa, w, h - mesa); c.fillStyle = 'rgba(255,240,210,.7)'; c.fillRect(0, mesa, w, 4 * u); c.fillStyle = 'rgba(100,50,15,.35)'; c.fillRect(0, mesa + 16 * u, w, 3 * u);
    }, `|${Math.round(mesa)}`);
    if (w > h) for (let i = 0; i < 6; i++) { const k = (t * .4 + i * .17) % 1; disco(ctx, w - (100 - (i % 3) * 34) * u + Math.sin(t * 2 + i) * 4 * u, mesa - 160 * u - k * 60 * u, (2 + k * 4) * u, `rgba(255,255,255,${.6 * (1 - k)})`); }
  } };
}
const _bolas = new Map();
export function bola(ctx, x, y, r, col, sq = 0) { // bola de cristal; sq = aplastamiento al caer
  const R = Math.max(4, Math.round(r)), k = col + R; let s = _bolas.get(k);
  if (!s) { if (_bolas.size > 60) _bolas.clear(); s = document.createElement('canvas'); s.width = s.height = R * 2 + 6; const c = s.getContext('2d'); c.translate(R + 3, R + 3); disco(c, 0, 0, R, col); const g = c.createRadialGradient(-R * .35, -R * .4, R * .1, 0, 0, R); g.addColorStop(0, 'rgba(255,255,255,.75)'); g.addColorStop(.35, 'rgba(255,255,255,.08)'); g.addColorStop(.75, 'rgba(0,0,0,.04)'); g.addColorStop(1, 'rgba(20,10,60,.42)'); disco(c, 0, 0, R, g); oval(c, -R * .36, -R * .44, R * .24, R * .14, 'rgba(255,255,255,.95)', -.7); c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = R * .09; c.beginPath(); c.arc(0, 0, R * .8, .5, 1.5); c.stroke(); c.strokeStyle = 'rgba(29,20,64,.75)'; c.lineWidth = Math.max(1.5, R * .08); c.beginPath(); c.arc(0, 0, R, 0, 7); c.stroke(); _bolas.set(k, s); }
  ctx.save(); ctx.translate(x, y + r * sq); ctx.scale(1 + sq * .6, 1 - sq); ctx.drawImage(s, -s.width / 2, -s.height / 2); ctx.restore();
}

// ---------- 2048: cuarto de juguetes ----------
export function escenaJuguetes() {
  const fondo = capa();
  return { fondo(ctx, w, h, t, mundo = 0) {
    const u = unidad(w, h);
    fondo(ctx, w, h, c => {
      const q = azar(6);
      if (mundo === 1) { c.fillStyle = vert(c, 0, h, '#ffcf8a', '#ffe7c0'); c.fillRect(0, 0, w, h); disco(c, w * .82, h * .18, 30 * u, '#fff3c0'); [['#d9a066', .5, 26], ['#c08550', .66, 20], ['#a06a3c', .82, 14]].forEach(([k, y, a], i) => colina(c, w, h, h * y, a * u, 2 + i, i, k)); for (let i = 0; i < 16; i++) { const x = w * q(), y = h * (.7 + q() * .28), z = (9 + q() * 15) * u; c.fillStyle = i % 2 ? '#8d8799' : '#a9a3b5'; c.beginPath(); for (let k = 0; k < 7; k++) c.lineTo(x + Math.cos(k * .9) * z * (.8 + q() * .3), y + Math.sin(k * .9) * z * .7); c.closePath(); c.fill(); } return; }
      if (mundo === 2) { c.fillStyle = vert(c, 0, h, '#4b2a8c', '#8a4fc4', '#e59ae0'); c.fillRect(0, 0, w, h); for (let i = 0; i < 50; i++) disco(c, w * q(), h * q() * .8, (1 + q() * 2.4) * u, `rgba(255,240,180,${.3 + q() * .6})`); colina(c, w, h, h * .82, 16 * u, 3, 1, '#6b3aa8'); colina(c, w, h, h * .91, 10 * u, 4, 2, '#552c8c'); return; }
      if (mundo === 3) { c.fillStyle = vert(c, 0, h, '#0b1038', '#1f2a72', '#4a3a98'); c.fillRect(0, 0, w, h); for (let i = 0; i < 90; i++) disco(c, w * q(), h * q(), (.7 + q() * 1.8) * u, `rgba(255,255,255,${.3 + q() * .6})`); disco(c, w * .84, h * .32, 34 * u, '#ff8a5c'); c.strokeStyle = '#ffe08a'; c.lineWidth = 6 * u; c.beginPath(); c.ellipse(w * .84, h * .32, 58 * u, 12 * u, -.3, 0, 7); c.stroke(); disco(c, w * .92, h * .82, 46 * u, '#5fd0c8'); disco(c, w * .9, h * .79, 9 * u, '#49b3ac'); return; }
      c.fillStyle = vert(c, 0, h, '#7ad7ff', '#b9ecff', '#ffe9f3'); c.fillRect(0, 0, w, h); colina(c, w, h, h * .78, 20 * u, 3, 1, '#a8e6a1'); colina(c, w, h, h * .87, 12 * u, 5, 0, '#7fd286');
      ['#ff5d6c', '#ff9f1c', '#ffd23f', '#5fd068', '#3fa7ff', '#a66bff'].forEach((k, i) => { c.strokeStyle = k; c.globalAlpha = .5; c.lineWidth = 9 * u; c.beginPath(); c.arc(w / 2, h * .95, Math.max(w * .36, h * .3) - i * 9 * u, Math.PI, 0); c.stroke(); }); c.globalAlpha = 1;
      const cubo = (x, y, s, k, l) => { c.fillStyle = k; c.beginPath(); c.roundRect(x, y, s, s, s * .14); c.fill(); c.fillStyle = 'rgba(0,0,0,.14)'; c.fillRect(x + s * .04, y + s * .86, s * .92, s * .1); c.fillStyle = 'rgba(255,255,255,.8)'; c.beginPath(); c.roundRect(x + s * .15, y + s * .13, s * .7, s * .68, s * .1); c.fill(); c.fillStyle = k; c.font = `${s * .58}px 'Lilita One',system-ui`; c.textAlign = 'center'; c.fillText(l, x + s / 2, y + s * .67); c.strokeStyle = 'rgba(29,20,64,.35)'; c.lineWidth = 2 * u; c.beginPath(); c.roundRect(x, y, s, s, s * .14); c.stroke(); };
      const s = 50 * u, y = h - 12 * u; if (w > h * 1.3) { cubo(20 * u, y - s, s, '#ff5d6c', '1'); cubo(24 * u + s, y - s, s, '#3fa7ff', '2'); cubo(45 * u, y - 2 * s - 2 * u, s, '#5fd068', '3'); cubo(w - 24 * u - 2 * s, y - s, s, '#ff9f1c', '4'); cubo(w - 20 * u - s, y - s, s, '#a66bff', '5'); cubo(w - 46 * u - s, y - 2 * s - 2 * u, s, '#ff8fc7', '6'); }
    }, `|${mundo}`); if (mundo > 1) return;
    [[.1, .2, 26, 5], [.86, .16, 30, 4], [.5, .08, 18, 7]].forEach(([x, y, s, v], i) => nube(ctx, ((w * x + t * v * u) % (w + 120 * u)) - 20 * u * i, h * y, s * u, 'rgba(255,255,255,.85)'));
  } };
}

// ---------- Penaltis: estadio lleno ----------
export function escenaEstadio() {
  const fondo = capa(), gradas = [capa(), capa()];
  const publico = (c, w, h, fila) => { const u = unidad(w, h), q = azar(40 + fila), piel = ['#ffd3a8', '#e6a877', '#b87547', '#7d4a2a'], ropa = ['#ff5d6c', '#ffd23f', '#3fa7ff', '#fff', '#5fd068', '#ff8fc7']; c.clearRect(0, 0, w, h); for (let k = fila; k < 6; k += 2) { const y = h * (.075 + k * .078); for (let x = -10 * u + (k % 3) * 8 * u; x < w + 20 * u; x += 25 * u) { if (q() < .07) continue; const r = 7.4 * u, p = piel[Math.floor(q() * 4)], m = ropa[Math.floor(q() * 6)]; if (q() < .3) { c.strokeStyle = p; c.lineWidth = 4 * u; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - 7 * u, y + 13 * u); c.lineTo(x - 11 * u, y - 7 * u); c.moveTo(x + 7 * u, y + 13 * u); c.lineTo(x + 11 * u, y - 7 * u); c.stroke(); } c.fillStyle = m; c.beginPath(); c.roundRect(x - 9 * u, y + 7 * u, 18 * u, 19 * u, 6 * u); c.fill(); disco(c, x, y, r, p); c.fillStyle = q() < .4 ? m : ['#3b2314', '#1c1410', '#c98a3a'][Math.floor(q() * 3)]; c.beginPath(); c.arc(x, y - 1.5 * u, r, Math.PI, 0); c.fill(); } } };
  return { fondo(ctx, w, h, t, fiesta) { // la línea de gol está en h*.62
    const u = unidad(w, h), linea = h * .62, valla = h * .545;
    fondo(ctx, w, h, c => {
      c.fillStyle = vert(c, 0, valla, '#141b4d', '#2b3a8c'); c.fillRect(0, 0, w, valla); for (let k = 0; k < 7; k++) { c.fillStyle = k % 2 ? '#26347f' : '#1d2968'; c.fillRect(0, h * (.05 + k * .078), w, h * .08); }
      const g0 = valla + 12 * u; for (let i = 0; i < 9; i++) { const y0 = g0 + (h - g0) * Math.pow(i / 9, 1.5), y1 = g0 + (h - g0) * Math.pow((i + 1) / 9, 1.5); c.fillStyle = i % 2 ? '#4bb35a' : '#3fa24f'; c.fillRect(0, y0, w, y1 - y0 + 1); }
      const n = Math.max(4, Math.round(w / (150 * u))), a = w / n; for (let i = 0; i < n; i++) { c.fillStyle = ['#ff5d6c', '#ffd23f', '#3fa7ff', '#8f5bff'][i % 4]; c.fillRect(i * a, valla - 16 * u, a, 30 * u); c.fillStyle = i % 4 === 1 ? '#1d1440' : '#fff'; c.font = `${15 * u}px 'Lilita One',system-ui`; c.textAlign = 'center'; c.fillText(['¡VAMOS!', 'LEARN & PLAY', '¡GOL!', 'COPA ESTRELLA'][i % 4], (i + .5) * a, valla + 5 * u); } c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(0, valla + 14 * u, w, 5 * u);
      c.strokeStyle = 'rgba(255,255,255,.88)'; c.lineWidth = 4 * u; c.beginPath(); c.moveTo(0, linea); c.lineTo(w, linea); const caja = (m, y) => { c.moveTo(w * m, linea); c.lineTo(w * (m - .07), y); c.lineTo(w * (1.07 - m), y); c.lineTo(w * (1 - m), linea); }; caja(.24, h * .74); caja(.06, h * .955); c.stroke();
      oval(c, w / 2, h * .885, 9 * u, 4 * u, '#fff'); c.fillStyle = vert(c, linea, h, 'rgba(0,0,0,0)', 'rgba(0,40,20,.28)'); c.fillRect(0, linea, w, h - linea);
      luz(c, 0, h * .05, 210 * u, 'rgba(255,255,230,.5)', 'rgba(255,255,230,0)'); luz(c, w, h * .05, 210 * u, 'rgba(255,255,230,.5)', 'rgba(255,255,230,0)');
    });
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w, valla - 16 * u); ctx.clip();
    gradas.forEach((g, i) => { ctx.save(); ctx.translate(0, -Math.abs(Math.sin(t * (fiesta ? 9 : 2.2) + i * 1.6)) * (fiesta ? 11 : 2.5) * u); g(ctx, w, h, c => publico(c, w, h, i)); ctx.restore(); }); ctx.restore();
    if (Math.sin(t * 5.3) > .82) { const q = azar(Math.floor(t * 5.3 / 6.283) + 1), x = q() * w, y = h * (.08 + q() * .36); luz(ctx, x, y, 22 * u, 'rgba(255,255,255,.95)', 'rgba(255,255,255,0)'); } // flashes de fotos
  } };
}
// Portería con fondo: golpe={x,y,t} hunde la red donde entra el balón
export function porteria(ctx, gx, gy, gw, gh, u, golpe) {
  const m = gw * .055, by = gy + gh * .1, def = (x, y) => { if (!golpe) return [x, y]; const k = Math.exp(-golpe.t * 3) * Math.cos(golpe.t * 13), dx = x - golpe.x, dy = y - golpe.y, f = Math.exp(-(dx * dx + dy * dy) / (5200 * u * u)) * k; return [x + dx * f * .35, y + dy * f * .35 - 13 * u * f]; };
  ctx.fillStyle = 'rgba(10,20,50,.42)'; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + gw, gy); ctx.lineTo(gx + gw, gy + gh); ctx.lineTo(gx, gy + gh); ctx.fill();
  const x0 = gx + m, x1 = gx + gw - m, y1 = gy + gh - 9 * u, nx = Math.round(gw / (26 * u)), ny = Math.round(gh / (22 * u)); ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 1.3 * u; ctx.beginPath();
  for (let i = 0; i <= nx; i++) { const x = x0 + (x1 - x0) * i / nx; for (let k = 0; k <= 12; k++) { const p = def(x, by + (y1 - by) * k / 12); k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } const a = gx + gw * i / nx; ctx.moveTo(a, gy); ctx.lineTo(x, by); }
  for (let j = 0; j <= ny; j++) { const y = by + (y1 - by) * j / ny; for (let k = 0; k <= 24; k++) { const p = def(x0 + (x1 - x0) * k / 24, y); k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } const a = gy + gh * j / ny; ctx.moveTo(gx, a); ctx.lineTo(x0, y); ctx.moveTo(gx + gw, a); ctx.lineTo(x1, y); }
  ctx.stroke(); const palo = (l, col) => { ctx.strokeStyle = col; ctx.lineWidth = l; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(gx, gy + gh); ctx.lineTo(gx, gy); ctx.lineTo(gx + gw, gy); ctx.lineTo(gx + gw, gy + gh); ctx.stroke(); }; palo(11 * u, '#8fa0b8'); palo(8 * u, '#fff');
}

// Portero de los penaltis, dibujo propio: se estira hacia donde salta, provoca mientras espera, celebra las paradas y lamenta los goles.
// posePortero coloca el cuerpo detrás de las manos (hx, hy). H = altura de pie; e = 0 esperando, 1 estirado
export function posePortero(hx, hy, x0, suelo, H, e) {
  const dx = hx - x0, dy = suelo - hy, giro = Math.sign(dx) * Math.min(1.35, Math.atan2(Math.abs(dx), Math.max(H * .3, dy))) * e, ux = Math.sin(giro), uy = -Math.cos(giro);
  const largo = H * 1.12, py = Math.min(suelo, hy - uy * largo), px = e ? x0 + (hx - ux * largo - x0) * e : x0; // pies: nunca por debajo del césped
  return { hx, hy, px, py, ux, uy, giro, H, e, en_pie: 0, cx: px + ux * H * .4 };
}
// Del suelo a ponerse en pie y celebrarlo (v de 0 a 1), sin moverse de donde ha caído
export function levanta(p, suelo, v) {
  const m = (a, b) => a + (b - a) * v, giro = m(p.giro, 0), ux = Math.sin(giro), uy = -Math.cos(giro), px = p.px + p.ux * p.H * .3 * v;
  return { ...p, px, py: m(p.py, suelo), hx: m(p.hx, px), hy: m(p.hy, suelo - p.H * 1.2), giro, ux, uy, e: m(p.e, 0), en_pie: v, cx: px + ux * p.H * .4 };
}
export function tocaCuerpo(p, x, y, r) { // ¿da el balón en el cuerpo o la cabeza?
  const L = p.H * .82, t = Math.max(0, Math.min(1, ((x - p.px) * p.ux + (y - p.py) * p.uy) / L)), a = x - p.px - p.ux * L * t, b = y - p.py - p.uy * L * t;
  return Math.hypot(a, b) < p.H * .17 + r;
}
// Dónde va cada guante. Mientras espera va cambiando: en guardia, da palmas y pide el balón con la mano
export function guantesEn(p, t) {
  const H = p.H, s = H * (.44 - .31 * p.e), c = Math.cos(p.giro), q = Math.sin(p.giro), M = [-1, 1].map(k => [p.hx + k * s * c, p.hy + k * s * q]);
  if (p.en_pie) { const v = p.en_pie, sube = Math.abs(Math.sin(t * 9)) * H * .06 * v; return [[M[0][0] + (p.px - H * .3 - M[0][0]) * v, M[0][1] + (p.py - H * .3 - M[0][1]) * v], [M[1][0] + (p.px + H * .3 - M[1][0]) * v, M[1][1] + (p.py - H * 1.06 - M[1][1]) * v - sube]]; }
  if (p.e > 0) return M;
  const z = t % 7, dentro = (a, b) => Math.max(0, Math.min(1, (z - a) * 6, (b - z) * 6)), palmas = dentro(2.4, 3.9), ven = dentro(5, 6.5), pecho = p.py - H * .42;
  return M.map(([x, y], i) => { const k = i ? 1 : -1; let a = x, b = y; a += (p.px + k * H * (.09 + .1 * Math.abs(Math.sin(t * 11))) - a) * palmas; b += (pecho - b) * palmas; if (i) { a += (p.px + H * .4 - a) * ven; b += (p.py - H * (.62 + .07 * Math.sin(t * 13)) - b) * ven; } return [a, b]; });
}
const TINTA = '#1d1440';
function guanteDe(c, x, y, r, ang, color, izq) { // apunta hacia arriba con ang = 0
  c.save(); c.translate(x, y); c.rotate(ang); if (izq) c.scale(-1, 1); c.lineWidth = r * .2; c.strokeStyle = TINTA; c.lineJoin = 'round'; c.fillStyle = '#fff';
  c.beginPath(); c.ellipse(-r * .92, r * .05, r * .3, r * .55, -.55, 0, 7); c.fill(); c.stroke();
  [-.6, -.2, .2, .6].forEach((k, i) => { c.beginPath(); c.roundRect(k * r - r * .23, -r * (i % 3 ? 1.38 : 1.2), r * .46, r * 1.1, r * .22); c.fill(); c.stroke(); });
  c.beginPath(); c.roundRect(-r * .85, -r * .55, r * 1.7, r * 1.35, r * .42); c.fill(); c.stroke();
  c.fillStyle = color; c.beginPath(); c.roundRect(-r * .5, -r * .32, r, r * .66, r * .24); c.fill(); c.fillStyle = TINTA; c.beginPath(); c.roundRect(-r * .72, r * .55, r * 1.44, r * .42, r * .14); c.fill(); c.restore();
}
export function guantes(c, p, color, t) {
  const h = [p.px + p.ux * p.H * .47, p.py + p.uy * p.H * .47];
  guantesEn(p, t).forEach(([x, y], i) => { const a = Math.atan2(x - h[0], h[1] - y), arriba = p.e > .3 || p.en_pie > .5 && i; guanteDe(c, x, y, p.H * .092, arriba ? a : a * .35, color, !i); });
}
// animo: 'listo' | 'vuela' | 'para' | 'gol'
export function portero(c, p, color, t, animo = 'listo') {
  const H = p.H, quieto = 1 - Math.max(p.e, 0), bote = quieto * Math.abs(Math.sin(t * (p.en_pie ? 9 : 4.8))) * H * (p.en_pie ? .06 : .03), G = guantesEn(p, t), oscuro = 'rgba(20,10,60,.28)', linea = H * .024;
  const cuerpo = (x, y) => { const s = Math.sin(p.giro), k = Math.cos(p.giro); return [p.px + x * k - y * s, p.py - bote + x * s + y * k]; };
  c.save(); c.translate(p.px, p.py - bote); c.rotate(p.giro); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = TINTA;
  // Piernas: muslo, media de color con raya y bota. En guardia, abiertas; volando, una encogida
  [-1, 1].forEach(k => {
    const enc = k === Math.sign(p.giro) ? p.e : 0, x = k * H * .09, px = k * H * (.15 + .03 * p.e), py = -H * .045 - H * .09 * enc, rx = (x + px) / 2 + k * H * .015, ry = -H * .135 - H * .03 * enc;
    const tramo = (a, b, d, e, l, col) => { c.strokeStyle = TINTA; c.lineWidth = l + linea * 2; c.beginPath(); c.moveTo(a, b); c.lineTo(d, e); c.stroke(); c.strokeStyle = col; c.lineWidth = l; c.beginPath(); c.moveTo(a, b); c.lineTo(d, e); c.stroke(); };
    tramo(x, -H * .22, rx, ry, H * .085, '#e9a877'); tramo(rx, ry, px, py - H * .02, H * .085, color); c.strokeStyle = '#fff'; c.lineWidth = H * .022; c.beginPath(); c.moveTo(rx - H * .035, ry + H * .02); c.lineTo(rx + H * .035, ry + H * .02); c.stroke();
    c.strokeStyle = TINTA; c.lineWidth = linea; c.fillStyle = '#d7ff3e'; c.beginPath(); c.roundRect(px - H * .075 + k * H * .025, py - H * .035, H * .15, H * .08, H * .035); c.fill(); c.stroke();
  });
  // Pantalón
  c.strokeStyle = TINTA; c.lineWidth = linea; c.fillStyle = '#23264f'; c.beginPath(); c.moveTo(-H * .155, -H * .32); c.lineTo(H * .155, -H * .32); c.lineTo(H * .175, -H * .18); c.lineTo(H * .02, -H * .18); c.lineTo(0, -H * .22); c.lineTo(-H * .02, -H * .18); c.lineTo(-H * .175, -H * .18); c.closePath(); c.fill(); c.stroke();
  // Camiseta: hombros anchos, rayo cruzado, cuello y dorsal
  const camiseta = () => { c.beginPath(); c.moveTo(-H * .15, -H * .29); c.quadraticCurveTo(-H * .16, -H * .42, -H * .215, -H * .5); c.quadraticCurveTo(-H * .17, -H * .56, -H * .07, -H * .565); c.lineTo(H * .07, -H * .565); c.quadraticCurveTo(H * .17, -H * .56, H * .215, -H * .5); c.quadraticCurveTo(H * .16, -H * .42, H * .15, -H * .29); c.closePath(); };
  camiseta(); c.fillStyle = color; c.fill(); c.save(); c.clip(); c.fillStyle = oscuro; c.beginPath(); c.moveTo(-H * .25, -H * .6); c.lineTo(-H * .06, -H * .6); c.lineTo(-H * .1, -H * .46); c.lineTo(-H * .04, -H * .45); c.lineTo(-H * .2, -H * .25); c.lineTo(-H * .25, -H * .25); c.fill(); c.beginPath(); c.moveTo(H * .25, -H * .6); c.lineTo(H * .06, -H * .6); c.lineTo(H * .1, -H * .46); c.lineTo(H * .04, -H * .45); c.lineTo(H * .2, -H * .25); c.lineTo(H * .25, -H * .25); c.fill(); c.restore(); camiseta(); c.stroke();
  c.font = `${H * .16}px 'Lilita One',system-ui`; c.textAlign = 'center'; c.lineWidth = H * .03; c.strokeText('1', 0, -H * .33); c.fillStyle = '#fff'; c.fillText('1', 0, -H * .33);
  // Cabeza
  c.lineWidth = linea; c.fillStyle = '#d99563'; c.beginPath(); c.roundRect(-H * .05, -H * .6, H * .1, H * .07, H * .02); c.fill();
  c.fillStyle = '#e9a877'; [-1, 1].forEach(k => { c.beginPath(); c.arc(k * H * .185, -H * .73, H * .038, 0, 7); c.fill(); c.stroke(); });
  c.beginPath(); c.moveTo(-H * .18, -H * .82); c.quadraticCurveTo(-H * .19, -H * .64, -H * .1, -H * .59); c.quadraticCurveTo(0, -H * .555, H * .1, -H * .59); c.quadraticCurveTo(H * .19, -H * .64, H * .18, -H * .82); c.closePath(); c.fill(); c.stroke();
  // Pelo de punta y cinta
  const aire = Math.sin(t * 5) * .008 + p.e * -.02; c.fillStyle = '#3a2418'; c.beginPath(); c.moveTo(-H * .195, -H * .74); c.lineTo(-H * .215, -H * .9);
  [[-.15, -1.0], [-.1, -.93], [-.03, -1.07], [.03, -.95], [.12, -1.05], [.14, -.93], [.225, -.96]].forEach(([x, y]) => c.lineTo(H * (x + aire), H * y)); c.lineTo(H * .195, -H * .74); c.lineTo(H * .165, -H * .8); c.lineTo(-H * .165, -H * .8); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = color; c.beginPath(); c.roundRect(-H * .195, -H * .845, H * .39, H * .062, H * .02); c.fill(); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(0, -H * .814, H * .017, 0, 7); c.fill();
  // Cara: mira hacia donde va
  const mira = Math.sign(p.giro) * p.e * H * .012 || quieto * Math.sin(t * .9) * H * .012, parpadeo = animo === 'listo' && t % 3.1 < .12, triste = animo === 'gol', feliz = animo === 'para';
  [-1, 1].forEach(k => {
    const x = k * H * .08, y = -H * .715; c.lineWidth = H * .026; c.strokeStyle = TINTA;
    if (feliz || parpadeo) { c.beginPath(); if (feliz) c.arc(x, y + H * .02, H * .035, Math.PI * 1.1, Math.PI * 1.9); else { c.moveTo(x - H * .035, y); c.lineTo(x + H * .035, y); } c.stroke(); }
    else { c.fillStyle = '#fff'; c.beginPath(); c.ellipse(x, y, H * .043, H * .046, 0, 0, 7); c.fill(); c.fillStyle = TINTA; c.beginPath(); c.arc(x + mira, y + (triste ? H * .014 : 0), H * .025, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(x + mira - H * .008, y - H * .009, H * .008, 0, 7); c.fill(); }
    const dentro = triste ? -.79 : feliz ? -.78 : -.75, fuera = triste ? -.755 : feliz ? -.78 : -.785; c.strokeStyle = '#3a2418'; c.lineWidth = H * .032; c.beginPath(); c.moveTo(k * H * .038, H * dentro); c.lineTo(k * H * .13, H * fuera); c.stroke();
  });
  c.strokeStyle = TINTA; c.lineWidth = H * .02;
  if (animo === 'listo') { c.beginPath(); c.moveTo(-H * .045, -H * .635); c.quadraticCurveTo(H * .02, -H * .61, H * .065, -H * .65); c.stroke(); }
  else if (triste) { c.beginPath(); c.arc(0, -H * .605, H * .04, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); }
  else { c.fillStyle = '#7f1d3a'; c.beginPath(); if (feliz) { c.moveTo(-H * .07, -H * .662); c.lineTo(H * .07, -H * .662); c.quadraticCurveTo(H * .05, -H * .59, 0, -H * .588); c.quadraticCurveTo(-H * .05, -H * .59, -H * .07, -H * .662); } else c.ellipse(0, -H * .635, H * .032, H * .03, 0, 0, 7); c.fill(); c.stroke(); if (feliz) { c.fillStyle = '#fff'; c.fillRect(-H * .053, -H * .655, H * .106, H * .018); } }
  c.restore();
  // Brazos con codo: de los hombros a los guantes, por delante del cuerpo; brazalete de capitán en el izquierdo
  c.save(); c.lineCap = 'round'; [-1, 1].forEach((k, i) => {
    const [x, y] = cuerpo(k * H * .18, -H * .49), [mx, my] = G[i], [ox, oy] = cuerpo(k * H * (.36 - .12 * p.e), -H * .4), f = 1 - p.e * .8, ax = (x + mx) / 2 + (ox - (x + mx) / 2) * f * .6, ay = (y + my) / 2 + (oy - (y + my) / 2) * f * .6;
    const linea2 = (l, q) => { c.strokeStyle = q; c.lineWidth = l; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(ax, ay, mx, my); c.stroke(); }; linea2(H * .148, TINTA); linea2(H * .1, color);
    if (!i) { const u = .3, bx = (1 - u) * (1 - u) * x + 2 * u * (1 - u) * ax + u * u * mx, by = (1 - u) * (1 - u) * y + 2 * u * (1 - u) * ay + u * u * my, tx = ax - x, ty = ay - y, n = Math.hypot(tx, ty) || 1; c.lineCap = 'butt'; c.strokeStyle = '#ffd23f'; c.lineWidth = H * .1; c.beginPath(); c.moveTo(bx - tx / n * H * .025, by - ty / n * H * .025); c.lineTo(bx + tx / n * H * .025, by + ty / n * H * .025); c.stroke(); c.lineCap = 'round'; }
  }); c.restore(); guantes(c, p, color, t);
}

// ---------- Damas: mesa de parque a la sombra ----------
export function escenaParque() {
  const fondo = capa();
  return { fondo(ctx, w, h, t) {
    const u = unidad(w, h);
    fondo(ctx, w, h, c => {
      c.fillStyle = vert(c, 0, h, '#8fd8ff', '#d8f4ff', '#e9fbe4'); c.fillRect(0, 0, w, h);
      colina(c, w, h, h * .56, 16 * u, 3, .6, '#a9dfa0'); colina(c, w, h, h * .66, 12 * u, 4, 2, '#86cf86');
      const r = azar(21), arbol = (x, y, s) => { oval(c, x, y, s * .8, s * .16, 'rgba(20,70,40,.22)'); c.fillStyle = '#8a5a34'; c.beginPath(); c.roundRect(x - s * .13, y - s * 1.1, s * .26, s * 1.1, s * .08); c.fill(); [[0, -1.75, .78], [-.55, -1.3, .58], [.55, -1.32, .58]].forEach(([a, b, q]) => disco(c, x + a * s, y + b * s, q * s, '#3fa565')); disco(c, x - s * .2, y - s * 1.95, s * .42, '#62c07f'); };
      arbol(w * .06, h * .74, 62 * u); arbol(w * .95, h * .72, 68 * u); if (w > h) { arbol(w * .25, h * .66, 38 * u); arbol(w * .77, h * .65, 36 * u); }
      c.fillStyle = '#6cbf72'; c.fillRect(0, h * .76, w, h * .24); colina(c, w, h, h * .77, 5 * u, 7, 0, '#6cbf72');
      for (let i = 0; i < 46; i++) { const x = r() * w, y = h * (.8 + r() * .19), k = ['#fff', '#ffd23f', '#ff8fc7'][i % 3]; if (i % 2) { c.strokeStyle = 'rgba(30,110,60,.4)'; c.lineWidth = 2 * u; c.beginPath(); c.moveTo(x - 4 * u, y); c.lineTo(x - 5 * u, y - 7 * u); c.moveTo(x, y); c.lineTo(x, y - 9 * u); c.stroke(); } else { for (let p = 0; p < 5; p++) disco(c, x + Math.cos(p * 1.256) * 3 * u, y + Math.sin(p * 1.256) * 3 * u, 2 * u, k); disco(c, x, y, 1.8 * u, '#ff9f1c'); } }
    });
    [[.15, .14, 24, 4], [.7, .1, 28, 3]].forEach(([x, y, s, v]) => nube(ctx, (w * x + t * v * u) % (w + 120 * u), h * y, s * u, 'rgba(255,255,255,.85)'));
  } };
}

// ---------- Ajedrez: castillo al atardecer ----------
export function escenaCastillo() {
  const fondo = capa();
  return { fondo(ctx, w, h, t) {
    const u = unidad(w, h);
    fondo(ctx, w, h, c => {
      c.fillStyle = vert(c, 0, h, '#5a4fb0', '#c77fc4', '#ffc79a'); c.fillRect(0, 0, w, h);
      disco(c, w * .8, h * .42, 46 * u, 'rgba(255,240,200,.35)'); disco(c, w * .8, h * .42, 32 * u, '#fff0c8');
      colina(c, w, h, h * .62, 18 * u, 3, .4, '#8a6cc0'); colina(c, w, h, h * .72, 12 * u, 4, 2.2, '#6f57ab');
      const torre = (x, y, a, l, tejado) => {
        c.fillStyle = '#e9dcf5'; c.fillRect(x - a / 2, y - l, a, l); c.fillStyle = 'rgba(90,70,150,.22)'; c.fillRect(x + a * .12, y - l, a * .38, l);
        if (tejado) { c.fillStyle = tejado; c.beginPath(); c.moveTo(x - a * .68, y - l); c.lineTo(x, y - l - a * 1.25); c.lineTo(x + a * .68, y - l); c.closePath(); c.fill(); c.strokeStyle = '#5b4a8f'; c.lineWidth = 2.5 * u; c.beginPath(); c.moveTo(x, y - l - a * 1.25); c.lineTo(x, y - l - a * 1.75); c.stroke(); c.fillStyle = '#ffd23f'; c.beginPath(); c.moveTo(x, y - l - a * 1.75); c.lineTo(x + a * .5, y - l - a * 1.6); c.lineTo(x, y - l - a * 1.45); c.fill(); }
        else for (let i = 0; i < 3; i++) { c.fillStyle = '#e9dcf5'; c.fillRect(x - a / 2 + i * a * .38, y - l - a * .16, a * .24, a * .17); }
        c.fillStyle = '#5b4a8f'; c.beginPath(); c.roundRect(x - a * .13, y - l + a * .35, a * .26, a * .45, a * .13); c.fill();
      };
      const castillo = (x, y, k) => { torre(x - 62 * k, y, 34 * k, 104 * k, '#ef476f'); torre(x + 62 * k, y, 34 * k, 92 * k, '#ef476f'); torre(x - 24 * k, y, 46 * k, 66 * k); torre(x + 24 * k, y, 46 * k, 66 * k); torre(x, y, 40 * k, 128 * k, '#4361ee'); c.fillStyle = '#5b4a8f'; c.beginPath(); c.roundRect(x - 13 * k, y - 34 * k, 26 * k, 34 * k, [13 * k, 13 * k, 0, 0]); c.fill(); };
      castillo(w * (w > h ? .13 : .2), h * .8, (w > h ? 1 : .8) * u); if (w > h) castillo(w * .9, h * .78, .72 * u);
      c.fillStyle = '#5fae7a'; c.fillRect(0, h * .78, w, h * .22); colina(c, w, h, h * .79, 5 * u, 6, 0, '#5fae7a');
      const r = azar(9); for (let i = 0; i < 30; i++) disco(c, r() * w, h * (.83 + r() * .16), 2.4 * u, ['#fff', '#ffd23f', '#ff9ecb'][i % 3]);
    });
    [[.2, .12, 22, 3], [.65, .18, 26, 4]].forEach(([x, y, s, v]) => nube(ctx, (w * x + t * v * u) % (w + 120 * u), h * y, s * u, 'rgba(255,235,245,.6)'));
  } };
}
