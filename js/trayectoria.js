// Trayectoria del chut: el balón sigue la forma del trazo del dedo (con curva) y, al acabar el trazo, sigue recto hacia la portería.
// El trazo se traslada para que empiece en el balón; así dibujar una curva a la derecha curva el chut a la derecha.
export function buildRoute(path, bx, by) {
  let pts = path;
  if (pts.length > 48) { const k = Math.ceil(pts.length / 48); pts = pts.filter((_, i) => i % k === 0 || i === pts.length - 1); }
  const r = pts.map(p => ({ x: bx + p.x - pts[0].x, y: by + p.y - pts[0].y })), n = r.length;
  const a = r[Math.max(0, n - 4)], b = r[n - 1];
  let dx = b.x - a.x, dy = b.y - a.y; const m = Math.hypot(dx, dy) || 1; dx /= m; dy /= m;
  if (dy > -.2) { dx *= .4; dy = -1; const mm = Math.hypot(dx, dy); dx /= mm; dy /= mm; } // la salida siempre apunta hacia arriba (a la portería)
  const cum = [0]; for (let i = 1; i < n; i++) cum.push(cum[i - 1] + Math.hypot(r[i].x - r[i - 1].x, r[i].y - r[i - 1].y));
  return { r, cum, dx, dy, len: cum[n - 1] };
}
// Posición tras recorrer s píxeles de ruta
export function routePos(R, s) {
  if (s >= R.len) { const e = R.r[R.r.length - 1], k = s - R.len; return { x: e.x + R.dx * k, y: e.y + R.dy * k }; }
  let i = 1; while (i < R.cum.length - 1 && R.cum[i] < s) i++;
  const t = (s - R.cum[i - 1]) / ((R.cum[i] - R.cum[i - 1]) || 1);
  return { x: R.r[i - 1].x + (R.r[i].x - R.r[i - 1].x) * t, y: R.r[i - 1].y + (R.r[i].y - R.r[i - 1].y) * t };
}
// x por la que cruzará la línea y = yMeta (para que el portero decida a qué lado tirarse)
export function landingX(R, yMeta) { let s = 0, P = routePos(R, 0); while (P.y > yMeta && s < 8000) { s += 8; P = routePos(R, s); } return P.x; }
