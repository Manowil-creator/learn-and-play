// Alimenta a la rana: física de la cuerda (péndulo de verdad) y niveles. Sin DOM, para poder probarla con node.
// Medidas en píxeles de canvas. Cada nivel se comprueba al crearlo: siempre hay un momento de corte que da el caramelo a la rana,
// y las tres estrellas se colocan sobre ese recorrido.
const PASO = 1 / 240;
const NIVELES = [
  { r: [[.5, .1]], c: [.5, .24], rana: [.5] },
  { r: [[.3, .12], [.7, .12]], c: [.5, .3], rana: [.72, .3, .64, .36] },
  { r: [[.34, .12], [.6, .12]], c: [.42, .32], rana: [.26, .74, .66, .4] },
  { r: [[.28, .12], [.5, .1], [.72, .12]], c: [.5, .32], rana: [.7, .32, .6, .4] },
  { r: [[.26, .14], [.62, .1]], c: [.36, .3], rana: [.8, .72, .6, .5] },
  { r: [[.38, .1], [.74, .14]], c: [.64, .3], rana: [.2, .3, .4, .5] },
];
export const gravedad = h => h * 1.6;
export const boca = (s) => ({ x: s.rana.x, y: s.rana.y - s.R * .25 });
function avanza(s, dt) { // un paso: gravedad y cuerdas que no se estiran (sí pueden aflojarse)
  const c = s.c; c.vy += s.g * dt; c.x += c.vx * dt; c.y += c.vy * dt;
  for (const r of s.cuerdas) {
    if (r.cut) continue;
    const dx = c.x - r.ax, dy = c.y - r.ay, l = Math.hypot(dx, dy); if (l <= r.L) continue;
    const nx = dx / l, ny = dy / l, v = c.vx * nx + c.vy * ny; c.x = r.ax + nx * r.L; c.y = r.ay + ny * r.L; if (v > 0) { c.vx -= v * nx; c.vy -= v * ny; }
  }
}
const llega = s => { const b = boca(s); return Math.hypot(s.c.x - b.x, s.c.y - b.y) < s.R; };
export function stepRana(s, dt) { // → 'come' | 'cae' | null
  s.resto = (s.resto || 0) + dt;
  while (s.resto >= PASO) { s.resto -= PASO; avanza(s, PASO); if (llega(s)) return 'come'; if (s.c.y > s.h + s.R || s.c.x < -s.R * 2 || s.c.x > s.w + s.R * 2) return 'cae'; }
  return null;
}
const copia = s => ({ ...s, resto: 0, c: { ...s.c }, cuerdas: s.cuerdas.map(r => ({ ...r })) });
// Solución: cortar todas menos una (queda), esperar T y cortar la última. Devuelve el centro del margen de acierto más ancho.
export function solucion(s0) {
  let mejor = null;
  s0.cuerdas.forEach((_, k) => {
    const p = copia(s0); p.cuerdas.forEach((r, i) => { r.cut = i !== k; }); let racha = [];
    const cierra = () => { if (racha.length && (!mejor || racha.length > mejor.ancho)) mejor = { queda: k, T: racha[racha.length >> 1], ancho: racha.length, margen: racha.length * .04 }; racha = []; };
    for (let i = 0; i < 90; i++) {
      const T = i * .04, q = copia(p); q.cuerdas[k].cut = true; let ok = false;
      for (let n = 0; n < 480; n++) { avanza(q, PASO); if (llega(q)) { ok = true; break; } if (q.c.y > s0.h || q.c.x < s0.w * .04 || q.c.x > s0.w * .96) break; }
      if (llega(p)) ok = false; // tiene que caer en la boca, no pasar rozando con la cuerda puesta
      if (ok) racha.push(T); else cierra();
      for (let n = 0; n < .04 / PASO - .5; n++) avanza(p, PASO);
    }
    cierra();
  });
  return mejor;
}
export function recorrido(s0, sol) {
  const p = copia(s0), pts = []; p.cuerdas.forEach((r, i) => { r.cut = i !== sol.queda; });
  for (let t = 0; t < sol.T; t += PASO) { pts.push([p.c.x, p.c.y]); avanza(p, PASO); }
  p.cuerdas[sol.queda].cut = true; const corte = pts.length;
  for (let n = 0; n < 480 && !llega(p); n++) { pts.push([p.c.x, p.c.y]); avanza(p, PASO); }
  return { pts, corte };
}
export function newRana(nivel, w, h) {
  const N = NIVELES[nivel <= NIVELES.length ? nivel - 1 : 1 + (nivel - 2) % (NIVELES.length - 1)], R = Math.min(w, h) * .17, espejo = nivel > NIVELES.length && nivel % 2 === 0;
  const X = f => { const v = espejo ? 1 - f : f; return w > h * 1.4 ? w / 2 + (v - .5) * h * 1.7 : v * w; }; // en apaisado se juega en el centro, para que el balanceo llegue
  const Y = f => h > w ? h * (f + .06) : h * f;
  let elegido = null;
  for (let i = 0; i < N.rana.length; i++) {
    const s = { nivel, w, h, R, g: gravedad(h), resto: 0, c: { x: X(N.c[0]), y: Y(N.c[1]), vx: 0, vy: 0 }, rana: { x: X(N.rana[(i + nivel) % N.rana.length]), y: h * .82 }, estrellas: [] };
    s.cuerdas = N.r.map(([ax, ay]) => { const r = { ax: X(ax), ay: Y(ay), cut: false }; r.L = Math.hypot(r.ax - s.c.x, r.ay - s.c.y); return r; });
    const sol = solucion(s); if (sol && (!elegido || sol.ancho > elegido.sol.ancho)) elegido = { s, sol }; if (sol && sol.margen >= .2) { elegido = { s, sol }; break; }
  }
  if (!elegido) { const s = newRana(1, w, h); s.nivel = nivel; return s; }
  const { s, sol } = elegido, { pts } = recorrido(s, sol), cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  s.estrellas = [.4, .65, .9].map(f => { const i = Math.max(0, cum.findIndex(l => l >= cum[cum.length - 1] * f)); return { x: pts[i][0], y: pts[i][1], got: false }; });
  s.sol = sol; return s;
}
// ¿El trazo del dedo (a→b) cruza la cuerda? Con un margen pequeño para dedos de niño.
export function cruza(ax, ay, bx, by, cx, cy, dx, dy, margen) {
  const o = (px, py, qx, qy, rx, ry) => (qx - px) * (ry - py) - (qy - py) * (rx - px);
  if (o(ax, ay, bx, by, cx, cy) * o(ax, ay, bx, by, dx, dy) < 0 && o(cx, cy, dx, dy, ax, ay) * o(cx, cy, dx, dy, bx, by) < 0) return true;
  const l2 = (dx - cx) ** 2 + (dy - cy) ** 2 || 1, k = Math.max(0, Math.min(1, ((bx - cx) * (dx - cx) + (by - cy) * (dy - cy)) / l2));
  return Math.hypot(bx - cx - k * (dx - cx), by - cy - k * (dy - cy)) < margen;
}
