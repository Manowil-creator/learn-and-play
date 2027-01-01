// Ordena las bolas (v4.78): dónde va cada tubo, los colores con su señal, el candado y los fondos de cada mundo del mapa
import { bola, capa, disco, nube, vert, unidad, escenaLaboratorio } from './escenarios.js';
import { reparte } from './bolas.js';

const TINTA = '#1d1440';
export const COLORES = ['#ff3f52', '#2f74ff', '#36cf62', '#ffd02e', '#a04bff', '#ff8a1f', '#37dcf0', '#ff8fd0'];
// Cada color lleva su dibujo: así se distinguen también sin ver bien los colores
const lados = (n, a = -Math.PI / 2, d = () => 1) => Array.from({ length: n }, (_, i) => [Math.cos(a + i * Math.PI * 2 / n) * d(i), Math.sin(a + i * Math.PI * 2 / n) * d(i)]);
const SENAL = [lados(24, 0, () => .8), lados(4, Math.PI / 4), lados(3), lados(10, -Math.PI / 2, i => i % 2 ? .48 : 1.1), lados(4, 0, i => i % 2 ? 1.15 : .8), lados(12, Math.PI / 12, i => i % 3 === 0 || i % 3 === 2 ? 1.05 : .4), lados(6, 0), null];
export function pintaBola(c, x, y, r, n) {
  bola(c, x, y, r, COLORES[n]); const z = r * .42, l = SENAL[n]; c.save(); c.translate(x, y + r * .04); c.beginPath();
  if (l) l.forEach(([a, b]) => c.lineTo(a * z, b * z)); else { c.moveTo(0, z); c.bezierCurveTo(-z * 1.7, -z * .2, -z * .7, -z * 1.5, 0, -z * .45); c.bezierCurveTo(z * .7, -z * 1.5, z * 1.7, -z * .2, 0, z); } // la última, un corazón
  c.closePath(); c.fillStyle = 'rgba(255,255,255,.88)'; c.fill(); c.strokeStyle = 'rgba(29,20,64,.35)'; c.lineWidth = Math.max(1, r * .05); c.stroke(); c.restore();
}
export function pintaTapada(c, x, y, r) { bola(c, x, y, r, '#8b87a6'); c.font = `${r * 1.25}px 'Lilita One',system-ui`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff'; c.fillText('?', x, y + r * .08); }
// Candado con los tubos que faltan por completar
export function pintaCandado(c, x, y, z, n) {
  c.lineCap = 'round'; for (const [col, g] of [[TINTA, .3], ['#dfe6f2', .17]]) { c.strokeStyle = col; c.lineWidth = z * g; c.beginPath(); c.arc(x, y - z * .38, z * .36, Math.PI, 0); c.lineTo(x + z * .36, y); c.moveTo(x - z * .36, y - z * .38); c.lineTo(x - z * .36, y); c.stroke(); }
  c.fillStyle = '#ffc928'; c.strokeStyle = TINTA; c.lineWidth = z * .08; c.beginPath(); c.roundRect(x - z * .62, y - z * .2, z * 1.24, z, z * .2); c.fill(); c.stroke();
  c.font = `${z * .74}px 'Lilita One',system-ui`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = TINTA; c.fillText(n, x, y + z * .33);
}
// Flecha que bota: la pista
export function pintaFlecha(c, x, y, z, now) { y += Math.sin(now / 130) * z * .18; c.beginPath(); [[-.24, -1], [.24, -1], [.24, -.45], [.6, -.45], [0, .2], [-.6, -.45], [-.24, -.45]].forEach(([a, b]) => c.lineTo(x + a * z, y + b * z)); c.closePath(); c.fillStyle = '#4ee06b'; c.fill(); c.strokeStyle = TINTA; c.lineWidth = z * .1; c.lineJoin = 'round'; c.stroke(); }

// Sitio de cada tubo. b: lo que mide una bola. En el mapa se deja hueco para los botones: a la izquierda tumbado, debajo de pie
export function sitios(w, h, d, cabe, mapa) {
  const u = unidad(w, h);
  if (!mapa) { const b = Math.min((h - 104 * u) / 5.9, w / 9.6, 70 * u), tw = b * 1.2, th = b * 4.72, gap = b * .4, y0 = Math.min(h - 36 * u - th, h * .5 - th * .35), an = tw * 6 + gap * 5, x0 = w > h ? Math.min(Math.max((w - an) / 2, 150 * d), w - an - 14 * d) : (w - an) / 2; return { b, tw, gap, u, paso: th * 2, filas: [{ x0, x1: x0 + an, y: y0 + th }], T: cabe.map((_, i) => ({ x: x0 + i * (tw + gap) + tw / 2, y0, th, base: y0 + th })) }; }
  const izq = w > h ? 132 * d : 0, arriba = 54 * d, H = h - arriba - (w > h ? 20 * d : 84 * d), W = w - izq - 14 * d, r = reparte(cabe.length, W, H, 66 * u), b = r.b, tw = b * 1.2, gap = b * .4, paso = Math.min(H / r.f, b * 6.5), y = arriba + (H - paso * r.f) / 2, T = [], filas = [];
  for (let f = 0; f < r.f; f++) { const n = Math.min(r.col, cabe.length - f * r.col), an = n * (tw + gap) - gap, x0 = Math.max(izq + (W - an) / 2 - (W - r.col * b * 1.6) / 2, (w - an) / 2), base = y + paso * (f + 1) - b * .22; filas.push({ x0, x1: x0 + an, y: base }); for (let i = 0; i < n; i++) { const th = b * (cabe[T.length] + .6); T.push({ x: x0 + i * (tw + gap) + tw / 2, y0: base - th, th, base }); } }
  return { b, tw, gap, u, paso, filas, T };
}

const azar = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
function mesaDe(c, w, h, y, u, a, b, luz) { c.fillStyle = vert(c, y, h, a, b); c.fillRect(0, y, w, h - y); c.fillStyle = luz; c.fillRect(0, y, w, 4 * u); c.fillStyle = 'rgba(20,10,50,.25)'; c.fillRect(0, y + 16 * u, w, 3 * u); }
function antorcha(c, x, y, u) { const g = c.createRadialGradient(x, y - 20 * u, 4 * u, x, y - 20 * u, 90 * u); g.addColorStop(0, 'rgba(255,200,90,.55)'); g.addColorStop(1, 'rgba(255,200,90,0)'); c.fillStyle = g; c.fillRect(x - 90 * u, y - 110 * u, 180 * u, 180 * u); c.fillStyle = '#6b4428'; c.beginPath(); c.roundRect(x - 5 * u, y - 4 * u, 10 * u, 40 * u, 4 * u); c.fill(); [['#ff7a2b', 1], ['#ffd23f', .6]].forEach(([k, z]) => { c.fillStyle = k; c.beginPath(); c.moveTo(x, y - 42 * u * z); c.quadraticCurveTo(x + 22 * u * z, y - 12 * u * z, x, y); c.quadraticCurveTo(x - 22 * u * z, y - 12 * u * z, x, y - 42 * u * z); c.fill(); }); }
const PINTA = [null,
  (c, w, h, u, mesa) => { // misterio: el laboratorio de noche, con luna y frascos que brillan
    const q = azar(7); c.fillStyle = vert(c, 0, h, '#2c2466', '#55409c', '#7d5cc0'); c.fillRect(0, 0, w, h); for (let i = 0; i < 46; i++) disco(c, w * q(), h * .7 * q(), (1 + q() * 2) * u, `rgba(255,255,255,${.3 + q() * .5})`); disco(c, w * .86, h * .2, 46 * u, 'rgba(255,244,190,.18)'); disco(c, w * .86, h * .2, 32 * u, '#fff1b8'); disco(c, w * .86 + 8 * u, h * .2 - 6 * u, 6 * u, '#eed98c');
    for (let i = 0; i < 9; i++) nube(c, w * q(), h * (.35 + q() * .4), (22 + q() * 22) * u, 'rgba(190,165,255,.16)'); mesaDe(c, w, h, mesa, u, '#5d3f94', '#33235f', 'rgba(215,190,255,.6)'); },
  (c, w, h, u, mesa) => { // castillo: muro de piedra, ventanas y antorchas
    const q = azar(5); c.fillStyle = vert(c, 0, h, '#8d93ab', '#6b7088'); c.fillRect(0, 0, w, h); const a = 62 * u, b = 30 * u; for (let y = 0, f = 0; y < h; y += b, f++) for (let x = f % 2 ? -a / 2 : 0; x < w; x += a) { c.fillStyle = `rgba(${q() < .5 ? '255,255,255' : '25,20,60'},${.03 + q() * .08})`; c.beginPath(); c.roundRect(x + 2 * u, y + 2 * u, a - 4 * u, b - 4 * u, 5 * u); c.fill(); }
    for (const k of w > h ? [.08, .92] : [.16, .84]) antorcha(c, w * k, h * .34, u); mesaDe(c, w, h, mesa, u, '#8a5a34', '#5b371d', 'rgba(255,215,150,.6)'); },
  (c, w, h, u, mesa) => { // arcoíris: entre las nubes
    c.fillStyle = vert(c, 0, h, '#3f7fd6', '#6fa8ea', '#a394e0'); c.fillRect(0, 0, w, h); const R = Math.max(w * .52, h * .5), g = 13 * u; ['#ff6b7d', '#ff9f45', '#ffdc4d', '#62d67c', '#4aa8ff', '#a77bff'].forEach((k, i) => { c.strokeStyle = k; c.globalAlpha = .6; c.lineWidth = g + 1; c.beginPath(); c.arc(w / 2, Math.max(mesa, h * .7), R - i * g, Math.PI, 0); c.stroke(); }); c.globalAlpha = 1;
    [[.1, .3, 30], [.9, .24, 26], [.5, .16, 20], [.04, .72, 40], [.97, .7, 38]].forEach(([x, y, r]) => nube(c, w * x, h * y, r * u, 'rgba(255,255,255,.45)')); mesaDe(c, w, h, mesa, u, '#ffc1e3', '#f08fc6', 'rgba(255,255,255,.9)'); }];
export function escenaBolas() {
  const lab = escenaLaboratorio(), fondo = capa();
  return (ctx, w, h, t, mesa, mundo = 0) => { if (!mundo) return lab.fondo(ctx, w, h, t, mesa); const u = unidad(w, h); fondo(ctx, w, h, c => PINTA[mundo](c, w, h, u, mesa), `|${mundo}|${Math.round(mesa)}`); if (mundo === 1) for (let i = 0; i < 9; i++) { const k = (t * .05 + i * .13) % 1; disco(ctx, w * ((i * .37 + .05) % 1) + Math.sin(t + i) * 9 * u, mesa - k * h * .7, (2 + i % 3) * u, `rgba(190,255,210,${.55 * Math.sin(k * Math.PI)})`); } };
}
