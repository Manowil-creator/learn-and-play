// Física sencilla de los penaltis, sin pantalla. El recorrido va en píxeles de canvas; la portería, en medidas propias
// (X de -1 a 1 de palo a palo, Y de 0 en el césped a 1 en el larguero) para que sea igual de difícil en cualquier pantalla.

export const TIEMPO_GESTO = .8; // segundos desde que tocas hasta que el balón sale solo, hayas levantado el dedo o no
const tope = (v, a, b) => Math.max(a, Math.min(b, v));
const campana = rnd => (rnd() + rnd() + rnd() - 1.5) * 2; // azar en forma de campana, desviación 1 aproximada

// Potencia del chut (0-1) según lo rápido que deslizas. u = distancia del balón a la línea de gol
export const potencia = (path, secs, u) => tope((Math.hypot(path[path.length - 1].x - path[0].x, path[path.length - 1].y - path[0].y) / Math.max(.05, secs) / u - 2.5) / 12.5, 0, 1);

// Recorrido del balón. Por encima de la línea de gol va a donde acaba el dedo; si acaba más abajo, sigue la dirección hasta la línea (raso).
// Del trazo solo cuenta hacia qué lado se abomba: un efecto suave y con tope. Ni eses ni bucles.
// tiembla = {x, y, rnd}: cuánto se desvía el tiro, en píxeles
export function buildShot(path, bx, by, floorY, topY = -Infinity, w = Infinity, tiembla = null) {
  const p0 = path[0], pe = path[path.length - 1];
  let dx = pe.x - p0.x, dy = pe.y - p0.y; const c = Math.hypot(dx, dy) || 1; dx /= c; dy /= c;
  let desv = 0; for (const q of path) desv += (q.x - p0.x) * -dy + (q.y - p0.y) * dx;
  desv = desv / path.length * 1.5;
  if (dy > -.2) { dx *= .4; dy = -1; }
  const T = { x: pe.x, y: pe.y };
  if (pe.y > floorY) { T.x = pe.x + dx * (pe.y - floorY) / -dy; T.y = floorY; }
  if (tiembla) { T.x += campana(tiembla.rnd) * tiembla.x; if (T.y < floorY) T.y = Math.min(floorY, T.y + campana(tiembla.rnd) * tiembla.y); }
  T.y = Math.max(T.y, topY); T.x = tope(T.x, 0, w);
  const L = Math.hypot(T.x - bx, T.y - by) || 1, nx = -(T.y - by) / L, ny = (T.x - bx) / L, a = tope(desv, -.09 * L, .09 * L), N = 24, r = [];
  for (let i = 0; i <= N; i++) { const u = i / N, k = 4 * u * (1 - u) * a; r.push({ x: bx + u * (T.x - bx) + nx * k, y: by + u * (T.y - by) + ny * k }); }
  const cum = [0]; for (let i = 1; i < r.length; i++) cum.push(cum[i - 1] + Math.hypot(r[i].x - r[i - 1].x, r[i].y - r[i - 1].y));
  return { r, cum, len: cum[N], T };
}
export function routePos(R, s) {
  s = Math.max(0, Math.min(s, R.len)); let i = 1; while (i < R.cum.length - 1 && R.cum[i] < s) i++;
  const t = (s - R.cum[i - 1]) / ((R.cum[i] - R.cum[i - 1]) || 1);
  return { x: R.r[i - 1].x + (R.r[i].x - R.r[i - 1].x) * t, y: R.r[i - 1].y + (R.r[i].y - R.r[i - 1].y) * t };
}
// Resultado del chut sin portero: 'gol' | 'poste' | 'ancho' (fuera por un lado) | 'alto' (por encima del larguero)
export function classify(x, y, gx, gy, gw, gh, d) {
  const post = 11 * d;
  if (Math.abs(x - gx) < post || Math.abs(x - (gx + gw)) < post) return y > gy - post && y < gy + gh ? 'poste' : 'ancho';
  if (Math.abs(y - gy) < post && x > gx && x < gx + gw) return 'poste';
  if (x < gx || x > gx + gw) return 'ancho';
  return y < gy ? 'alto' : 'gol';
}

// ---------- Portero ----------
export const REPOSO = .3; // altura de las manos cuando espera
// Lo que tarda el balón en llegar, según la potencia
export const vuelo = pot => .82 - .32 * pot;
export const lejos = (a, b) => Math.hypot((a.X - b.X) * 1.5, a.Y - b.Y); // en alturas de portería (una de verdad mide 3 x 1)
export const VEL = 1.9; // rapidez de las manos, en alturas de portería por segundo
export const ALCANCE = .2; // lo que cubre el portero automático alrededor de las manos
// Cuánto del salto lleva hecho a los t segundos de saltar
export const salto = (t, dist, vel = VEL) => { const q = tope(t * vel / Math.max(.25, dist), 0, 1); return 1 - Math.pow(1 - q, 1.4); };
export const manos = (x0, obj, e) => ({ X: x0 + (obj.X - x0) * e, Y: REPOSO + (obj.Y - REPOSO) * e });
// 'atrapa' (se queda el balón) | 'despeja' | null (no llega). Un chut muy fuerte se le escapa de las manos
export function parada(balon, m, pot = 0, alcance = ALCANCE) {
  const q = lejos(balon, m); return q > alcance ? null : q < alcance * .7 && pot < .8 ? 'atrapa' : 'despeja';
}
// Zona de la portería: 0-2 abajo, 3-5 arriba (izquierda, centro, derecha)
export const zonaDe = b => tope(Math.floor((b.X + 1) * 1.5), 0, 2) + (b.Y > .5 ? 3 : 0);
// Dos jugadores: la portería en cinco trozos. El portero elige uno y para todo lo que entre por él.
// El centro va del césped al larguero; X, Y = adónde se lanza
export const CINCO = [
  { n: 'arriba a la izquierda', X: -.68, Y: .75, x0: -1, x1: -1 / 3, y0: .5, y1: 1 }, { n: 'arriba a la derecha', X: .68, Y: .75, x0: 1 / 3, x1: 1, y0: .5, y1: 1 },
  { n: 'abajo a la izquierda', X: -.68, Y: .22, x0: -1, x1: -1 / 3, y0: 0, y1: .5 }, { n: 'abajo a la derecha', X: .68, Y: .22, x0: 1 / 3, x1: 1, y0: 0, y1: .5 },
  { n: 'al centro', X: 0, Y: .78, x0: -1 / 3, x1: 1 / 3, y0: 0, y1: 1 }];
export const cincoDe = b => Math.abs(b.X) <= 1 / 3 ? 4 : (b.Y > .5 ? 0 : 2) + (b.X > 0 ? 1 : 0);
// Decide el salto del portero automático. previas = zonas de los tiros anteriores: si repites sitio, se lo aprende.
// reto: true = respuesta correcta (se tira a otro lado), false = incorrecta (casi siempre adivina), null = sin retos
export function planPortero(b, { tiros = 0, previas = [], reto = null, rnd = Math.random } = {}) {
  const veces = previas.filter(z => z === zonaDe(b)).length;
  const lee = reto === true ? 0 : reto === false ? .9 : Math.min(.88, .4 + tiros * .05 + veces * .13);
  const espera = .08 + rnd() * .08;
  if (rnd() < lee) return { espera, X: tope(b.X + campana(rnd) * .07, -.95, .95), Y: tope(b.Y + campana(rnd) * .1, .06, 1), lee: true };
  const lado = reto === true || rnd() < .6 ? (b.X > 0 ? -1 : 1) : rnd() < .5 ? -1 : 1;
  return { espera, X: lado * (.35 + rnd() * .5), Y: .1 + rnd() * .8, lee: false };
}
// Turnos con dos jugadores: r = [goles y fallos de cada uno]. 5 tiros por cabeza; si empatan, muerte súbita (hasta 5 rondas más)
export function marcador(r) {
  const g = r.map(l => l.filter(Boolean).length), n = r[0].length, igual = n === r[1].length;
  const fin = igual && n >= 5 && (g[0] !== g[1] || n >= 10);
  return { g, turno: igual ? 0 : 1, fin, subita: !fin && n >= 5 && (igual || n > 5), gana: fin && g[0] !== g[1] ? (g[0] > g[1] ? 0 : 1) : null };
}
