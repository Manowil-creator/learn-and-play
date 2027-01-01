// Los filos de Corta la fruta (v4.74): cómo se ve cada uno. Cuáles hay y cómo se ganan, en frutas.js. Solo cambian el aspecto: todos cortan igual.
export const DURA = 170, LARGO = 260; // milisegundos que se ve el rastro: el clásico y los demás
const C = { '': ['rgba(255,220,120,.55)', '#fff'], fuego: ['#ff5a1f', '#ffe066'], agua: ['#1c8fe0', '#c9f4ff'], flores: ['#ff8cc6', '#fff0f8'], rayo: ['#8f5cff', '#fdff8a'], arcoiris: ['#fff', '#fff'], galaxia: ['#3b1f8f', '#e5b8ff'], oro: ['#e69a00', '#fff3b0'],
  sandia: ['#2b8a3e', '#ff4d6d'], pirata: ['#3a3358', '#e9edf5'], nieve: ['#8fd3ff', '#fff'], reina: ['#e0338a', '#ffe3f2'] };
// Una cinta que se ensancha hacia el dedo; de y a: de qué lado a qué lado de la línea (de -1 a 1)
function cinta(c, l, col, g, de = -1, a = 1) {
  const A = [], B = []; l.forEach((p, i) => { const o = l[Math.max(0, i - 1)], n = l[Math.min(l.length - 1, i + 1)], d = Math.hypot(n.x - o.x, n.y - o.y) || 1, k = g * i / l.length, nx = -(n.y - o.y) / d * k, ny = (n.x - o.x) / d * k; A.push([p.x + nx * a, p.y + ny * a]); B.unshift([p.x + nx * de, p.y + ny * de]); });
  c.fillStyle = col; c.beginPath(); A.concat(B).forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.fill();
}
const poli = (c, x, y, r, n, den, gira, col) => { c.fillStyle = col; c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = gira + i * Math.PI / n, d = i % 2 ? r * den : r; c.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d); } c.fill(); };
const disco = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, 7); c.fill(); };
// Lo que va soltando: q va de 0 (junto al dedo) a 1 (se borra); i es el número del adorno, para que no tiemble
const SUELTA = {
  fuego: (c, x, y, u, q, i) => { disco(c, x, y - q * 26 * u, (1 - q) * 10 * u, ['#ff5a1f', '#ffb020', '#ffe066'][i % 3]); },
  agua: (c, x, y, u, q, i) => { disco(c, x, y + q * q * 30 * u, (1 - q * .6) * 6 * u, i % 2 ? '#7fd6ff' : '#fff'); },
  flores: (c, x, y, u, q, i) => { const r = (1 - q * .5) * 8 * u; for (let k = 0; k < 5; k++) { const a = k * 1.257 + i + q * 2; disco(c, x + Math.cos(a) * r * .8, y + q * 14 * u + Math.sin(a) * r * .8, r * .6, ['#ff6fae', '#fff', '#ffb3d9'][i % 3]); } disco(c, x, y + q * 14 * u, r * .5, '#ffd23f'); },
  galaxia: (c, x, y, u, q, i) => poli(c, x, y, (1 - q) * (7 + i % 3 * 3) * u, 4, .3, i, ['#fff', '#ffd23f', '#8fe3ff'][i % 3]),
  oro: (c, x, y, u, q, i) => poli(c, x, y + q * 12 * u, (1 - q) * 11 * u, 5, .45, i + q * 3, i % 2 ? '#ffd23f' : '#fff3b0'),
  sandia: (c, x, y, u, q, i) => { c.fillStyle = '#241015'; c.beginPath(); c.ellipse(x, y + q * 18 * u, 3.4 * u, 6 * u * (1 - q * .5), i, 0, 7); c.fill(); },
  pirata: (c, x, y, u, q, i) => { const g = Math.abs(Math.cos(i + q * 7)); c.fillStyle = '#ffc21a'; c.strokeStyle = '#8a5a00'; c.lineWidth = 2 * u; c.beginPath(); c.ellipse(x, y + q * q * 34 * u, (1.5 + 6.5 * g) * u, 8 * u, 0, 0, 7); c.fill(); c.stroke(); },
  nieve: (c, x, y, u, q, i) => { const r = (1 - q * .5) * 9 * u; c.strokeStyle = '#fff'; c.lineWidth = 2.2 * u; c.lineCap = 'round'; c.beginPath(); for (let k = 0; k < 3; k++) { const a = k * Math.PI / 3 + i + q; c.moveTo(x - Math.cos(a) * r, y + q * 16 * u - Math.sin(a) * r); c.lineTo(x + Math.cos(a) * r, y + q * 16 * u + Math.sin(a) * r); } c.stroke(); },
  reina: (c, x, y, u, q, i) => { const r = (1 - q * .4) * 8 * u; y -= q * 16 * u; c.fillStyle = ['#ff4d8d', '#ff9ecb', '#fff'][i % 3]; c.beginPath(); c.moveTo(x, y + r); c.bezierCurveTo(x - r * 1.7, y - r * .2, x - r * .7, y - r * 1.3, x, y - r * .4); c.bezierCurveTo(x + r * .7, y - r * 1.3, x + r * 1.7, y - r * .2, x, y + r); c.fill(); },
};
export function pintaFilo(c, l, u, now, id = '') {
  const vive = id && C[id] ? LARGO : DURA, [fuera, dentro] = C[id] || C['']; while (l.length && now - l[0].t >= vive) l.shift(); if (l.length < 2) return;
  if (id === 'arcoiris') ['#ff4d5e', '#ff9f1c', '#ffd23f', '#4ee06b', '#4aa8ff', '#a66bff'].forEach((col, i) => cinta(c, l, col, 15 * u, -1 + i / 3, -1 + (i + 1) / 3));
  else { cinta(c, l, fuera, (id ? 12 : 13) * u); cinta(c, l, dentro, (id ? 5 : 6) * u); }
  if (id === 'rayo') for (let k = 0; k < 2; k++) { c.strokeStyle = k ? '#fdff8a' : '#fff'; c.lineWidth = (k ? 3.5 : 2) * u; c.lineJoin = 'round'; c.beginPath(); l.forEach((p, i) => c.lineTo(p.x + (i ? Math.sin(p.t * 7.3 + k * 2 + now * .05) * 15 * u : 0), p.y + (i ? Math.cos(p.t * 5.1 + k * 3 + now * .05) * 15 * u : 0))); c.stroke(); }
  // Un adorno cada tanto trecho de dedo; p.d: lo recorrido hasta ese punto
  const f = SUELTA[id]; if (!f) return; const cada = 24 * u; for (let i = 1; i < l.length; i++) { const a = l[i - 1], b = l[i]; a.d ??= 0; b.d ??= a.d + Math.hypot(b.x - a.x, b.y - a.y); for (let n = Math.ceil(a.d / cada); n * cada < b.d; n++) { const k = (n * cada - a.d) / (b.d - a.d), q = Math.max(0, Math.min(1, (now - a.t - (b.t - a.t) * k) / vive)), z = ((n * 7) % 5 - 2) * 4 * u; f(c, a.x + (b.x - a.x) * k + z, a.y + (b.y - a.y) * k - z, u, q, n); } }
}
// Un tajo de muestra, para el armario
export function muestra(c, id, w, h, t, u) {
  const now = 1e5 + t * 1000, l = []; for (let i = 0; i <= 26; i++) { const k = i / 26; l.push({ x: w * (.1 + .8 * k), y: h * (.58 - Math.sin(k * Math.PI * 1.5 - .5 + Math.sin(t * 1.6) * .35) * .24), t: now - (1 - k) * 165 }); }
  pintaFilo(c, l, u, now, id);
}
