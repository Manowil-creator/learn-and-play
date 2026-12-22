// Física sencilla de los penaltis. Todo en píxeles de canvas; d = devicePixelRatio.
// Objetivo del chut: donde levantas el dedo si queda por encima de la línea de gol (arriba = tiro alto); si lo levantas más abajo, el balón
// sigue la dirección del trazo hasta la línea de gol (tiro raso). La curva dibujada se conserva (con tope de amplitud).
export function buildShot(path, bx, by, floorY, topY = -Infinity, w = Infinity) {
  const p0 = path[0], pe = path[path.length - 1], a = path[Math.max(0, path.length - 4)];
  let dx = pe.x - a.x, dy = pe.y - a.y; const m = Math.hypot(dx, dy) || 1; dx /= m; dy /= m;
  if (dy > -.2) { dx *= .4; dy = -1; const mm = Math.hypot(dx, dy); dx /= mm; dy /= mm; }
  let T = { x: pe.x, y: pe.y };
  if (pe.y > floorY) { const k = (pe.y - floorY) / -dy; T = { x: pe.x + dx * k, y: floorY }; }
  T.y = Math.max(T.y, topY); T.x = Math.max(0, Math.min(w, T.x));
  const cx = pe.x - p0.x, cy = pe.y - p0.y, c2 = cx * cx + cy * cy || 1, amp = .35 * Math.hypot(T.x - bx, T.y - by);
  const r = [{ x: bx, y: by }], step = Math.max(1, Math.floor(path.length / 40)); let u0 = 0;
  for (let i = step; i < path.length - 1; i += step) {
    const q = path[i]; let u = ((q.x - p0.x) * cx + (q.y - p0.y) * cy) / c2; u = Math.max(u0, Math.min(1, u)); u0 = u;
    let ex = q.x - (p0.x + u * cx), ey = q.y - (p0.y + u * cy); const em = Math.hypot(ex, ey);
    if (em > amp) { ex *= amp / em; ey *= amp / em; }
    const tp = 4 * u * (1 - u); // la curva se anula en el balón y en el objetivo
    r.push({ x: bx + u * (T.x - bx) + ex * tp, y: by + u * (T.y - by) + ey * tp });
  }
  r.push(T);
  const cum = [0]; for (let i = 1; i < r.length; i++) cum.push(cum[i - 1] + Math.hypot(r[i].x - r[i - 1].x, r[i].y - r[i - 1].y));
  return { r, cum, len: cum[cum.length - 1], T };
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
// Alcance del portero: elipse alrededor de su cuerpo (más ancha si se lanza). Las esquinas altas quedan fuera de su alcance.
export function keeperSaves(x, y, kx, lineY, d, diving) {
  const ax = (74 + (diving ? 20 : 0)) * d, ay = 96 * d, cy = lineY - 62 * d, dx = (x - kx) / ax, dy = (y - cy) / ay;
  return dx * dx + dy * dy < 1;
}
