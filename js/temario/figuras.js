// Dibujos de las preguntas (relojes, formas, fracciones, gráficos…). Cada figura es una lista de datos,
// p. ej. ['reloj', 3, 30], para poder guardarla en el repaso y comprobarla al importar un progreso.
const T = 'font-family="system-ui,sans-serif" font-weight="800" fill="#1d1440"';
const svg = (w, h, x, alt) => `<svg class="figura" viewBox="0 0 ${w} ${h}" role="img" aria-label="${alt}">${x}</svg>`;
const txt = (x, y, s, size = 15, a = 'middle') => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${a}" ${T}>${s}</text>`;
const LINEA = 'stroke="#1d1440" stroke-width="3" stroke-linejoin="round"', RELLENO = 'fill="#8ecbff"';
const pol = (n, r = 55, cx = 80, cy = 65, g = -90) => [...Array(n)].map((_, i) => { const a = (g + i * 360 / n) * Math.PI / 180; return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`; }).join(' ');
const poly = p => `<polygon points="${p}" ${RELLENO} ${LINEA}/>`;
const COLS = ['#4361ee', '#ff8c42', '#06b67f', '#c13bd6', '#ff4d6d'];
const FORMAS = {
  círculo: `<circle cx="80" cy="65" r="52" ${RELLENO} ${LINEA}/>`, cuadrado: poly('32,17 128,17 128,113 32,113'), rectángulo: poly('12,32 148,32 148,98 12,98'),
  triángulo: poly('80,12 142,116 18,116'), pentágono: poly(pol(5)), hexágono: poly(pol(6)), octógono: poly(pol(8, 55, 80, 65, -67.5)), rombo: poly('80,8 125,65 80,122 35,65'), trapecio: poly('48,25 112,25 145,105 15,105'),
  cubo: poly('30,45 95,45 95,110 30,110') + poly('30,45 60,18 125,18 95,45') + poly('95,45 125,18 125,83 95,110'),
  esfera: `<circle cx="80" cy="65" r="52" ${RELLENO} ${LINEA}/><ellipse cx="80" cy="65" rx="52" ry="14" fill="none" stroke="#1d1440" stroke-width="2" stroke-dasharray="5 4"/>`,
  cilindro: `<path d="M38 28v74a42 14 0 0 0 84 0V28" ${RELLENO} ${LINEA}/><ellipse cx="80" cy="28" rx="42" ry="14" fill="#c5e4ff" ${LINEA}/>`,
  cono: `<path d="M80 10 34 102a46 14 0 0 0 92 0Z" ${RELLENO} ${LINEA}/>`,
  pirámide: poly('80,10 25,95 95,118') + poly('80,10 95,118 138,85'),
};
export const NOMBRES_FORMA = Object.keys(FORMAS);
const DIB = {
  reloj(h, m) {
    const p = (a, r) => [80 + r * Math.sin(a), 80 - r * Math.cos(a)].map(x => x.toFixed(1)), H = (h % 12 + m / 60) * Math.PI / 6, M = m * Math.PI / 30;
    const mano = (a, r, w, c) => { const [x, y] = p(a, r); return `<line x1="80" y1="80" x2="${x}" y2="${y}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`; };
    return svg(160, 160, `<circle cx="80" cy="80" r="75" fill="#fff" stroke="#4361ee" stroke-width="6"/>${[...Array(12)].map((_, i) => { const [x, y] = p((i + 1) * Math.PI / 6, 58); return txt(x, +y + 6, i + 1, 16); }).join('')}${mano(M, 50, 4, '#ff4d6d')}${mano(H, 33, 7, '#1d1440')}<circle cx="80" cy="80" r="5" fill="#1d1440"/>`, 'Reloj de agujas. La aguja corta y gruesa marca las horas; la larga y roja, los minutos');
  },
  puntos: n => svg(200, n > 10 ? 160 : 84, [...Array(Math.min(n, 20))].map((_, i) => `<circle cx="${24 + i % 5 * 38}" cy="${22 + Math.floor(i / 5) * 38}" r="14" fill="${COLS[Math.floor(i / 5) % 5]}"/>`).join(''), 'Puntos para contar'),
  forma: n => svg(160, 130, FORMAS[n], 'Figura geométrica'),
  fraccion(a, b) {
    const w = 260 / b;
    return svg(270, 70, [...Array(b)].map((_, i) => `<rect x="${(5 + i * w).toFixed(1)}" y="8" width="${w.toFixed(1)}" height="54" fill="${i < a ? '#ffb020' : '#fff'}" ${LINEA}/>`).join(''), `Barra de ${b} partes iguales con ${a} pintadas`);
  },
  rect(a, b, u) { const k = Math.min(145 / a, 108 / b), w = a * k, h = b * k; /* a escala */ return svg(220, 160, `<rect x="${110 - w / 2 - 10}" y="${(135 - h) / 2}" width="${w}" height="${h}" ${RELLENO} ${LINEA}/>${txt(100, (135 + h) / 2 + 20, `${a} ${u}`)}${txt(106 + w / 2, 72, `${b} ${u}`, 15, 'start')}`, `Rectángulo de ${a} por ${b} ${u}`); },
  triangulo(b, h, u) { const k = Math.min(140 / b, 110 / h), w = b * k, x = 95 - w / 2, y = 130 - h * k, p = x + w * 2 / 3; /* a escala */ return svg(220, 165, `<polygon points="${x},130 ${x + w},130 ${p},${y}" ${RELLENO} ${LINEA}/><line x1="${p}" y1="${y}" x2="${p}" y2="130" stroke="#ff4d6d" stroke-width="3" stroke-dasharray="6 5"/>${txt(95, 152, `${b} ${u}`)}${txt(x + w + 10, 135 - h * k / 2, `${h} ${u}`, 15, 'start').replace('fill="#1d1440"', 'fill="#c22536"')}`, `Triángulo de base ${b} y altura ${h} ${u}`); },
  cuadricula: (a, b) => svg(a * 22 + 8, b * 22 + 8, [...Array(a * b)].map((_, i) => `<rect x="${4 + i % a * 22}" y="${4 + Math.floor(i / a) * 22}" width="22" height="22" ${RELLENO} stroke="#1d1440" stroke-width="2"/>`).join(''), 'Rectángulo dividido en cuadraditos'),
  angulo(g) { const r = g * Math.PI / 180, x = 100 + 85 * Math.cos(r), y = 105 - 85 * Math.sin(r), q = 26; return svg(200, 120, `<path d="${g === 90 ? `M${100 + q} 105V${105 - q}H100` : `M${100 + q} 105A${q} ${q} 0 0 0 ${(100 + q * Math.cos(r)).toFixed(1)} ${(105 - q * Math.sin(r)).toFixed(1)}`}" fill="none" stroke="#ff4d6d" stroke-width="4"/><path d="M190 105H100L${x.toFixed(1)} ${y.toFixed(1)}" fill="none" ${LINEA} stroke-linecap="round"/>`, 'Ángulo'); },
  barras: (...d) => { const m = Math.max(...d.filter(x => typeof x === 'number')), n = d.length / 2, w = 250 / n; return svg(270, 170, [...Array(n)].map((_, i) => { const v = d[i * 2 + 1], h = v / m * 100, x = 10 + i * w; return `<rect x="${x + w * .18}" y="${135 - h}" width="${w * .64}" height="${h}" rx="4" fill="${COLS[i % 5]}"/>${txt(x + w / 2, 129 - h, v)}${txt(x + w / 2, 155, d[i * 2], 13)}`; }).join('') + '<line x1="8" y1="136" x2="262" y2="136" stroke="#1d1440" stroke-width="3"/>', 'Gráfico de barras: ' + [...Array(n)].map((_, i) => `${d[i * 2]} ${d[i * 2 + 1]}`).join(', ')); },
  recta: (a, b, n, k) => svg(300, 70, `<line x1="15" y1="30" x2="285" y2="30" stroke="#1d1440" stroke-width="3"/>${[...Array(n + 1)].map((_, i) => `<line x1="${15 + i * 270 / n}" y1="${i % n ? 24 : 18}" x2="${15 + i * 270 / n}" y2="${i % n ? 36 : 42}" stroke="#1d1440" stroke-width="2"/>`).join('')}${txt(15, 60, a)}${txt(285, 60, b)}<path d="M${15 + k * 270 / n} 26l-8 -16h16z" fill="#ff4d6d"/>`, `Recta del ${a} al ${b} dividida en ${n} partes, con una flecha en la marca ${k}`),
  // Colores y tamaños como los de verdad: la de 1 € tiene el centro plateado y la de 2 €, dorado
  monedas(...v) { const ORO = '#f2c14e', PLATA = '#dfe3e6', MM = { 0.1: 19.75, 0.2: 22.25, 0.5: 24.25, 1: 23.25, 2: 25.75 }; let x = 6; const o = v.map(c => { if (c >= 5) { const s = `<rect x="${x}" y="10" width="76" height="44" rx="5" fill="${c >= 50 ? '#ffc98a' : c >= 20 ? '#9fc5ff' : c >= 10 ? '#ffb3a0' : '#cdd5d8'}" ${LINEA}/>${txt(x + 38, 38, c + ' €', 17)}`; x += 84; return s; } const r = MM[c] || 22, cx = x + r; x += r * 2 + 8;
    return `<circle cx="${cx}" cy="32" r="${r}" fill="${c === 2 ? PLATA : ORO}" stroke="#8a6d1f" stroke-width="1.5"/>${c >= 1 ? `<circle cx="${cx}" cy="32" r="${(r * .7).toFixed(1)}" fill="${c === 2 ? ORO : PLATA}" stroke="#8a6d1f" stroke-width="1"/>` : ''}${txt(cx, 37, c < 1 ? Math.round(c * 100) + ' c' : c + ' €', 13)}`; }).join(''); return svg(x, 64, o, 'Dinero: ' + v.map(c => c < 1 ? Math.round(c * 100) + ' céntimos' : c + ' euros').join(', ')); },
  prisma(a, b, c) { const k = Math.min(165 / (a + b * .5), 115 / (c + b * .35)), w = a * k, h = c * k, dx = b * k * .5, dy = b * k * .35, x = 20, y = 12 + dy, P = (...p) => poly(p.map(([m, n]) => `${m.toFixed(1)},${n.toFixed(1)}`).join(' ')); /* a escala */
    return svg(240, 165, P([x, y], [x + w, y], [x + w, y + h], [x, y + h]) + P([x, y], [x + dx, y - dy], [x + w + dx, y - dy], [x + w, y]) + P([x + w, y], [x + w + dx, y - dy], [x + w + dx, y + h - dy], [x + w, y + h]) + txt(x + w / 2, y + h + 20, `${a} cm`) + txt(x + w + dx / 2 + 6, y + h - dy / 2 + 14, `${b} cm`, 13, 'start') + txt(x + w + dx + 6, y + h / 2 - dy, `${c} cm`, 13, 'start'), `Caja de ${a} por ${b} por ${c} centímetros`); },
  circulo: r => svg(160, 130, `<circle cx="80" cy="65" r="58" ${RELLENO} ${LINEA}/><circle cx="80" cy="65" r="4" fill="#1d1440"/><line x1="80" y1="65" x2="138" y2="65" stroke="#ff4d6d" stroke-width="3"/>${txt(108, 58, `${r} cm`, 13)}`, `Círculo de radio ${r} centímetros`),
  // Plano de cuatro por cuatro: en qué casilla (0-15) están el colegio, el parque, el museo y la farmacia
  plano(...d) { const Q = [['#ff8c42', 'Cole'], ['#06b67f', 'Parque'], ['#8a63d2', 'Museo'], ['#ff4d6d', 'Farmacia']], X = i => 30 + i % 4 * 56, Y = i => 26 + Math.floor(i / 4) * 40;
    return svg(292, 192, [...Array(16)].map((_, i) => `<rect x="${X(i)}" y="${Y(i)}" width="56" height="40" fill="#f4f8ff" stroke="#9db4d0" stroke-width="2"/>`).join('') + [...'ABCD'].map((l, i) => txt(58 + i * 56, 18, l)).join('') + [1, 2, 3, 4].map(n => txt(15, 11 + n * 40, n)).join('') + d.map((c, i) => `<rect x="${X(c) + 3}" y="${Y(c) + 3}" width="50" height="34" rx="6" fill="${Q[i][0]}" fill-opacity=".35" stroke="${Q[i][0]}" stroke-width="2"/>${txt(X(c) + 28, Y(c) + 24, Q[i][1], i === 3 ? 10.5 : 12)}`).join('') + `<path d="M273 62V34M265 43l8-10 8 10" fill="none" stroke="#c22536" stroke-width="3"/>${txt(273, 78, 'N', 14)}`, 'Plano con columnas de la A a la D y filas del 1 al 4. ' + d.map((c, i) => `${Q[i][1]} en ${'ABCD'[c % 4]}${Math.floor(c / 4) + 1}`).join(', ')); },
  // Las de 2.º (v3.35): regla con un lápiz, un mes del calendario, votos con círculos, figuras que se repiten, eje de simetría y robot en una cuadrícula
  regla: n => svg(300, 96, `<path d="M15 20h${n * 22 - 14}l14 10-14 10H15z" fill="#ffb020" ${LINEA}/><rect x="5" y="50" width="290" height="40" rx="5" fill="#fff" ${LINEA}/>${[...Array(13)].map((_, i) => `<path d="M${15 + i * 22} 50v12" stroke="#1d1440" stroke-width="2"/>${txt(15 + i * 22, 81, i, 13)}`).join('')}`, `Regla de 12 centímetros con un lápiz encima, del 0 al ${n}`),
  mes: (ini, n) => svg(268, 24 + Math.ceil((ini + n) / 7) * 25 + 6, [...'LMXJVSD'].map((d, i) => txt(26 + i * 36, 18, d, 14).replace('fill="#1d1440"', 'fill="#c22536"')).join('') + [...Array(n)].map((_, i) => { const k = ini + i, x = 26 + k % 7 * 36, y = 24 + Math.floor(k / 7) * 25; return `<rect x="${x - 17}" y="${y}" width="34" height="23" rx="4" fill="#eef5ff"/>${txt(x, y + 17, i + 1, 14)}`; }).join(''), `Calendario de un mes de ${n} días que empieza en ${['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'][ini]}`),
  pictograma: (...d) => svg(290, d.length / 2 * 36 + 6, [...Array(d.length / 2)].map((_, i) => txt(6, 27 + i * 36, d[i * 2], 15, 'start') + [...Array(d[i * 2 + 1])].map((_, k) => `<circle cx="${88 + k * 24}" cy="${22 + i * 36}" r="10" fill="${COLS[i % 5]}"/>`).join('')).join(''), 'Votos: ' + [...Array(d.length / 2)].map((_, i) => `${d[i * 2]} ${d[i * 2 + 1]}`).join(', ')),
  patron: (...d) => svg(d.length * 38 + 46, 48, d.map((f, i) => `<g transform="translate(${i * 38 + 1} 7) scale(.26)">${FORMAS[f].replace(RELLENO, `fill="${COLS[['círculo', 'cuadrado', 'triángulo'].indexOf(f)]}"`)}</g>`).join('') + txt(d.length * 38 + 24, 33, '?', 26), `Serie de figuras: ${d.join(', ')} y una que falta`),
  simetria: (f, si) => svg(160, 130, `${FORMAS[f]}<path d="M${si ? 80 : 56} 2v126" stroke="#c22536" stroke-width="4" stroke-dasharray="8 6"/>`, `${f[0].toUpperCase() + f.slice(1)} con una línea de arriba abajo ${si ? 'por el centro' : 'más cerca de la izquierda que de la derecha'}`),
  rejilla(r, ...d) { const X = k => 4 + k % 5 * 52, Y = k => 4 + Math.floor(k / 5) * 38, en = k => `columna ${k % 5 + 1}, fila ${Math.floor(k / 5) + 1}`, Q = [['#ff8c42', 'Casa'], ['#ff4d6d', 'Flor'], ['#ffd23f', 'Sol']];
    return svg(268, 160, [...Array(20)].map((_, k) => `<rect x="${X(k)}" y="${Y(k)}" width="52" height="38" fill="#f4f8ff" stroke="#9db4d0" stroke-width="2"/>`).join('') + d.map((k, i) => `<rect x="${X(k) + 3}" y="${Y(k) + 3}" width="46" height="32" rx="6" fill="${Q[i][0]}" fill-opacity=".45"/>${txt(X(k) + 26, Y(k) + 24, Q[i][1], 14)}`).join('') + `<rect x="${X(r) + 10}" y="${Y(r) + 6}" width="32" height="26" rx="6" fill="#4361ee"/><circle cx="${X(r) + 20}" cy="${Y(r) + 17}" r="4" fill="#fff"/><circle cx="${X(r) + 32}" cy="${Y(r) + 17}" r="4" fill="#fff"/>`, `Cuadrícula de 5 columnas y 4 filas. Robot en ${en(r)}. ${d.map((k, i) => `${Q[i][1]} en ${en(k)}`).join('. ')}`); },
};
const PLANAS = ['triángulo', 'cuadrado', 'círculo', 'rectángulo', 'rombo', 'pentágono'], entero = (x, a, b) => Number.isInteger(x) && x >= a && x <= b;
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
  if (t === 'regla') return d.length === 1 && entero(d[0], 1, 12);
  if (t === 'mes') return d.length === 2 && entero(d[0], 0, 6) && entero(d[1], 28, 31);
  if (t === 'pictograma') return d.length % 2 === 0 && d.length <= 8 && d.every((x, i) => i % 2 ? entero(x, 1, 8) : typeof x === 'string' && /^[\p{L} ]{1,8}$/u.test(x));
  if (t === 'patron') return d.length <= 8 && d.every(x => ['círculo', 'cuadrado', 'triángulo'].includes(x));
  if (t === 'simetria') return d.length === 2 && PLANAS.includes(d[0]) && entero(d[1], 0, 1);
  if (t === 'rejilla') return d.length === 4 && new Set(d).size === 4 && d.every(x => entero(x, 0, 19));
  if (d.length !== NUMERICAS[t] || !d.every(x => n01(x))) return false;
  return t === 'fraccion' ? d[1] >= 1 && d[1] <= 20 : t === 'cuadricula' ? d[0] * d[1] <= 200 && d[0] * d[1] > 0 : t === 'recta' ? d[2] >= 1 && d[2] <= 20 : true;
}
export const figura = f => figuraOk(f) ? DIB[f[0]](...f.slice(1)) : '';
