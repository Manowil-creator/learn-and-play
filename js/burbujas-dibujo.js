// Cómo se ve cada burbuja (v4.75). Qué hace cada una, en burbujas.js.
import { burbuja, brillo } from './escenarios.js';
import { esBomba, avisa } from './burbujas.js';

export const PECES = ['tropical-fish', 'fish', 'shark'];
export const pezDe = it => PECES[Math.floor(it.ph * 10) % PECES.length | 0];
// D: { img(ctx, slug, x, y, tam, giro), estrella(ctx, x, y, r, color), bomba(ctx, x, y, r, giro) }; x, y y r en píxeles
export function pintaBurbuja(c, it, x, y, r, t, D) {
  const giro = Math.sin(t * 2 + it.ph) * .18, oro = it.e === 'dorada', malo = esBomba(it);
  const estrella = (a, b, q, col) => { if (col || !D.img(c, 'star', a, b, q * 2.2, giro)) D.estrella(c, a, b, q, col || '#ffd23f'); };
  if (malo) { c.fillStyle = `rgba(255,60,60,${.16 + .1 * Math.sin(t * 9)})`; c.beginPath(); c.arc(x, y, r * 1.18, 0, 7); c.fill(); }
  burbuja(c, x, y, r, oro, t);
  if (it.e === 'hielo') { c.fillStyle = it.rota ? 'rgba(190,235,255,.35)' : 'rgba(215,244,255,.72)'; c.beginPath(); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, q = r * (i % 2 ? .9 : 1.04); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = r * .09; c.stroke(); }
  if (it.e === 'bomba') D.bomba(c, x, y, r * .5, giro);
  else if (it.e === 'grande') [[-.34, -.24, .3], [.34, -.2, .27], [-.16, .36, .27], [.36, .32, .24]].forEach(([a, b, q]) => estrella(x + a * r, y + b * r, q * r));
  else if (it.e === 'pez') D.img(c, pezDe(it), x + Math.sin(t * 3 + it.ph) * r * .1, y, r * 1.25, giro);
  else if (it.e === 'rayo') { c.fillStyle = `rgba(255,240,120,${.3 + .15 * Math.sin(t * 8)})`; c.beginPath(); c.arc(x, y, r * .8, 0, 7); c.fill(); D.img(c, 'high-voltage', x, y, r * 1.35, giro); }
  else if (it.e === 'reloj') D.img(c, 'stopwatch', x, y, r * 1.3, giro);
  else if (it.e === 'cambia') { // un aro morado que gira: se reconoce tanto de estrella como de bomba
    c.strokeStyle = '#d9a6ff'; c.lineWidth = r * .13; c.setLineDash([r * .5, r * .28]); c.lineDashOffset = -t * r; c.beginPath(); c.arc(x, y, r * .97, 0, 7); c.stroke(); c.setLineDash([]);
    if (malo) D.bomba(c, x, y, r * .5, giro); else { c.globalAlpha = avisa(it) ? .45 + .55 * Math.abs(Math.sin(it.t * 26)) : 1; estrella(x, y, r * .55); c.globalAlpha = 1; }
  } else if (!it.op) estrella(x, y, r * .55);
  if (it.rota) { c.strokeStyle = '#2f7fb8'; c.lineWidth = r * .07; c.lineJoin = 'round'; c.beginPath(); [[-.9, -.2], [-.4, -.05], [-.15, -.4], [.2, .1], [.55, -.1], [.9, .25]].forEach(([a, b]) => c.lineTo(x + a * r, y + b * r)); c.moveTo(x + .2 * r, y + .1 * r); c.lineTo(x, y + .5 * r); c.lineTo(x + .12 * r, y + .9 * r); c.stroke(); }
  brillo(c, x, y, r);
  if (oro) for (let i = 0; i < 4; i++) { const a = t * 2 + i * 1.57; D.estrella(c, x + Math.cos(a) * r * 1.12, y + Math.sin(a) * r * 1.12, r * .13, '#fff3b0'); }
}
