// Dibujos de las preguntas (relojes, formas, fracciones, gráficos…). Cada figura es una lista de datos,
// p. ej. ['reloj', 3, 30], para poder guardarla en el repaso y comprobarla al importar un progreso.
const T = 'font-family="system-ui,sans-serif" font-weight="800" fill="#17324f"';
const svg = (w, h, x, alt) => `<svg class="figura" viewBox="0 0 ${w} ${h}" role="img" aria-label="${alt}">${x}</svg>`;
const txt = (x, y, s, size = 15, a = 'middle') => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${a}" ${T}>${s}</text>`;
const LINEA = 'stroke="#17324f" stroke-width="3" stroke-linejoin="round"', RELLENO = 'fill="#8ecbff"';
const pol = (n, r = 55, cx = 80, cy = 65, g = -90) => [...Array(n)].map((_, i) => { const a = (g + i * 360 / n) * Math.PI / 180; return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`; }).join(' ');
const poly = p => `<polygon points="${p}" ${RELLENO} ${LINEA}/>`;
const COLS = ['#4361ee', '#ff8c42', '#06b67f', '#c13bd6', '#ff4d6d'];
const FORMAS = {
  círculo: `<circle cx="80" cy="65" r="52" ${RELLENO} ${LINEA}/>`, cuadrado: poly('32,17 128,17 128,113 32,113'), rectángulo: poly('12,32 148,32 148,98 12,98'),
  triángulo: poly('80,12 142,116 18,116'), pentágono: poly(pol(5)), hexágono: poly(pol(6)), octógono: poly(pol(8, 55, 80, 65, -67.5)), rombo: poly('80,8 125,65 80,122 35,65'), trapecio: poly('48,25 112,25 145,105 15,105'),
  cubo: poly('30,45 95,45 95,110 30,110') + poly('30,45 60,18 125,18 95,45') + poly('95,45 125,18 125,83 95,110'),
  esfera: `<circle cx="80" cy="65" r="52" ${RELLENO} ${LINEA}/><ellipse cx="80" cy="65" rx="52" ry="14" fill="none" stroke="#17324f" stroke-width="2" stroke-dasharray="5 4"/>`,
  cilindro: `<path d="M38 28v74a42 14 0 0 0 84 0V28" ${RELLENO} ${LINEA}/><ellipse cx="80" cy="28" rx="42" ry="14" fill="#c5e4ff" ${LINEA}/>`,
  cono: `<path d="M80 10 34 102a46 14 0 0 0 92 0Z" ${RELLENO} ${LINEA}/>`,
  pirámide: poly('80,10 25,95 95,118') + poly('80,10 95,118 138,85'),
};
export const NOMBRES_FORMA = Object.keys(FORMAS);
const DIB = {
  reloj(h, m) {
    const p = (a, r) => [80 + r * Math.sin(a), 80 - r * Math.cos(a)].map(x => x.toFixed(1)), H = (h % 12 + m / 60) * Math.PI / 6, M = m * Math.PI / 30;
    const mano = (a, r, w, c) => { const [x, y] = p(a, r); return `<line x1="80" y1="80" x2="${x}" y2="${y}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`; };
    return svg(160, 160, `<circle cx="80" cy="80" r="75" fill="#fff" stroke="#4361ee" stroke-width="6"/>${[...Array(12)].map((_, i) => { const [x, y] = p((i + 1) * Math.PI / 6, 58); return txt(x, +y + 6, i + 1, 16); }).join('')}${mano(M, 50, 4, '#ff4d6d')}${mano(H, 33, 7, '#17324f')}<circle cx="80" cy="80" r="5" fill="#17324f"/>`, 'Reloj de agujas. La aguja corta y gruesa marca las horas; la larga y roja, los minutos');
  },
  puntos: n => svg(200, n > 10 ? 160 : 84, [...Array(Math.min(n, 20))].map((_, i) => `<circle cx="${24 + i % 5 * 38}" cy="${22 + Math.floor(i / 5) * 38}" r="14" fill="${COLS[Math.floor(i / 5) % 5]}"/>`).join(''), 'Puntos para contar'),
  forma: n => svg(160, 130, FORMAS[n], 'Figura geométrica'),
  fraccion(a, b) {
    const w = 260 / b;
    return svg(270, 70, [...Array(b)].map((_, i) => `<rect x="${(5 + i * w).toFixed(1)}" y="8" width="${w.toFixed(1)}" height="54" fill="${i < a ? '#ffb020' : '#fff'}" ${LINEA}/>`).join(''), `Barra de ${b} partes iguales con ${a} pintadas`);
  },
  rect(a, b, u) { const k = Math.min(145 / a, 108 / b), w = a * k, h = b * k; /* a escala */ return svg(220, 160, `<rect x="${110 - w / 2 - 10}" y="${(135 - h) / 2}" width="${w}" height="${h}" ${RELLENO} ${LINEA}/>${txt(100, (135 + h) / 2 + 20, `${a} ${u}`)}${txt(106 + w / 2, 72, `${b} ${u}`, 15, 'start')}`, `Rectángulo de ${a} por ${b} ${u}`); },
  triangulo(b, h, u) { const k = Math.min(140 / b, 110 / h), w = b * k, x = 95 - w / 2, y = 130 - h * k, p = x + w * 2 / 3; /* a escala */ return svg(220, 165, `<polygon points="${x},130 ${x + w},130 ${p},${y}" ${RELLENO} ${LINEA}/><line x1="${p}" y1="${y}" x2="${p}" y2="130" stroke="#ff4d6d" stroke-width="3" stroke-dasharray="6 5"/>${txt(95, 152, `${b} ${u}`)}${txt(x + w + 10, 135 - h * k / 2, `${h} ${u}`, 15, 'start').replace('fill="#17324f"', 'fill="#c22536"')}`, `Triángulo de base ${b} y altura ${h} ${u}`); },
  cuadricula: (a, b) => svg(a * 22 + 8, b * 22 + 8, [...Array(a * b)].map((_, i) => `<rect x="${4 + i % a * 22}" y="${4 + Math.floor(i / a) * 22}" width="22" height="22" ${RELLENO} stroke="#17324f" stroke-width="2"/>`).join(''), 'Rectángulo dividido en cuadraditos'),
  angulo(g) { const r = g * Math.PI / 180, x = 100 + 85 * Math.cos(r), y = 105 - 85 * Math.sin(r), q = 26; return svg(200, 120, `<path d="${g === 90 ? `M${100 + q} 105V${105 - q}H100` : `M${100 + q} 105A${q} ${q} 0 0 0 ${(100 + q * Math.cos(r)).toFixed(1)} ${(105 - q * Math.sin(r)).toFixed(1)}`}" fill="none" stroke="#ff4d6d" stroke-width="4"/><path d="M190 105H100L${x.toFixed(1)} ${y.toFixed(1)}" fill="none" ${LINEA} stroke-linecap="round"/>`, 'Ángulo'); },
  barras: (...d) => { const m = Math.max(...d.filter(x => typeof x === 'number')), n = d.length / 2, w = 250 / n; return svg(270, 170, [...Array(n)].map((_, i) => { const v = d[i * 2 + 1], h = v / m * 100, x = 10 + i * w; return `<rect x="${x + w * .18}" y="${135 - h}" width="${w * .64}" height="${h}" rx="4" fill="${COLS[i % 5]}"/>${txt(x + w / 2, 129 - h, v)}${txt(x + w / 2, 155, d[i * 2], 13)}`; }).join('') + '<line x1="8" y1="136" x2="262" y2="136" stroke="#17324f" stroke-width="3"/>', 'Gráfico de barras: ' + [...Array(n)].map((_, i) => `${d[i * 2]} ${d[i * 2 + 1]}`).join(', ')); },
  recta: (a, b, n, k) => svg(300, 70, `<line x1="15" y1="30" x2="285" y2="30" stroke="#17324f" stroke-width="3"/>${[...Array(n + 1)].map((_, i) => `<line x1="${15 + i * 270 / n}" y1="${i % n ? 24 : 18}" x2="${15 + i * 270 / n}" y2="${i % n ? 36 : 42}" stroke="#17324f" stroke-width="2"/>`).join('')}${txt(15, 60, a)}${txt(285, 60, b)}<path d="M${15 + k * 270 / n} 26l-8 -16h16z" fill="#ff4d6d"/>`, `Recta del ${a} al ${b} dividida en ${n} partes, con una flecha en la marca ${k}`),
  // Colores y tamaños como los de verdad: la de 1 € tiene el centro plateado y la de 2 €, dorado
  monedas(...v) { const ORO = '#f2c14e', PLATA = '#dfe3e6', MM = { 0.1: 19.75, 0.2: 22.25, 0.5: 24.25, 1: 23.25, 2: 25.75 }; let x = 6; const o = v.map(c => { if (c >= 5) { const s = `<rect x="${x}" y="10" width="76" height="44" rx="5" fill="${c >= 50 ? '#ffc98a' : c >= 20 ? '#9fc5ff' : c >= 10 ? '#ffb3a0' : '#cdd5d8'}" ${LINEA}/>${txt(x + 38, 38, c + ' €', 17)}`; x += 84; return s; } const r = MM[c] || 22, cx = x + r; x += r * 2 + 8;
    return `<circle cx="${cx}" cy="32" r="${r}" fill="${c === 2 ? PLATA : ORO}" stroke="#8a6d1f" stroke-width="1.5"/>${c >= 1 ? `<circle cx="${cx}" cy="32" r="${(r * .7).toFixed(1)}" fill="${c === 2 ? ORO : PLATA}" stroke="#8a6d1f" stroke-width="1"/>` : ''}${txt(cx, 37, c < 1 ? Math.round(c * 100) + ' c' : c + ' €', 13)}`; }).join(''); return svg(x, 64, o, 'Dinero: ' + v.map(c => c < 1 ? Math.round(c * 100) + ' céntimos' : c + ' euros').join(', ')); },
  prisma(a, b, c) { const k = Math.min(165 / (a + b * .5), 115 / (c + b * .35)), w = a * k, h = c * k, dx = b * k * .5, dy = b * k * .35, x = 20, y = 12 + dy, P = (...p) => poly(p.map(([m, n]) => `${m.toFixed(1)},${n.toFixed(1)}`).join(' ')); /* a escala */
    return svg(240, 165, P([x, y], [x + w, y], [x + w, y + h], [x, y + h]) + P([x, y], [x + dx, y - dy], [x + w + dx, y - dy], [x + w, y]) + P([x + w, y], [x + w + dx, y - dy], [x + w + dx, y + h - dy], [x + w, y + h]) + txt(x + w / 2, y + h + 20, `${a} cm`) + txt(x + w + dx / 2 + 6, y + h - dy / 2 + 14, `${b} cm`, 13, 'start') + txt(x + w + dx + 6, y + h / 2 - dy, `${c} cm`, 13, 'start'), `Caja de ${a} por ${b} por ${c} centímetros`); },
  circulo: r => svg(160, 130, `<circle cx="80" cy="65" r="58" ${RELLENO} ${LINEA}/><circle cx="80" cy="65" r="4" fill="#17324f"/><line x1="80" y1="65" x2="138" y2="65" stroke="#ff4d6d" stroke-width="3"/>${txt(108, 58, `${r} cm`, 13)}`, `Círculo de radio ${r} centímetros`),
  // Plano de cuatro por cuatro: en qué casilla (0-15) están el colegio, el parque, el museo y la farmacia
  plano(...d) { const Q = [['#ff8c42', 'Cole'], ['#06b67f', 'Parque'], ['#8a63d2', 'Museo'], ['#ff4d6d', 'Farmacia']], X = i => 30 + i % 4 * 56, Y = i => 26 + Math.floor(i / 4) * 40;
    return svg(292, 192, [...Array(16)].map((_, i) => `<rect x="${X(i)}" y="${Y(i)}" width="56" height="40" fill="#f4f8ff" stroke="#9db4d0" stroke-width="2"/>`).join('') + [...'ABCD'].map((l, i) => txt(58 + i * 56, 18, l)).join('') + [1, 2, 3, 4].map(n => txt(15, 11 + n * 40, n)).join('') + d.map((c, i) => `<rect x="${X(c) + 3}" y="${Y(c) + 3}" width="50" height="34" rx="6" fill="${Q[i][0]}" fill-opacity=".35" stroke="${Q[i][0]}" stroke-width="2"/>${txt(X(c) + 28, Y(c) + 24, Q[i][1], i === 3 ? 10.5 : 12)}`).join('') + `<path d="M273 62V34M265 43l8-10 8 10" fill="none" stroke="#c22536" stroke-width="3"/>${txt(273, 78, 'N', 14)}`, 'Plano con columnas de la A a la D y filas del 1 al 4. ' + d.map((c, i) => `${Q[i][1]} en ${'ABCD'[c % 4]}${Math.floor(c / 4) + 1}`).join(', ')); },
};
const NUMERICAS = { reloj: 2, puntos: 1, fraccion: 2, cuadricula: 2, angulo: 1, recta: 4, prisma: 3, circulo: 1 };
const n01 = (x, max = 1000) => typeof x === 'number' && Number.isFinite(x) && x >= 0 && x <= max;
export function figuraOk(f) {
  if (!Array.isArray(f) || f.length < 2 || f.length > 13 || !Object.hasOwn(DIB, f[0])) return false;
  const [t, ...d] = f, u = x => ['cm', 'm', 'km'].includes(x);
  if (t === 'forma') return d.length === 1 && Object.hasOwn(FORMAS, d[0]);
  if (t === 'rect' || t === 'triangulo') return d.length === 3 && n01(d[0]) && n01(d[1]) && u(d[2]);
  if (t === 'monedas') return d.every(x => n01(x, 500));
  if (t === 'barras') return d.length % 2 === 0 && d.every((x, i) => i % 2 ? n01(x) && x > 0 : typeof x === 'string' && /^[\p{L} ]{1,12}$/u.test(x));
  if (t === 'plano') return d.length === 4 && new Set(d).size === 4 && d.every(x => Number.isInteger(x) && x >= 0 && x < 16);
  if (d.length !== NUMERICAS[t] || !d.every(x => n01(x))) return false;
  return t === 'fraccion' ? d[1] >= 1 && d[1] <= 20 : t === 'cuadricula' ? d[0] * d[1] <= 200 && d[0] * d[1] > 0 : t === 'recta' ? d[2] >= 1 && d[2] <= 20 : true;
}
export const figura = f => figuraOk(f) ? DIB[f[0]](...f.slice(1)) : '';
