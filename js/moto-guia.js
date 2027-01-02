// Cómo se lleva la moto (v4.45), en dibujos: sale en Pausa y antes de la primera carrera de un campeonato.
import { drawBike, drawRiderOn, viste } from './moto-escena.js';

const C = '#4ee06b', A = '#90e0ef', M = '#ffd166', N = '#ff9f1c', R = '#ff8fc7';
// [botón, color, qué hace, giro de la moto, altura, extra]
const FICHAS = [
  ['GAS', C, 'Corre', -.06, 0, 'polvo'],
  ['ATRÁS', A, 'Levanta la rueda. Sin gas, frena', -.55, 0],
  ['ADELANTE', M, 'Baja la rueda', .32, 34],
  ['Flecha', '#ffffff', 'En lo verde caes bien', -.1, 30, 'arco'],
  ['TURBO', N, 'Salta más lejos', -.2, 22, 'fuego'],
  ['TRUCO', R, 'Suelta antes de caer. ¡Hay cinco!', -.1, 14, 'truco'],
];
export const guiaHtml = () => `<div class="moto-guia">${FICHAS.map(([b, col, q]) => `<div><canvas></canvas><b style="background:${col}">${b}</b><span>${q}</span></div>`).join('')}</div>`;
export function pintaGuia(caja, piel) {
  const d = Math.min(2, devicePixelRatio || 1); viste(piel);
  caja.querySelectorAll('.moto-guia canvas').forEach((cv, i) => {
    const [, , , giro, alto, extra] = FICHAS[i], w = cv.width = Math.round(cv.clientWidth * d), h = cv.height = Math.round(cv.clientHeight * d), c = cv.getContext('2d'), z = Math.min(w / 230, h / (extra === 'truco' ? 212 : 190)); if (!w || !h) return;
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#5bb8f7'); g.addColorStop(1, '#dff3fb'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.fillStyle = '#84d06d'; c.fillRect(0, h - 26 * z, w, 26 * z); c.fillStyle = '#c98a52'; c.fillRect(0, h - 17 * z, w, 17 * z);
    c.save(); c.translate(w * .5, h - (17 + alto) * z); c.scale(z, z);
    if (!alto && giro < -.2) c.translate(-40, 0); c.rotate(giro); if (!alto && giro < -.2) c.translate(40, 0); // el caballito gira sobre la rueda trasera
    if (extra === 'fuego') for (const [col, q] of [['#ff5964', 1], ['#ff9f1c', .7], ['#fff3b0', .4]]) { c.fillStyle = col; c.beginPath(); c.moveTo(-44, -62 + 8 * (1 - q)); c.quadraticCurveTo(-70, -60, -44 - 52 * q, -48); c.quadraticCurveTo(-70, -42, -44, -44 - 8 * (1 - q)); c.fill(); }
    if (extra === 'polvo') for (const [x, y, r] of [[-66, -8, 11], [-84, -14, 8], [-98, -7, 6]]) { c.fillStyle = 'rgba(236,199,151,.9)'; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
    drawBike(c, i, 0); drawRiderOn(c, { de: alto ? .8 : .15, atras: i === 1 ? .8 : i === 2 ? -.9 : 0, truco: extra === 'truco' ? { id: 'manos', p: 1 } : null }); c.restore();
    if (extra === 'arco') { c.save(); c.translate(w * .5, h - 78 * z); c.scale(z, z); for (const [a, b, col, lw] of [[-1, 1, '#2b1d3a', 17], [-.95, .95, '#ff4d5e', 11], [-.65, .65, '#ffc93c', 11], [-.32, .32, C, 11]]) { c.strokeStyle = col; c.lineWidth = lw; c.beginPath(); c.arc(0, 0, 84, a, b); c.stroke(); } c.beginPath(); c.moveTo(80, 0); c.lineTo(104, -11); c.lineTo(104, 11); c.closePath(); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = '#2b1d3a'; c.lineWidth = 3; c.stroke(); c.restore(); }
  });
}
