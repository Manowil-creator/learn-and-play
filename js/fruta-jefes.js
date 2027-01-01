// Los jefes de Corta la fruta (v4.74): uno al final de cada mercado. Las reglas van sin pantalla, en partes del campo (0 a 1); el dibujo, al final.
// Lanza fruta y bombas desde arriba. Cortando la fruta que pide se marea, y solo entonces se le puede cortar. Tres mareos y está vencido.
// Con un jefe, la fruta que se escapa no quita corazones: solo las bombas.
import { fruta } from './escenarios.js';
import { FRUTAS, PANTALLAS, JEFES, clave } from './frutas.js';
import { pintaGorro } from './rana-gorros.js';

export const RONDAS = 3, MAREO = 4.2, TOQUE = .16, LLEGA = 2.2, RADIO = 74; // RADIO en unidades de dibujo
// truco: duro = cocos de dos cortes; salta = mareado no para quieto; orbita = desde el segundo mareo, una bomba le da vueltas (si se falla mucho, no)
export const esJefe = n => !!PANTALLAS[n - 1] && clave(PANTALLAS[n - 1]) in JEFES;
export function creaJefe(pantalla, fallos = 0) {
  const J = JEFES[clave(PANTALLAS[pantalla - 1])], facil = Math.min(3, Math.floor(fallos / 2));
  return { J, facil, max: J.golpes * RONDAS, vida: J.golpes * RONDAS, pide: Math.max(3, J.pide - facil), fase: 'llega', t: 0, reloj: 0, ronda: 0, cortadas: 0, golpes: 0, toque: -1, tiro: .5, tiros: 0, x: .5, y: -.3, ang: 0, orbita: false };
}
const uno = (azar, l) => l[Math.floor(azar() * l.length)], pasa = (s, fase) => { s.fase = fase; s.t = 0; };
// Avanza dt segundos. Devuelve lo que lanza: { e, x, y, vx, vy } en partes del campo y por segundo
export function avanzaJefe(s, dt, azar = Math.random) {
  const { J } = s, l = []; s.t += dt; s.reloj += dt; s.ang += dt * 2.3;
  const va = (x, y, v) => { const k = 1 - Math.exp(-v * dt); s.x += (x - s.x) * k; s.y += (y - s.y) * k; };
  if (s.fase === 'llega') { va(.5, .36, 3); if (s.t >= LLEGA) { pasa(s, 'ataca'); s.tiro = .2; } }
  else if (s.fase === 'ataca') {
    va(.5 + .27 * Math.sin(s.reloj * J.vel * (1 + s.ronda * .2)), .36 + .03 * Math.sin(s.reloj * 2.6), 4);
    s.tiro -= dt; if (s.tiro <= 0) {
      const m = 2 + (azar() < .35 + s.ronda * .15 ? 1 : 0), bomba = s.tiros > 0 && azar() < J.bombas + s.ronda * .1 - s.facil * .15, n = m + bomba, sitio = bomba ? Math.floor(azar() * n) : -1, hacia = .5 + (azar() - .5) * .44;
      for (let i = 0; i < n; i++) { const destino = Math.max(.1, Math.min(.9, hacia + (i - (n - 1) / 2) * .17)), e = i === sitio ? 'bomba' : azar() < .4 ? J.e : uno(azar, FRUTAS); l.push({ e, x: s.x, y: s.y, vx: (destino - s.x) / 1.5, vy: -.3 - azar() * .07, duro: J.truco === 'duro' && e === 'coco' ? 1 : 0 }); }
      s.tiros++; s.tiro = Math.max(1.25, 1.75 - s.ronda * .15);
    }
  } else if (s.fase === 'mareado') {
    if (J.truco === 'salta') va(.5 + .3 * Math.sin(s.t * 2.2), .46 - .1 * Math.abs(Math.sin(s.t * 3.4)), 9); else va(.5, .46, 5);
    if (s.t >= MAREO) recupera(s, false);
  } else if (s.fase === 'fin') s.y += .05 * dt;
  return l;
}
function recupera(s, ronda) { pasa(s, 'ataca'); s.cortadas = 0; s.tiro = .9; s.orbita = false; if (ronda) s.ronda++; }
// El niño corta una fruta. Dice si con esa se ha mareado
export function cuentaFruta(s) { if (s.fase !== 'ataca' || ++s.cortadas < s.pide) return false; pasa(s, 'mareado'); s.golpes = 0; s.toque = -1; s.orbita = s.J.truco === 'orbita' && s.ronda > 0 && !s.facil; return true; }
// El dedo pasa por encima del jefe: null (no cuenta), 'escudo', 'golpe', 'ronda' (se recupera) o 'vence'
export function pega(s) {
  if (s.fase === 'llega' || s.fase === 'fin' || s.reloj - s.toque < (s.fase === 'mareado' ? TOQUE : 1)) return null;
  s.toque = s.reloj; if (s.fase === 'ataca') return 'escudo';
  s.vida--; if (!s.vida) { pasa(s, 'fin'); s.orbita = false; return 'vence'; }
  if (s.J.golpes * RONDAS - s.vida >= s.J.golpes * (s.ronda + 1)) { recupera(s, true); return 'ronda'; }
  return 'golpe';
}
// Dónde va la bomba que le da vueltas, en unidades de dibujo desde su centro
export const bombaDe = s => s.orbita ? [Math.cos(s.ang) * RADIO * 1.75, Math.sin(s.ang) * RADIO * 1.2] : null;

// ---- Dibujo ----
const K = '#1d1440';
export function pintaJefe(c, s, x, y, u, t) {
  const { J } = s, mareado = s.fase === 'mareado', dolor = mareado && s.toque >= 0 ? Math.max(0, 1 - (s.reloj - s.toque) / .15) : 0, escudo = s.fase === 'ataca' && s.toque >= 0 ? Math.max(0, 1 - (s.reloj - s.toque) / .35) : 0, r = RADIO * u;
  const disco = (a, b, q, col, g = 0) => { c.fillStyle = col; c.beginPath(); c.arc(a, b, q, 0, 7); c.fill(); if (g) { c.strokeStyle = K; c.lineWidth = g; c.stroke(); } }, raya = (col, g, f) => { c.strokeStyle = col; c.lineWidth = g; c.lineCap = c.lineJoin = 'round'; c.beginPath(); f(); c.stroke(); };
  c.save(); c.translate(x + dolor * Math.sin(t * 90) * 7 * u, y); c.rotate(mareado ? Math.sin(t * 5) * .14 : Math.sin(t * 2.4) * .05); const k = 1 + dolor * .08 + (s.fase === 'ataca' && s.tiro < .25 ? .07 : 0); c.scale(k, k);
  if (J.e === 'arandano') for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8 + .2; disco(Math.cos(a) * r * .93, Math.sin(a) * r * .9, r * .27, '#fff', 3 * u); } // pelo de yeti
  // manos con guantes
  [-1, 1].forEach(q => { const a = mareado ? .5 : Math.sin(t * 3 + q) * .25 - .2; disco(q * r * 1.22, r * (.25 + a), r * .22, '#fff', 4 * u); });
  fruta(c, J.e, 0, 0, r, 0);
  c.scale(r / 74, r / 74); const ojo = J.e === 'coco' ? -2 : -12;
  if (J.e === 'coco' || J.e === 'pitaya') { c.fillStyle = J.e === 'coco' ? 'rgba(255,240,215,.95)' : 'rgba(255,235,245,.92)'; c.beginPath(); c.ellipse(0, 8, 50, 38, 0, 0, 7); c.fill(); }
  [-1, 1].forEach(q => {
    if (q < 0 && J.parche) { c.fillStyle = K; c.beginPath(); c.ellipse(-20, ojo, 15, 16, 0, 0, 7); c.fill(); raya(K, 4, () => { c.moveTo(-58, ojo - 20); c.lineTo(-20, ojo); c.lineTo(30, ojo - 34); }); return; }
    disco(q * 20, ojo, 15, '#fff', 3.5);
    if (mareado) raya(K, 3, () => { for (let i = 0; i <= 22; i++) { const a = i * .5 + t * 6, d = i * .52; c.lineTo(q * 20 + Math.cos(a) * d, ojo + Math.sin(a) * d); } });
    else { disco(q * 20 + Math.sin(t * 1.7) * 4, ojo + 3, 6.5, K); disco(q * 20 + Math.sin(t * 1.7) * 4 - 2, ojo, 2, '#fff'); raya(K, 7, () => { c.moveTo(q * 36, ojo - 23); c.lineTo(q * 8, ojo - 13); }); }
    if (J.pestanas) raya(K, 3.5, () => { [0, 1, 2].forEach(i => { const a = -.9 + i * .45; c.moveTo(q * (20 + Math.cos(a) * 15), ojo + Math.sin(a) * 15); c.lineTo(q * (20 + Math.cos(a) * 23), ojo + Math.sin(a) * 23); }); });
  });
  const by = ojo + 34;
  if (mareado) { c.fillStyle = '#7f1d3a'; c.beginPath(); c.ellipse(0, by, 11, 9 + Math.sin(t * 8) * 2, 0, 0, 7); c.fill(); c.strokeStyle = K; c.lineWidth = 3.5; c.stroke(); }
  else { c.fillStyle = '#7f1d3a'; c.beginPath(); c.moveTo(-20, by - 5); c.quadraticCurveTo(0, by + 1, 20, by - 5); c.quadraticCurveTo(14, by + 16, 0, by + 16); c.quadraticCurveTo(-14, by + 16, -20, by - 5); c.fill(); c.strokeStyle = K; c.lineWidth = 3.5; c.stroke(); c.fillStyle = '#fff'; [-1, 1].forEach(q => { c.beginPath(); c.moveTo(q * 14, by - 3); c.lineTo(q * 5, by - 1); c.lineTo(q * 9, by + 7); c.fill(); }); }
  if (J.bigote) { c.fillStyle = K; [-1, 1].forEach(q => { c.beginPath(); c.moveTo(0, by - 15); c.bezierCurveTo(q * 16, by - 25, q * 30, by - 2, q * 46, by - 22); c.bezierCurveTo(q * 40, by + 8, q * 12, by + 4, 0, by - 8); c.fill(); }); }
  if (J.e === 'arandano') [-1, 1].forEach(q => { c.fillStyle = '#ffe3a3'; c.beginPath(); c.moveTo(q * 24, -62); c.quadraticCurveTo(q * 62, -66, q * 56, -104); c.quadraticCurveTo(q * 78, -60, q * 46, -48); c.closePath(); c.fill(); c.strokeStyle = K; c.lineWidth = 4; c.stroke(); });
  if (J.gorro) { c.save(); c.translate(0, J.gorro === 'corona' ? 18 : 24); pintaGorro(c, J.gorro, t); c.restore(); }
  if (mareado) for (let i = 0; i < 4; i++) { const a = t * 4 + i * Math.PI / 2, q = 1 + Math.sin(a) * .25; c.fillStyle = '#ffd23f'; c.beginPath(); for (let j = 0; j < 10; j++) { const d = (j % 2 ? 5 : 11) * q, b = j * Math.PI / 5; c.lineTo(Math.cos(a) * 62 + Math.cos(b) * d, -78 + Math.sin(a) * 13 + Math.sin(b) * d); } c.closePath(); c.fill(); c.strokeStyle = K; c.lineWidth = 2; c.stroke(); }
  if (escudo) { c.globalAlpha = escudo; raya('#bfeaff', 8, () => c.arc(0, 0, 96, 0, 7)); raya('#fff', 3, () => c.arc(0, 0, 96, 0, 7)); }
  c.restore();
}
// La vida, debajo de él: tres tramos, uno por mareo. Y los puntos de la fruta que falta para marearlo
export function pintaVida(c, s, x, y, u) {
  const w = 150 * u, h = 13 * u, a = x - w / 2; c.fillStyle = K; c.beginPath(); c.roundRect(a - 4 * u, y - 4 * u, w + 8 * u, h + 8 * u, 10 * u); c.fill(); c.fillStyle = '#6b5a7a'; c.fillRect(a, y, w, h); c.fillStyle = s.fase === 'mareado' ? '#4ee06b' : '#ff4d6d'; c.fillRect(a, y, w * s.vida / s.max, h); c.fillStyle = K; for (let i = 1; i < RONDAS; i++) c.fillRect(a + w * i / RONDAS - 1.5 * u, y, 3 * u, h);
  if (s.fase === 'ataca') for (let i = 0; i < s.pide; i++) { c.fillStyle = i < s.cortadas ? '#ffd23f' : 'rgba(255,255,255,.75)'; c.strokeStyle = K; c.lineWidth = 2.5 * u; c.beginPath(); c.arc(x + (i - (s.pide - 1) / 2) * 17 * u, y + h + 15 * u, 6 * u, 0, 7); c.fill(); c.stroke(); }
}
