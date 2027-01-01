// Carrera de puentes (v4.76): las islas, las trampas, los rivales y la carrera entera, sin pantalla. Se dibuja en puentes-dibujo.js y se maneja en bridgeRace, en fun.js.
// El mundo mide 600 de alto; de ancho, lo que pidan sus islas. Hay una isla más que ríos; la última es la META.
import { azar as semilla } from './escenarios.js';

export const H = 600, R = 30, MAX = 16, INM = 2.4;       // R: radio del corredor; MAX: fichas que se pueden llevar; INM: segundos sin que le den otra vez
export const MUNDOS = [{ n: 'Pradera' }, { n: 'Playa' }, { n: 'Nieve' }, { n: 'Volcán' }], POR_MUNDO = 5;
export const mundoDe = n => Math.floor((n - 1) / POR_MUNDO);
// rios: cuántos hay que cruzar; c: tablones de cada puente; p: puentes por río. Trampas por isla: barro, hielo, cangrejo, bola (de nieve) y geiser; pulpo: cuántos hay en el agua; bota: si sale la zapatilla
export const PANTALLAS = [
  { rios: 1, c: 8, p: 3 }, { rios: 2, c: 7, p: 3 }, { rios: 2, c: 8, p: 3, barro: 2 }, { rios: 2, c: 9, p: 2, barro: 1, bota: 1 }, { rios: 3, c: 7, p: 3, barro: 2, bota: 1 },
  { rios: 2, c: 8, p: 3, cangrejo: 1 }, { rios: 2, c: 10, p: 3, cangrejo: 1, barro: 1, bota: 1 }, { rios: 2, c: 9, p: 4, pulpo: 1 }, { rios: 3, c: 8, p: 3, cangrejo: 1, barro: 1, bota: 1 }, { rios: 3, c: 8, p: 3, cangrejo: 1, pulpo: 1, bota: 1 },
  { rios: 2, c: 9, p: 3, hielo: 2 }, { rios: 2, c: 10, p: 3, bola: 1, bota: 1 }, { rios: 3, c: 8, p: 2, hielo: 2, bota: 1 }, { rios: 2, c: 12, p: 4, bola: 1, pulpo: 1, bota: 1 }, { rios: 4, c: 7, p: 3, hielo: 1, bola: 1, bota: 1 },
  { rios: 2, c: 10, p: 3, geiser: 2 }, { rios: 3, c: 8, p: 3, geiser: 2, bota: 1 }, { rios: 3, c: 9, p: 3, geiser: 1, pulpo: 1, bota: 1 }, { rios: 3, c: 10, p: 4, geiser: 2, cangrejo: 1, bota: 1 }, { rios: 4, c: 9, p: 3, geiser: 1, cangrejo: 1, pulpo: 1, bota: 1 },
];
export const TRAMPAS = { barro: 3, bota: 4, cangrejo: 6, pulpo: 8, hielo: 11, bola: 12, geiser: 16 }; // en qué pantalla se presenta cada una
export const AYUDA = { 1: 'Coge fichas azules y haz tu puente', 2: 'Hay dos ríos: coge más fichas en medio', 3: 'En el barro se va despacio', 4: 'La zapatilla te hace correr más', 5: '¡Tres ríos hasta la META!', 6: 'Esquiva a los cangrejos: te tiran fichas', 8: 'El pulpo rompe tablones', 11: 'En el hielo se resbala', 12: '¡Cuidado con las bolas de nieve!', 15: '¡Cuatro ríos hasta la META!', 16: 'Cuando el suelo echa humo, ¡aparta!' };
export const titulo = n => { const P = PANTALLAS[n - 1]; return `${['Un río', 'Dos ríos', 'Tres ríos', 'Cuatro ríos'][P.rios - 1]} · ${P.p} puentes`; };
// Los rivales de cada mundo. El primero corre más; el segundo aprovecha el puente que va más hecho; el tercero carga mucho
const GENTE = [[['Rojo', ''], ['Verde', ''], ['Morado', '']], [['Garfio', 'pirata'], ['Palmira', 'vaquero'], ['Chef Coral', 'chef']], [['Copito', 'fiesta'], ['Mago Nevado', 'mago'], ['Reina Polar', 'corona']], [['Chispa', 'unicornio'], ['Lava', 'pirata'], ['Rey Magma', 'corona']]];
export const COLORES = [['#2f9bff', '#1663b8'], ['#ff4d5e', '#c22536'], ['#37b24d', '#1e7a34'], ['#b04dff', '#7b2cbf']];
const VEL = 232, LENTOS = [138, 146, 132];

// El terreno. Con el mismo número sale siempre igual. La clásica es la de los campeonatos, sin trampas
export function terreno(n) {
  const P = n ? PANTALLAS[n - 1] : { rios: 1, c: 10, p: 3 }, CEL = 37.6, q = semilla(n * 97 + 5), carriles = { 2: [200, 400], 3: [168, 300, 432], 4: [126, 242, 358, 474] }[P.p];
  const rios = []; let x = 392; for (let i = 0; i < P.rios; i++) { rios.push({ x0: x, x1: x + P.c * CEL, c: P.c, cel: CEL }); x += P.c * CEL + 310; }
  const meta = rios.at(-1).x1, ancho = meta + 232, islas = rios.map((r, i) => [i ? rios[i - 1].x1 : 0, r.x0]); islas.push([meta, ancho]);
  const trampas = []; // separadas entre sí, lejos de la salida y de la boca de los puentes
  islas.slice(0, -1).forEach(([a, b], i) => { for (const [k, r] of [['geiser', 46], ['barro', 58], ['hielo', 74], ['cangrejo', 24], ['bola', 34]]) for (let j = 0; j < (P[k] || 0); j++) {
    for (let v = 0; v < 400; v++) { const t = { k, r, isla: i, x: a + (i ? 90 : 190) + q() * (b - a - (i ? 180 : 280)), y: 120 + q() * 360, fase: q() * 6 }; if (k === 'bola') t.y = 300; const lejos = o => k === 'bola' || o.k === 'bola' ? Math.abs(o.x - t.x) > 60 : Math.hypot(o.x - t.x, o.y - t.y) > o.r + t.r + 26 - v / 12; if (trampas.every(lejos)) { trampas.push({ ...t, x0: t.x, y0: t.y }); break; } }
  } });
  return { n, P, rios, islas, carriles, meta, ancho, trampas, mundo: n ? mundoDe(n) : 0 };
}
// fallos: veces seguidas sin medalla; cada dos, los rivales aflojan. dos: la segunda corredora también es una persona. vel: lo rápido que va todo en los campeonatos
export function crea(n, { fallos = 0, dos = false, vel = 1, azar = Math.random } = {}) {
  const m = terreno(n), nivel = n ? .84 + (n - 1) * .0125 - Math.min(3, Math.floor(fallos / 2)) * .09 : 1, G = GENTE[m.mundo];
  const s = { m, t: 0, dos, vel, limite: n ? 100 + 60 * m.rios.length : 150, ev: [], fichas: [], llegan: [], puentes: m.rios.map(r => m.carriles.map(() => Array(r.c).fill(-1))), pulpos: [], botas: [], fin: false,
    actores: COLORES.map(([col, osc], i) => { const yo = i === 0 || dos && i === 1; return { i, col, osc, yo, n: i ? dos && i === 1 ? 'Rojo' : G[i - 1][0] : dos ? 'Azul' : 'Tú', gorro: i && !yo ? G[i - 1][1] : '', vel: yo ? VEL : LENTOS[i - 1] * nivel * (dos ? .85 : 1), x: dos && !yo ? 200 : 110, y: (dos ? [200, 400, 110, 490] : [262, 104, 366, 484])[i], lleva: 0, paso: azar() * 6, dir: { x: 1, y: 0 }, vx: 0, vy: 0, hecho: false, puesto: 0, mareo: 0, inm: 0, bota: 0,
      est: 'coge', rio: -1, carril: 0, pide: 0, obj: null, pausa: 0, piensa: azar() * .3 }; }) };
  m.islas.slice(0, -1).forEach((_, isla) => { for (let c = 0; c < 4; c++) for (let k = 0; k < (isla ? 7 : 9); k++) s.fichas.push(ficha(s, c, isla, azar)); });
  if (m.P.pulpo) s.pulpos = m.rios.map((_, rio) => ({ rio, t: 7 + rio * 2, carril: 0, c: 0, sale: 0 }));
  if (m.P.bota) s.botas = m.islas.slice(0, -1).map((_, isla) => ({ isla, x: 0, y: 0, t: 3 + isla * 2, hay: false }));
  return s;
}
const sitio = (s, isla, azar) => { const [a, b] = s.m.islas[isla]; let x, y, v = 0; do { x = a + (isla ? 44 : 56) + azar() * (b - a - (isla ? 88 : 92)); y = 86 + azar() * 428; } while (v++ < 30 && s.m.trampas.some(t => t.isla === isla && (t.k === 'geiser' || t.k === 'barro') && Math.hypot(t.x - x, t.y - y) < t.r + 16)); return [x, y]; };
const ficha = (s, color, isla, azar) => { const [x, y] = sitio(s, isla, azar); return { color, isla, x, y, bota: azar() * 6.28, vuelve: 0 }; };
export const carrilDe = (m, y) => { let b = -1, d = 41; m.carriles.forEach((c, i) => { const e = Math.abs(y - c); if (e < d) { d = e; b = i; } }); return b; };
export const rioDe = (m, x) => m.rios.findIndex(r => x >= r.x0 && x < r.x1);
export const progreso = (s, a) => a.hecho ? 2 : a.x / s.m.ancho;
export const puestoDe = (s, i = 0) => s.actores[i].puesto || [...s.actores].sort((p, q) => q.hecho && p.hecho ? p.puesto - q.puesto : progreso(s, q) - progreso(s, p)).findIndex(a => a.i === i) + 1;

// ¿Puede ir a (x, y)? Si es un hueco del puente y lleva fichas, pone un tablón
function va(s, a, x, y) {
  const m = s.m; y = Math.max(64, Math.min(H - 52, y)); x = Math.max(42, Math.min(m.ancho - 44, x)); const k = rioDe(m, x);
  if (k < 0) { a.x = x; a.y = y; return true; }
  const r = m.rios[k], l = carrilDe(m, y); if (l < 0) return false;
  const c = Math.min(r.c - 1, Math.floor((x - r.x0) / r.cel));
  if (s.puentes[k][l][c] < 0) { if (a.lleva <= 0) { if (a.yo) s.ev.push({ k: 'sin', a }); return false; } a.lleva--; s.puentes[k][l][c] = a.i; s.ev.push({ k: 'pon', a, x: r.x0 + (c + .5) * r.cel, y: m.carriles[l], c, id: `${k}-${l}-${c}` }); }
  a.x = x; a.y = m.carriles[l] + Math.max(-26, Math.min(26, y - m.carriles[l])); return true;
}
const pisa = (s, a, k) => s.m.trampas.find(t => t.k === k && Math.hypot(t.x - a.x, (t.y - a.y) * 1.25) < t.r);
function corre(s, a, vx, vy, dt) {
  const barro = pisa(s, a, 'barro'), hielo = pisa(s, a, 'hielo'), f = (barro ? .5 : 1) * (a.bota > 0 ? 1.4 : 1); a.enBarro = !!barro; a.enHielo = !!hielo; vx *= f; vy *= f;
  if (hielo) { const q = Math.exp(-1.7 * dt); vx = vx + (a.vx - vx) * q; vy = vy + (a.vy - vy) * q; } a.vx = vx; a.vy = vy;
  const v = Math.hypot(vx, vy); if (v < 1) return; a.dir = { x: vx / v, y: vy / v }; a.paso += dt * 11 * Math.min(1.4, v / a.vel);
  va(s, a, a.x + vx * dt, a.y); va(s, a, a.x, a.y + vy * dt);
}
// Le da una trampa: se marea un momento y se le caen hasta tres fichas, que se pueden volver a coger
function golpe(s, a, de, azar) {
  if (a.inm > 0 || a.hecho) return; const n = Math.min(3, a.lleva); a.lleva -= n; a.mareo = .8; a.inm = INM; a.vx = a.vy = 0; s.ev.push({ k: 'golpe', a, de, n });
  const isla = s.m.islas.findIndex(([p, q]) => a.x >= p && a.x < q); if (isla >= 0 && isla < s.m.islas.length - 1) for (let i = 0; i < n; i++) { const g = azar() * 6.28, [p, q] = s.m.islas[isla]; s.fichas.push({ color: a.i, isla, x: Math.max(p + 44, Math.min(q - 44, a.x + Math.cos(g) * 75)), y: Math.max(86, Math.min(514, a.y + Math.sin(g) * 60)), bota: g, vuelve: .5, suelta: 7 }); }
}
// El géiser: humea (se ve venir) y luego sale el chorro. La bola de nieve cruza la isla de arriba abajo y tarda en volver
export const GEISER = { cada: 4.2, humo: 1.3, chorro: .9 }, BOLA = { cada: 5, cae: 2.6 };
export const geiser = (t, T) => { const q = (T + t.fase) % GEISER.cada, calma = GEISER.cada - GEISER.humo - GEISER.chorro; return q < calma ? '' : q < calma + GEISER.humo ? 'humo' : 'chorro'; };
function trampas(s, dt, azar) {
  for (const t of s.m.trampas) {
    if (t.k === 'cangrejo') { const [a, b] = s.m.islas[t.isla], w = Math.min(95, t.x0 - a - 50, b - 50 - t.x0); t.x = t.x0 + Math.sin(s.t * 1.1 + t.fase) * Math.max(30, w); t.y = t.y0 + Math.sin(s.t * .7 + t.fase * 2) * 30; }
    if (t.k === 'bola') { const q = (s.t + t.fase) % BOLA.cada; t.viene = q > BOLA.cada - .9; t.y = q < BOLA.cae ? 20 + 570 * q / BOLA.cae : -200; }
    const pega = t.k === 'cangrejo' || t.k === 'bola' || t.k === 'geiser' && geiser(t, s.t) === 'chorro';
    if (pega) for (const a of s.actores) if (Math.hypot(t.x - a.x, t.y - a.y) < t.r + (t.k === 'geiser' ? 6 : 22)) golpe(s, a, t.k, azar);
  }
  for (const p of s.pulpos) { // busca un tablón de un puente vacío (si no, alguien podría quedarse en medio sin salida), avisa y se lo lleva
    const r = s.m.rios[p.rio], libre = l => !s.actores.some(a => a.x > r.x0 - 40 && a.x < r.x1 && Math.abs(a.y - s.m.carriles[l]) < 41);
    p.t -= dt; if (p.sale > 0) { p.sale -= dt; if (p.sale <= 0) { const x = r.x0 + (p.c + .5) * r.cel, y = s.m.carriles[p.carril]; if (s.puentes[p.rio][p.carril][p.c] >= 0 && libre(p.carril)) { s.puentes[p.rio][p.carril][p.c] = -1; s.ev.push({ k: 'pulpo', x, y }); } p.t = 6 + azar() * 3; } }
    else if (p.t <= 0) { const l = []; s.puentes[p.rio].forEach((f, i) => { if (libre(i)) f.forEach((d, c) => d >= 0 && l.push([i, c])); }); if (l.length) { [p.carril, p.c] = l[Math.floor(azar() * l.length)]; p.sale = 1.5; } else p.t = 1; }
  }
  for (const b of s.botas) { if (!b.hay) { b.t -= dt; if (b.t <= 0) { [b.x, b.y] = sitio(s, b.isla, azar); b.hay = true; } } else { const a = s.actores.find(a => Math.hypot(a.x - b.x, a.y - b.y) < 38); if (a) { a.bota = 5; b.hay = false; b.t = 11; s.ev.push({ k: 'bota', a }); } } }
}
function rival(s, a, dt, azar) {
  const m = s.m, k = m.rios.findIndex(r => a.x < r.x1), clasica = !m.n; if (k < 0) return [a.vel, 0]; const r = m.rios[k], P = s.puentes[k]; a.piensa -= dt;
  const faltan = l => P[l].filter(v => v < 0).length;
  if (a.rio !== k) { a.rio = k; a.est = 'coge'; a.obj = null; a.carril = (a.i - 1 + k) % m.carriles.length; a.pide = clasica ? 10 + Math.floor(azar() * 3) : r.c + (a.i === 3 ? 2 : 0); }
  if (!clasica && a.i === 2 && a.est === 'coge' && a.x < r.x0) { const mejor = m.carriles.map((_, l) => l).sort((p, q) => faltan(p) - faltan(q))[0]; if (faltan(mejor) < faltan(a.carril) - 1) a.carril = mejor; }
  const f = faltan(a.carril), Y = m.carriles[a.carril]; if (a.est === 'coge' && a.lleva >= (clasica ? a.pide : Math.min(a.pide, f))) a.est = 'cruza'; if (a.est === 'cruza' && a.lleva <= 0 && f > 0) a.est = 'coge';
  let x, y; if (a.est === 'coge') {
    if (a.x >= r.x0) { x = r.x0 - 92; y = Y; } else {
      if (!a.obj || a.obj.vuelve > 0 || a.piensa <= 0) { a.piensa = .5; const l = s.fichas.filter(t => t.color === a.i && t.isla === k && t.vuelve <= 0).sort((p, q) => Math.hypot(p.x - a.x, p.y - a.y) - Math.hypot(q.x - a.x, q.y - a.y)).slice(0, 3); a.obj = l.length ? l[Math.floor(azar() * l.length)] : null; }
      [x, y] = a.obj ? [a.obj.x, a.obj.y] : [(m.islas[k][0] + r.x0) / 2, 300]; }
  } else { x = r.x1 + 90; y = Y; if (Math.abs(a.y - Y) > 8 && a.x < r.x0 - 70) x = a.x; }
  if (a.pausa > 0) { a.pausa -= dt; return [0, 0]; } if (azar() < dt * .12) a.pausa = .6 + azar() * .9; // despistes: se les puede ganar
  const yo = Math.max(...s.actores.filter(b => b.yo).map(b => progreso(s, b))), dx = x - a.x, dy = y - a.y, d = Math.hypot(dx, dy) || 1, v = a.vel * s.vel * (a.est === 'coge' ? .85 : 1) * (1 + Math.max(-.15, Math.min(.3 + m.n * .02, (yo - progreso(s, a)) * (.5 + m.n * .07)))); // aprietan si vas por delante
  return [dx / d * v, dy / d * v];
}
// mandos: por cada persona, [x, y] de -1 a 1. Lo que ha pasado queda en s.ev, para los sonidos y los efectos
export function avanza(s, dt, mandos, azar = Math.random) {
  s.ev = []; if (s.fin) return; s.t += dt;
  s.fichas = s.fichas.filter(t => { if (t.suelta) return (t.vuelve -= dt, t.suelta -= dt) > 0; if (t.vuelve > 0 && (t.vuelve -= dt) <= 0) Object.assign(t, ficha(s, t.color, t.isla, azar)); return true; });
  trampas(s, dt, azar);
  for (const a of s.actores) {
    a.mareo -= dt; a.inm -= dt; a.bota -= dt; if (a.hecho) { if (!a.yo) continue; }
    if (a.mareo > 0) continue; let v; if (a.yo) { const [x, y] = mandos[a.i] || [0, 0], k = Math.max(1, Math.hypot(x, y)); v = [x / k * a.vel, y / k * a.vel]; } else v = rival(s, a, dt, azar); if (!a.hecho) corre(s, a, v[0], v[1], dt);
    if (a.lleva < MAX) for (const t of s.fichas) if (t.vuelve <= 0 && t.color === a.i && a.lleva < MAX && Math.hypot(t.x - a.x, t.y - a.y) < 32) { a.lleva++; s.ev.push({ k: 'coge', a, x: t.x, y: t.y }); if (t.suelta) t.suelta = .001; else t.vuelve = 3; if (t.suelta) t.vuelve = 9; }
    if (!a.hecho && a.x >= s.m.meta + 18) { a.hecho = true; a.puesto = s.llegan.length + 1; s.llegan.push(a.i); s.ev.push({ k: 'llega', a }); if (a.yo) s.fin = 'meta'; }
  }
  if (!s.fin && s.t > s.limite) { s.fin = 'tiempo'; for (const a of s.actores) a.puesto = puestoDe(s, a.i); }
}
export const medallasDe = puesto => Math.max(0, 4 - puesto), estrellasDe = puesto => [6, 4, 3, 2][puesto - 1];

// Dos jugadores: gana quien llegue antes en dos carreras. Las pistas son de dos ríos y cambian de mundo en cada ronda
const DUELOS = [2, 6, 11, 16, 3, 8, 12]; let empieza = Math.floor(Math.random() * DUELOS.length);
export const pistaDuelo = ronda => DUELOS[(ronda ? empieza + ronda : empieza = (empieza + 3) % DUELOS.length) % DUELOS.length];
export const ganaDuelo = rondas => [0, 1].findIndex(i => rondas.filter(r => r === i).length >= 2);

// Guardado por niño: p.puentes = { med }. Se valida: puede venir de un archivo importado
const nat = x => Number.isFinite(x) && x > 0 ? Math.floor(x) : 0, obj = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {};
export const medallas = p => { const o = obj(obj(p.puentes).med), r = {}; PANTALLAS.forEach((_, i) => { const v = Math.min(3, nat(o[i + 1])); if (v) r[i + 1] = v; }); return r; };
export const abiertas = p => { const m = medallas(p); let n = 1; while (n < PANTALLAS.length && m[n]) n++; return n; };
export function apuntaMedallas(p, n, v) { const m = medallas(p), k = Math.max(m[n] || 0, Math.min(3, nat(v))); if (k) m[n] = k; p.puentes = { med: m }; }
