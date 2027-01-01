// Alimenta a la rana (v4.50): física, piezas, mapa y medallas. Aquí no hay pantalla: el juego está en cutRope, en fun.js.
// Todo va en medidas de campo: 160 × 100 con el móvil tumbado y 100 × 160 de pie. Así cada pantalla se comporta igual en cualquier móvil.
// Las pantallas, con su solución comprobada, están en rana-niveles.js.
import { NIVELES } from './rana-niveles.js';

export const PASO = 1 / 240;
export const R = 17;        // a esta distancia de la boca, se lo come
export const COGE = 10;     // a esta distancia, coge la estrella
export const BURBUJA = 10, SETA = 11, ZARZA = 8, CARAMELO = 5;
export const IMAN = 20, CUELGA = 12;                  // desde dónde atrapa el imán y cuánto cuelga el caramelo por debajo
export const PORTAL = 9, VIAJES = 8;                // a esta distancia se entra en el portal; tras tantos viajes seguidos se apaga, para no caer sin fin
export const ALCANCE = 62, ESPERA = .35; // hasta dónde sopla el ventilador y cuánto tarda en volver a soplar
export const tam = vertical => vertical ? { W: 100, H: 160 } : { W: 160, H: 100 };

// Sitio del campo dentro de la pantalla: arriba deja libre el marcador y abajo toca el borde, para que la rana esté en el agua
export function campo(w, h, arriba = 0) {
  const vertical = h > w, { W, H } = tam(vertical), k = Math.min(w / W, (h - arriba) / H);
  return { vertical, k, x: (w - W * k) / 2, y: h - H * k };
}
// n: { r: anclajes [x, y], c: caramelo, rana, b: burbujas, v: ventiladores [x, y, hacia dónde], s: setas, z: zarzas, i: imanes, o: portales [x, y, x, y], e: estrellas, sol }
export function crea(n, vertical) {
  const { W, H } = tam(vertical), P = l => (l || []).map(([x, y]) => ({ x, y }));
  const c = { x: n.c[0], y: n.c[1], vx: 0, vy: 0 };
  return { W, H, g: H * 1.6, t: 0, resto: 0, c, rana: { x: n.rana[0], y: n.rana[1] }, burbuja: false,
    cuerdas: n.r.map(([ax, ay]) => ({ ax, ay, L: Math.hypot(ax - c.x, ay - c.y), cut: false })),
    burbujas: P(n.b).map(b => ({ ...b, usada: false })), ventiladores: (n.v || []).map(([x, y, d]) => ({ x, y, d, t: -9 })),
    setas: P(n.s).map(s => ({ ...s, t: -9 })), zarzas: P(n.z),
    imanes: P(n.i).map(m => ({ ...m, cansado: false, veces: 0 })), sujeto: null, portales: (n.o || []).map(([x, y, x2, y2]) => ({ bocas: [{ x, y }, { x: x2, y: y2 }], t: -9 })), dentro: null, viajes: 0, estrellas: P(n.e).map(e => ({ ...e, got: false })) };
}
export const nivel = (pantalla, vertical) => NIVELES[Math.max(0, Math.min(NIVELES.length, pantalla) - 1)][vertical ? 'v' : 'h'];
export const boca = s => ({ x: s.rana.x, y: s.rana.y - R * .25 });

// Lo que puede hacer el niño: cortar una cuerda, explotar la burbuja que lleva el caramelo, soltarlo del imán y soplar
export const cortar = (s, i) => { const r = s.cuerdas[i]; if (!r || r.cut) return false; return r.cut = true; };
export const explotar = s => { if (!s.burbuja) return false; s.burbuja = false; return true; };
export const soltar = s => { if (!s.sujeto) return false; s.sujeto.cansado = true; s.sujeto = null; return true; };
export function soplar(s, i) {
  const v = s.ventiladores[i]; if (!v || s.t - v.t < ESPERA) return false;
  v.t = s.t; if (s.sujeto) return true; // el imán no lo deja moverse
  const dx = (s.c.x - v.x) * v.d, dy = Math.abs(s.c.y - v.y);
  if (dx > 0 && dx < ALCANCE && dy < 17) { s.c.vx += v.d * 78 * (1 - .55 * dx / ALCANCE) * (s.burbuja ? .8 : 1); v.dio = true; }
  return true;
}
// Un paso de física. Devuelve 'come', 'cae', 'pincha', 'sube' o null; lo que pasa por el camino queda en s.pasa
function avanza(s) {
  const c = s.c, dt = PASO; s.t += dt;
  if (s.sujeto) { const k = 1 - Math.exp(-14 * dt); c.x += (s.sujeto.x - c.x) * k; c.y += (s.sujeto.y + CUELGA - c.y) * k; c.vx = c.vy = 0; }
  else if (s.burbuja) { const f = Math.exp(-2.2 * dt); c.vx *= f; c.vy = -s.H * .3 + (c.vy + s.H * .3) * Math.exp(-3.5 * dt); } else c.vy += s.g * dt;
  c.x += c.vx * dt; c.y += c.vy * dt;
  for (const m of s.imanes) { // atrapa el caramelo hasta que se toca; al soltarlo no vuelve a tirar hasta que se aleja
    const l = Math.hypot(c.x - m.x, c.y - m.y); if (m.cansado) { if (l > IMAN + 6) m.cansado = false; } else if (!s.sujeto && l < IMAN) { s.sujeto = m; m.veces++; c.vx = c.vy = 0; (s.pasa ||= []).push('iman'); }
  }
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
  // El portal: entra por una boca y sale por la otra con la misma velocidad. Las cuerdas que queden se sueltan
  if (s.dentro && s.dentro.bocas.every(b => Math.hypot(c.x - b.x, c.y - b.y) > PORTAL + CARAMELO)) s.dentro = null;
  if (!s.dentro && !s.sujeto && s.viajes < VIAJES) for (const o of s.portales) {
    const k = o.bocas.findIndex(b => Math.hypot(c.x - b.x, c.y - b.y) < PORTAL); if (k < 0) continue;
    const a = o.bocas[1 - k], v = Math.hypot(c.vx, c.vy), m = Math.min(1, s.H * 1.2 / (v || 1)); c.x = a.x; c.y = a.y; c.vx *= m; c.vy *= m; s.dentro = o; o.t = s.t; s.viajes++; for (const r of s.cuerdas) r.cut = true; (s.pasa ||= []).push('portal'); break;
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
// Repite una lista de acciones [segundo, qué, cuál] con qué = c (cortar), x (explotar), i (soltar del imán) o v (soplar). La usan la ayuda del juego, las pruebas y el buscador de pantallas
export function repite(n, vertical, sol, max = 9, cada = null) {
  const s = crea(n, vertical), l = sol.slice().sort((a, b) => a[0] - b[0]); let i = 0, hechas = 0, f = null;
  while (!f && s.t < max) {
    while (i < l.length && l[i][0] <= s.t) { const [, q, k] = l[i++]; if (q === 'c' ? cortar(s, k) : q === 'v' ? soplar(s, k) : q === 'i' ? soltar(s) : explotar(s)) hechas++; }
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

// ---- El mapa: 30 pantallas en seis charcas. Cada una trae una pieza nueva ----
export const MUNDOS = [{ n: 'Charca' }, { n: 'Burbujas' }, { n: 'Viento' }, { n: 'Noche' }, { n: 'Imanes' }, { n: 'Portales' }];
export const POR_MUNDO = 5, TOTAL = NIVELES.length;
export const mundoDe = n => Math.floor((n - 1) / POR_MUNDO);
// La ayuda de la primera vez que sale cada pieza
export const AYUDA = { 1: 'Desliza el dedo para cortar la cuerda', 2: 'Corta una, espera el balanceo y corta la otra', 6: 'La burbuja sube. Tócala para explotarla', 11: 'Toca el ventilador para soplar', 16: 'La seta hace rebotar el caramelo', 17: '¡Cuidado con las zarzas!', 21: 'El imán atrapa el caramelo. Tócalo para soltarlo', 26: 'Entra por un portal y sale por el otro' };
export const CON_AYUDA = 3; // intentos fallidos seguidos hasta que se dibuja el camino

// Medallas de cada niño, en p.rana.med: una por dar de comer a la rana, y hasta tres con las estrellas. Con una se abre la siguiente
const nat = x => Number.isFinite(x) && x > 0 ? Math.min(3, Math.floor(x)) : 0;
export const medallas = p => { const o = p.rana && typeof p.rana === 'object' && p.rana.med && typeof p.rana.med === 'object' ? p.rana.med : {}, r = {}; for (let i = 1; i <= TOTAL; i++) { const v = nat(o[i]); if (v) r[i] = v; } return r; };
export const abiertas = p => { const m = medallas(p); let n = 1; while (n < TOTAL && m[n]) n++; return n; };
export const premio = estrellas => Math.max(1, nat(estrellas));
// Cambia p; quien llama lo guarda
// Devuelve el gorro que se acaba de ganar, ya puesto, o null
export function apuntaMedallas(p, pantalla, estrellas) {
  const antes = ganados(p).length, m = medallas(p); m[pantalla] = Math.max(m[pantalla] || 0, premio(estrellas)); p.rana = { ...(p.rana && typeof p.rana === 'object' ? p.rana : {}), med: m };
  const l = ganados(p); if (l.length === antes) return null; const nuevo = l.at(-1); p.rana.g = nuevo.id; return nuevo;
}

// ---- Los gorros: se ganan al juntar medallas (m) y no cuestan nada. El elegido va en p.rana.g; '' es sin gorro. Se dibujan en rana-gorros.js ----
export const GORROS = [['flor', 'Flor', 3], ['gorra', 'Gorra', 7], ['lana', 'Lana', 13], ['fiesta', 'Fiesta', 20], ['chef', 'Chef', 27], ['vaquero', 'Vaquero', 35], ['pirata', 'Pirata', 44],
  ['mago', 'Mago', 54], ['espacio', 'Astronauta', 64], ['corona', 'Corona', 76], ['unicornio', 'Unicornio', 90]].map(([id, n, m]) => ({ id, n, m }));
export const suma = p => Object.values(medallas(p)).reduce((a, b) => a + b, 0);
export const ganados = p => { const t = suma(p); return GORROS.filter(g => g.m <= t); };
// Quien ya tenía medallas y aún no ha elegido lleva el mejor de los suyos
export function gorroDe(p) { const l = ganados(p), g = p.rana && p.rana.g; return g === '' ? '' : (l.find(x => x.id === g) || l.at(-1) || { id: '' }).id; }
export function ponGorro(p, id) { if (id && !ganados(p).some(g => g.id === id)) return false; p.rana = { ...(p.rana || {}), med: medallas(p), g: id }; return true; }


// ---- El duelo de dos (v4.82): cada niño tiene su charca y los dos llevan las mismas pantallas, de fácil a difícil. Gana la ronda quien junta más puntos ----
// come: puntos por dar el caramelo, y uno más por estrella. Con las tres estrellas se salpica de barro la charca del otro un momento
export const DUELO = { seg: 45, come: 2, barro: 2.6, fallos: 2, pasa: 4, hueco: .75 };
const BOMBOS = [[1, 10], [4, 20], [8, 30]], TANDA = 12; // pantallas que pueden salir en cada ronda
export function tanda(ronda, azar = Math.random) {
  const [a, b] = BOMBOS[Math.min(BOMBOS.length, Math.max(1, ronda)) - 1], l = Array.from({ length: b - a + 1 }, (_, i) => a + i);
  for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(azar() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l.slice(0, TANDA).sort((x, y) => x - y);
}
export const puntosDuelo = estrellas => DUELO.come + nat(estrellas);
// El campo de cada lado va siempre tumbado, así los dos juegan a lo mismo; arriba queda sitio para el marcador
export function campoDuelo(w, h, arriba) { const k = Math.min(w / 160, (h - arriba) / 100); return { vertical: false, k, x: (w - 160 * k) / 2, y: h - 100 * k }; }
