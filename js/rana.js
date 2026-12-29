// Alimenta a la rana (v4.50): física, piezas, mapa y medallas. Aquí no hay pantalla: el juego está en cutRope, en fun.js.
// Todo va en medidas de campo: 160 × 100 con el móvil tumbado y 100 × 160 de pie. Así cada pantalla se comporta igual en cualquier móvil.
// Las pantallas, con su solución comprobada, están en rana-niveles.js.
import { NIVELES } from './rana-niveles.js';

export const PASO = 1 / 240;
export const R = 17;        // a esta distancia de la boca, se lo come
export const COGE = 10;     // a esta distancia, coge la estrella
export const BURBUJA = 10, SETA = 11, ZARZA = 8, CARAMELO = 5;
export const ALCANCE = 62, ESPERA = .35; // hasta dónde sopla el ventilador y cuánto tarda en volver a soplar
export const tam = vertical => vertical ? { W: 100, H: 160 } : { W: 160, H: 100 };

// Sitio del campo dentro de la pantalla: arriba deja libre el marcador y abajo toca el borde, para que la rana esté en el agua
export function campo(w, h, arriba = 0) {
  const vertical = h > w, { W, H } = tam(vertical), k = Math.min(w / W, (h - arriba) / H);
  return { vertical, k, x: (w - W * k) / 2, y: h - H * k };
}
// n: { r: anclajes [x, y], c: caramelo, rana, b: burbujas, v: ventiladores [x, y, hacia dónde], s: setas, z: zarzas, e: estrellas, sol }
export function crea(n, vertical) {
  const { W, H } = tam(vertical), P = l => (l || []).map(([x, y]) => ({ x, y }));
  const c = { x: n.c[0], y: n.c[1], vx: 0, vy: 0 };
  return { W, H, g: H * 1.6, t: 0, resto: 0, c, rana: { x: n.rana[0], y: n.rana[1] }, burbuja: false,
    cuerdas: n.r.map(([ax, ay]) => ({ ax, ay, L: Math.hypot(ax - c.x, ay - c.y), cut: false })),
    burbujas: P(n.b).map(b => ({ ...b, usada: false })), ventiladores: (n.v || []).map(([x, y, d]) => ({ x, y, d, t: -9 })),
    setas: P(n.s).map(s => ({ ...s, t: -9 })), zarzas: P(n.z), estrellas: P(n.e).map(e => ({ ...e, got: false })) };
}
export const nivel = (pantalla, vertical) => NIVELES[Math.max(0, Math.min(NIVELES.length, pantalla) - 1)][vertical ? 'v' : 'h'];
export const boca = s => ({ x: s.rana.x, y: s.rana.y - R * .25 });

// Lo que puede hacer el niño: cortar una cuerda, explotar la burbuja que lleva el caramelo y soplar
export const cortar = (s, i) => { const r = s.cuerdas[i]; if (!r || r.cut) return false; return r.cut = true; };
export const explotar = s => { if (!s.burbuja) return false; s.burbuja = false; return true; };
export function soplar(s, i) {
  const v = s.ventiladores[i]; if (!v || s.t - v.t < ESPERA) return false;
  v.t = s.t; const dx = (s.c.x - v.x) * v.d, dy = Math.abs(s.c.y - v.y);
  if (dx > 0 && dx < ALCANCE && dy < 17) { s.c.vx += v.d * 78 * (1 - .55 * dx / ALCANCE) * (s.burbuja ? .8 : 1); v.dio = true; }
  return true;
}
// Un paso de física. Devuelve 'come', 'cae', 'pincha', 'sube' o null; lo que pasa por el camino queda en s.pasa
function avanza(s) {
  const c = s.c, dt = PASO; s.t += dt;
  if (s.burbuja) { const f = Math.exp(-2.2 * dt); c.vx *= f; c.vy = -s.H * .3 + (c.vy + s.H * .3) * Math.exp(-3.5 * dt); } else c.vy += s.g * dt;
  c.x += c.vx * dt; c.y += c.vy * dt;
  for (const r of s.cuerdas) { // las cuerdas no se estiran, pero sí se aflojan
    if (r.cut) continue;
    const dx = c.x - r.ax, dy = c.y - r.ay, l = Math.hypot(dx, dy); if (l <= r.L) continue;
    const nx = dx / l, ny = dy / l, v = c.vx * nx + c.vy * ny; c.x = r.ax + nx * r.L; c.y = r.ay + ny * r.L; if (v > 0) { c.vx -= v * nx; c.vy -= v * ny; }
  }
  if (!s.burbuja) for (const b of s.burbujas) if (!b.usada && Math.hypot(c.x - b.x, c.y - b.y) < BURBUJA) { b.usada = s.burbuja = true; (s.pasa ||= []).push('burbuja'); break; }
  for (const e of s.setas) {
    const dx = c.x - e.x, dy = c.y - e.y, l = Math.hypot(dx, dy) || 1; if (l >= SETA + CARAMELO) continue;
    const nx = dx / l, ny = dy / l, v = c.vx * nx + c.vy * ny; c.x = e.x + nx * (SETA + CARAMELO); c.y = e.y + ny * (SETA + CARAMELO);
    if (v < 0) { const sale = Math.max(-v * .92, s.H * .55); c.vx += (sale - v) * nx; c.vy += (sale - v) * ny; e.t = s.t; (s.pasa ||= []).push('seta'); }
  }
  for (const e of s.estrellas) if (!e.got && Math.hypot(e.x - c.x, e.y - c.y) < COGE) e.got = true;
  const b = boca(s); if (Math.hypot(c.x - b.x, c.y - b.y) < R) return 'come';
  for (const z of s.zarzas) if (Math.hypot(c.x - z.x, c.y - z.y) < ZARZA + CARAMELO * .7) return 'pincha';
  if (c.y > s.H + 6 || c.x < -30 || c.x > s.W + 30) return 'cae';
  return s.burbuja && c.y < -14 && !s.cuerdas.some(r => !r.cut) || c.y < -60 ? 'sube' : null;
}
export function mueve(s, dt) {
  s.resto += dt;
  while (s.resto >= PASO) { s.resto -= PASO; const f = avanza(s); if (f) return f; }
  return null;
}
// Repite una lista de acciones [segundo, qué, cuál] con qué = c (cortar), x (explotar) o v (soplar). La usan la ayuda del juego, las pruebas y el buscador de pantallas
export function repite(n, vertical, sol, max = 9, cada = null) {
  const s = crea(n, vertical), l = sol.slice().sort((a, b) => a[0] - b[0]); let i = 0, hechas = 0, f = null;
  while (!f && s.t < max) {
    while (i < l.length && l[i][0] <= s.t) { const [, q, k] = l[i++]; if (q === 'c' ? cortar(s, k) : q === 'v' ? soplar(s, k) : explotar(s)) hechas++; }
    f = avanza(s); if (cada) cada(s);
  }
  return { fin: f, s, hechas, estrellas: s.estrellas.filter(e => e.got).length };
}
export function camino(n, vertical) { const pts = []; let i = 0; repite(n, vertical, n.sol, 9, s => { if (i++ % 6 === 0) pts.push([s.c.x, s.c.y]); }); return pts; }

// ¿El trazo del dedo (a→b) cruza la cuerda? Con un margen pequeño para dedos de niño.
export function cruza(ax, ay, bx, by, cx, cy, dx, dy, margen) {
  const o = (px, py, qx, qy, rx, ry) => (qx - px) * (ry - py) - (qy - py) * (rx - px);
  if (o(ax, ay, bx, by, cx, cy) * o(ax, ay, bx, by, dx, dy) < 0 && o(cx, cy, dx, dy, ax, ay) * o(cx, cy, dx, dy, bx, by) < 0) return true;
  const l2 = (dx - cx) ** 2 + (dy - cy) ** 2 || 1, k = Math.max(0, Math.min(1, ((bx - cx) * (dx - cx) + (by - cy) * (dy - cy)) / l2));
  return Math.hypot(bx - cx - k * (dx - cx), by - cy - k * (dy - cy)) < margen;
}

// ---- El mapa: 20 pantallas en cuatro charcas. Cada una trae una pieza nueva ----
export const MUNDOS = [{ n: 'Charca' }, { n: 'Burbujas' }, { n: 'Viento' }, { n: 'Noche' }];
export const POR_MUNDO = 5, TOTAL = NIVELES.length;
export const mundoDe = n => Math.floor((n - 1) / POR_MUNDO);
// La ayuda de la primera vez que sale cada pieza
export const AYUDA = { 1: 'Desliza el dedo para cortar la cuerda', 2: 'Corta una, espera el balanceo y corta la otra', 6: 'La burbuja sube. Tócala para explotarla', 11: 'Toca el ventilador para soplar', 16: 'La seta hace rebotar el caramelo', 17: '¡Cuidado con las zarzas!' };
export const CON_AYUDA = 3; // intentos fallidos seguidos hasta que se dibuja el camino

// Medallas de cada niño, en p.rana.med: una por dar de comer a la rana, y hasta tres con las estrellas. Con una se abre la siguiente
const nat = x => Number.isFinite(x) && x > 0 ? Math.min(3, Math.floor(x)) : 0;
export const medallas = p => { const o = p.rana && typeof p.rana === 'object' && p.rana.med && typeof p.rana.med === 'object' ? p.rana.med : {}, r = {}; for (let i = 1; i <= TOTAL; i++) { const v = nat(o[i]); if (v) r[i] = v; } return r; };
export const abiertas = p => { const m = medallas(p); let n = 1; while (n < TOTAL && m[n]) n++; return n; };
export const premio = estrellas => Math.max(1, nat(estrellas));
// Cambia p; quien llama lo guarda
export function apuntaMedallas(p, pantalla, estrellas) { const m = medallas(p); m[pantalla] = Math.max(m[pantalla] || 0, premio(estrellas)); p.rana = { med: m }; }
