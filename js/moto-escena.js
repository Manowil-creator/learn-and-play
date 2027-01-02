// Dibujo del motocross: paisaje, circuito, moto con piloto y caídas. Todo es arte propio en canvas.
// La escena usa una sola escala (Z) en horizontal y vertical y el mismo groundH(x) que la física:
// lo que se pinta en el suelo está exactamente a la altura de las ruedas.
import { HB, PIT, KMH, hash, groundH, arcen, ruedas, slopeAngle, tramoEn, tramosEntre, anguloCaida, margenes, OBSTACULOS, ZONAS, MUNDOS, RAMPAS, TAMANOS, pivote, echado, perfil } from './moto.js';
import { TEMAS, FOSOS, CARTEL, RESTOS as RESTOS_M, piezas } from './moto-mundos.js';
import { aspecto } from './moto-prendas.js';
import { echa, DETRAS as COLAS, DELANTE as MORROS, LLANTA, NUEVAS } from './moto-piezas.js';
import { dondeTrampa } from './moto-jefes.js';
import { colorDe } from './moto-cascos.js';

const INK = '#2b1d3a', TAU = Math.PI * 2;
const mod = (a, n) => ((a % n) + n) % n;
const lerp = (a, b, t) => a + (b - a) * t;
const poly = (c, pts, fill, stroke, lw) => { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 2; c.lineJoin = 'round'; c.stroke(); } };
const circ = (c, x, y, r, fill) => { c.fillStyle = fill; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); };
const oval = (c, x, y, a, b, fill, rot = 0) => { c.fillStyle = fill; c.beginPath(); c.ellipse(x, y, a, b, rot, 0, TAU); c.fill(); };
const box = (c, x, y, w, h, r, fill, stroke, lw = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); } };
const line = (c, col, lw, ...p) => { c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); p.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.stroke(); };
const letrero = (c, t, x, y, size, col, borde) => { c.font = `${size}px 'Lilita One',system-ui`; c.textAlign = 'center'; c.lineJoin = 'round';
  if (borde) { c.lineWidth = size * .2; c.strokeStyle = borde; c.strokeText(t, x, y); } c.fillStyle = col; c.fillText(t, x, y); };

// ───────── Moto y piloto (mirando a la derecha; origen en el suelo, a medio camino entre las ruedas) ─────────
// Aspecto de quien se está pintando: el jugador (lo que lleva del garaje) o un rival. Se cambia con viste() antes de dibujar.
const BASE = aspecto({ modelo: 'cross', color: 'rojo', casco: 'carrera', dorsal: '7' });
let P = BASE;
export const viste = p => { P = p || BASE; };
function rueda(c, x, y, r, giro) {
  c.save(); c.translate(x, y); c.rotate(giro);
  c.fillStyle = '#17131f'; c.beginPath();               // tacos de motocross
  for (let i = 0; i < 32; i++) { const a = i / 32 * TAU, q = i % 2 ? r + (P.mej?.ruedas || 0) * .9 : r - 2.6; c.lineTo(Math.cos(a) * q, Math.sin(a) * q); }
  c.closePath(); c.fill();
  circ(c, 0, 0, r - 4, '#39323f'); c.strokeStyle = P.a; c.lineWidth = 2.4; c.beginPath(); c.arc(0, 0, r - 6.5, 0, TAU); c.stroke();
  circ(c, 0, 0, r - 7.7, '#cdd5df'); circ(c, 0, 0, r - 8.4, '#5b5566');
  if (LLANTA[P.llanta]) { LLANTA[P.llanta](c, P, r - 7.2); circ(c, 0, 0, 2.2, '#e8edf3'); c.restore(); return; }
  c.strokeStyle = '#e8edf3'; c.lineWidth = .9; c.beginPath();
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; c.moveTo(Math.cos(a) * 3, Math.sin(a) * 3); c.lineTo(Math.cos(a + .25) * (r - 7.5), Math.sin(a + .25) * (r - 7.5)); }
  c.stroke(); circ(c, 0, 0, 3.6, '#e8edf3'); circ(c, 0, 0, 1.6, INK); c.restore();
}
export function drawBike(c, giro = 0, sus = 0) {
  const M = P.mej || {}, R = (TAMANOS[P.rueda] || TAMANOS.nor).r, rw = [-HB, -22], fw = [HB, -22], b = sus * (6 + 2.4 * (M.muelles || 0));   // sus: compresión de la suspensión
  c.save(); c.translate(0, 22 - R);                       // con ruedas grandes, toda la moto va más alta
  rueda(c, rw[0], rw[1], R, giro); rueda(c, fw[0], fw[1], R, giro);
  // Basculante y cadena
  line(c, INK, 7.5, [-8, -27 + b], rw); line(c, '#c3ccd8', 4.6, [-8, -27 + b], rw);
  line(c, P.a, 1.4, [-7, -23.5 + b], [-39, -16.5]);
  // Horquilla larga e inclinada: barras y botellas
  line(c, INK, 7, fw, [23, -69 + b]); line(c, P.a, 4.2, fw, [31, -44 + b]); line(c, '#e8edf3', 4.8, [33.5, -38 + b * .5], [23, -69 + b]);
  c.save(); c.translate(0, b);
  if (M.muelles) { const n = 6, p = Array.from({ length: n + 1 }, (_, i) => [lerp(-25, -14, i / n) + (i % 2 ? 4.5 : -4.5), lerp(-27 - b * .6, -56, i / n)]); line(c, INK, 5.4 + M.muelles, ...p); line(c, '#4ee06b', 2 + M.muelles, ...p); } // amortiguador de muelle, más gordo en cada nivel
  // Escape
  c.lineCap = 'round'; c.strokeStyle = INK; c.lineWidth = 6.5; c.beginPath(); c.moveTo(12, -34); c.bezierCurveTo(24, -26, 4, -18, -6, -33); c.lineTo(-16, -44); c.stroke();
  c.strokeStyle = '#b9835a'; c.lineWidth = 3.8; c.stroke();
  line(c, INK, 10.5, [-17, -45], [-41, -53]); line(c, '#dfe5ec', 7.5, [-17, -45], [-41, -53]); line(c, '#5b5566', 7.5, [-41, -53], [-42, -53.3]);
  for (let i = 0; i < (M.turbo || 0); i++) { line(c, INK, 8, [-19 - i * 3, -37 + i * 5.5], [-43 - i * 4, -44 + i * 6]); line(c, '#ff9f1c', 5, [-19 - i * 3, -37 + i * 5.5], [-43 - i * 4, -44 + i * 6]); } // un escape más por nivel de turbo
  // Cuna del chasis y motor
  line(c, INK, 5.5, [20, -60], [15, -22], [-10, -21], [-9, -46]); line(c, '#8f99a8', 2.8, [20, -60], [15, -22], [-10, -21], [-9, -46]);
  c.save(); { const k = 1 + .17 * (M.motor || 0); c.translate(3, -21); c.scale(k, k * .96); c.translate(-3, 21); } // el motor crece con cada nivel
  box(c, -9, -38, 23, 17, 5, M.motor > 2 ? '#e63946' : M.motor ? '#8f4a5a' : '#6d6879', INK, 2); circ(c, -1, -29, 6.4, '#b8c0cc'); circ(c, -1, -29, 3, '#6d6879');
  poly(c, [[1, -38], [4, -53], [15, -51], [13, -37]], '#9aa3b1', INK, 1.8); [-42, -45.5, -49].forEach(y => line(c, '#5b5566', 1.3, [3, y], [13.5, y + 1])); c.restore();
  // Guardabarros trasero levantado, dorsal lateral, asiento largo y plano
  poly(c, [[-14, -60], [-52, -70], [-58, -67], [-34, -55], [-14, -50]], P.c, INK, 2);
  poly(c, [[-12, -61], [-33, -62], [-28, -46], [-10, -43]], '#fff', INK, 2); letrero(c, P.dorsal, -20.5, -48, P.dorsal.length > 1 ? 10 : 12, P.id === 'oro' ? INK : P.d);
  poly(c, [[-42, -69.5], [-39, -65], [4, -61], [13, -69], [9, -71], [-14, -67]], '#26202f', INK, 1.5);
  // Depósito y alerones
  poly(c, [[2, -63], [10, -73], [22, -72], [25, -62], [31, -47], [21, -40], [8, -48]], P.c, INK, 2.2);
  poly(c, [[9, -62], [23, -63], [28, -48], [21, -44]], P.a); poly(c, [[14, -61], [20, -61.5], [24, -50], [20, -48]], '#fff');
  // Guardabarros delantero alto (sin tocar la rueda), placa y manillar
  poly(c, [[20, -57], [34, -55], [57, -46], [62, -40], [52, -42.5], [30, -48], [21, -50]], P.c, INK, 2);
  poly(c, [[24, -75], [31, -73], [35, -56], [27, -56]], '#fff', INK, 2);
  line(c, INK, 4.6, [23, -70], [20, -80], [13, -82]); line(c, '#8f99a8', 2, [23, -70], [20, -80]); line(c, P.c, 5, [15, -81.5], [10, -82]);
  COLAS[P.atras]?.(c, P); (MODELO[P.modelo] || (() => {}))(c, P); MORROS[P.frente]?.(c, P);
  c.restore(); c.restore();
}
// Lo que cada modelo añade encima de la moto de cross (mismas medidas: solo cambia el aspecto)
const MODELO = { ...NUEVAS,
  retro(c) {                                             // faro redondo, depósito cromado y maletín
    circ(c, 34, -66, 9.5, INK); circ(c, 34, -66, 7.4, '#dfe5ec'); circ(c, 35, -66, 5, '#ffe58a');
    c.beginPath(); c.ellipse(13, -61, 15, 8.5, .28, 0, TAU); c.fillStyle = P.c; c.fill(); c.strokeStyle = INK; c.lineWidth = 2.2; c.stroke(); line(c, '#fff', 2.6, [4, -64], [16, -63]); oval(c, 13, -58, 5.5, 3, P.a, .28);
    box(c, -51, -86, 21, 16, 4, '#8a5a34', INK, 2); line(c, '#e2ab6c', 2, [-50, -79], [-31, -79]); box(c, -43, -81, 5, 5, 1, P.a, INK, 1);
  },
  tiburon(c) {                                           // aleta, ojo, branquias y dientes
    poly(c, [[-22, -62], [-50, -96], [-50, -68]], P.c, INK, 2.2); line(c, P.d, 2, [-44, -84], [-43, -71]);
    poly(c, [[6, -66], [20, -80], [44, -70], [66, -52], [58, -44], [34, -47], [16, -48]], P.c, INK, 2.4); poly(c, [[30, -50], [58, -46], [64, -51], [44, -56]], '#fff');
    poly(c, [[30, -52], [35, -44], [40, -51], [45, -42.5], [50, -50], [55, -42.5], [61, -50]], '#fff', INK, 1.6);
    circ(c, 37, -63, 5.4, '#fff'); circ(c, 38.6, -62.6, 2.8, INK); line(c, INK, 2, [31, -70], [42, -66.5]); [17, 21.5, 26].forEach(x => line(c, INK, 1.7, [x, -66], [x - 2, -56]));
  },
  dragon(c) {                                            // cuello, cuernos, escamas y cola
    poly(c, [[-40, -62], [-62, -72], [-74, -92], [-80, -78], [-90, -84], [-72, -62], [-52, -54]], P.c, INK, 2.2);
    [[-30, -66], [-42, -69], [-54, -72]].forEach(([x, y]) => poly(c, [[x - 6, y], [x - 5, y - 13], [x + 6, y + 1]], P.a, INK, 1.8));
    poly(c, [[26, -84], [14, -96], [33, -90]], '#fff', INK, 1.8);
    poly(c, [[8, -66], [22, -84], [40, -84], [64, -70], [66, -60], [44, -56], [30, -48], [16, -48]], P.c, INK, 2.4); line(c, INK, 2, [66, -62], [46, -65]); poly(c, [[62, -62], [59, -55], [55, -63]], '#fff', INK, 1.3); poly(c, [[52, -63.5], [49, -57], [45.5, -64.5]], '#fff', INK, 1.3);
    circ(c, 38, -75, 5.2, P.a); c.beginPath(); c.arc(38, -75, 5.2, 0, TAU); c.strokeStyle = INK; c.lineWidth = 1.7; c.stroke(); line(c, INK, 2.2, [39, -78], [39.4, -72]); circ(c, 60, -69, 1.6, INK);
    [[18, -60], [25, -55], [25, -65]].forEach(([x, y]) => { c.beginPath(); c.arc(x, y, 3.6, 0, Math.PI); c.strokeStyle = P.d; c.lineWidth = 1.8; c.stroke(); });
  },
  cohete(c) {                                            // morro, ventanilla, alerones y toberas
    poly(c, [[-34, -66], [-66, -92], [-60, -66], [-46, -58]], P.a, INK, 2.2);
    [[-52, -62], [-52, -51]].forEach(([x, y]) => { poly(c, [[x + 20, y - 5], [x, y - 7], [x, y + 6], [x + 20, y + 4]], '#cdd5df', INK, 2); poly(c, [[x, y - 7], [x - 7, y - 8.5], [x - 7, y + 7.5], [x, y + 6]], '#5b5566', INK, 1.8); });
    c.beginPath(); c.moveTo(4, -68); c.quadraticCurveTo(38, -88, 70, -55); c.quadraticCurveTo(42, -42, 14, -46); c.closePath(); c.fillStyle = '#f4f7fb'; c.fill(); c.strokeStyle = INK; c.lineWidth = 2.4; c.stroke();
    c.save(); c.clip(); poly(c, [[50, -90], [80, -90], [80, -30], [46, -30]], P.c); poly(c, [[2, -52], [80, -52], [80, -40], [2, -40]], P.c); c.restore(); circ(c, 31, -64, 7, INK); circ(c, 31, -64, 5, '#5fd0ff'); circ(c, 29.4, -66, 1.6, '#fff');
  },
  // Las motos de los jefes
  bruto(c) {                                             // parrilla con colmillos y dos escapes
    [[-56, -60], [-50, -74]].forEach(([x, y]) => { line(c, INK, 11, [x + 32, y + 14], [x, y]); line(c, '#cdd5df', 7, [x + 32, y + 14], [x, y]); circ(c, x, y, 3.4, INK); });
    poly(c, [[26, -80], [52, -72], [62, -50], [48, -38], [28, -46]], P.c, INK, 2.4); circ(c, 38, -64, 5, '#fff3b0'); [[44, -44], [54, -50]].forEach(([x, y]) => poly(c, [[x, y], [x + 22, y - 3], [x + 27, y - 19], [x + 15, y - 10], [x + 3, y - 10]], '#fff8e6', INK, 2));
  },
  glaciar(c) {                                           // carámbanos y morro de hielo
    poly(c, [[-12, -62], [-26, -92], [-32, -70], [-46, -98], [-50, -72], [-68, -88], [-58, -62], [-34, -54]], '#d8f3ff', INK, 2.2);
    poly(c, [[10, -70], [34, -84], [72, -58], [50, -44], [20, -46]], '#9fdcff', INK, 2.4); poly(c, [[16, -69], [34, -79], [52, -66], [26, -62]], '#fff'); [30, 42, 54].forEach(x => poly(c, [[x - 5, -50], [x + 5, -51], [x, -36]], '#fff', INK, 1.6));
  },
  escorpion(c) {                                         // cola con aguijón y pinzas
    [[-46, -66], [-64, -78], [-72, -98], [-64, -118], [-46, -126]].forEach(([x, y], i) => { circ(c, x, y, 11 - i, INK); circ(c, x, y, 8.6 - i, i % 2 ? P.a : '#d98b2b'); }); poly(c, [[-44, -134], [-22, -124], [-42, -118]], '#e63946', INK, 2);
    poly(c, [[6, -68], [26, -78], [54, -64], [52, -48], [18, -46]], '#d98b2b', INK, 2.4); line(c, P.a, 4, [18, -66], [42, -62]); circ(c, 42, -56, 3.4, INK);
    poly(c, [[50, -58], [72, -70], [80, -58], [68, -60], [78, -50], [60, -46]], P.a, INK, 2.2);
  },
  murcielago(c) {                                        // alas y morro con colmillos
    poly(c, [[-8, -66], [-34, -112], [-46, -90], [-66, -104], [-66, -82], [-88, -82], [-60, -58], [-30, -54]], '#4a2a7a', INK, 2.4); line(c, INK, 2, [-46, -90], [-28, -60]); line(c, INK, 2, [-66, -82], [-32, -58]);
    poly(c, [[6, -68], [24, -76], [26, -92], [38, -78], [46, -88], [50, -70], [64, -56], [48, -44], [18, -46]], P.c, INK, 2.4); circ(c, 42, -64, 5, '#ffe066'); circ(c, 43.5, -64, 2.2, INK); [46, 56].forEach(x => poly(c, [[x - 4, -52], [x + 4, -54], [x + 1, -42]], '#fff', INK, 1.5));
  },
};
// Articulación de dos segmentos (codo o rodilla) entre a y b.
function medio(a, b, l1, l2, lado) {
  const dx = b[0] - a[0], dy = b[1] - a[1], D = Math.min(Math.hypot(dx, dy) || 1, l1 + l2 - .1), k = (l1 * l1 - l2 * l2 + D * D) / (2 * D), q = Math.sqrt(Math.max(0, l1 * l1 - k * k)), u = Math.hypot(dx, dy) || 1;
  return [a[0] + dx / u * k - dy / u * q * lado, a[1] + dy / u * k + dx / u * q * lado];
}
function pierna(c, cadera, pie, tono) {
  const rod = medio(cadera, pie, 24, 25, -1);
  line(c, INK, 14.5, cadera, rod); line(c, INK, 12.5, rod, pie);
  line(c, tono ? P.q : P.p, 11.5, cadera, rod); line(c, tono ? P.q : P.p, 9.5, rod, pie);
  if (!tono) { line(c, '#fff', 2.6, [lerp(cadera[0], rod[0], .3), lerp(cadera[1], rod[1], .3)], [lerp(cadera[0], rod[0], .8), lerp(cadera[1], rod[1], .8)]); circ(c, rod[0], rod[1], 4.6, P.a); }
  const m = [lerp(rod[0], pie[0], .42), lerp(rod[1], pie[1], .42)];
  line(c, INK, 12.5, m, pie, [pie[0] + 9, pie[1] + 1]); line(c, tono ? '#d6d9e0' : '#fff', 9.2, m, pie, [pie[0] + 9, pie[1] + 1]);
  line(c, P.c, 2, [m[0] - 3, lerp(m[1], pie[1], .5)], [m[0] + 5, lerp(m[1], pie[1], .5) + 1]);
}
function brazo(c, hombro, mano, tono) {
  const codo = medio(hombro, mano, 19, 19, 1);
  line(c, INK, 11.5, hombro, codo, mano); line(c, tono ? P.d : P.c, 8.6, hombro, codo, mano);
  if (!tono) line(c, '#fff', 2.2, [lerp(hombro[0], codo[0], .3), lerp(hombro[1], codo[1], .3)], [lerp(hombro[0], codo[0], .85), lerp(hombro[1], codo[1], .85)]);
  circ(c, mano[0], mano[1], 5.4, INK); circ(c, mano[0], mano[1], 4, P.a);
}
const cinco = (c, x, y, r, col, lw = 1.4) => poly(c, Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; return [x + Math.cos(a) * q, y + Math.sin(a) * q]; }), col, INK, lw);
const oreja = (c, x, y, rot, fill, dentro) => { c.save(); c.translate(x, y); c.rotate(rot); c.beginPath(); c.ellipse(0, -13, 5.6, 16, 0, 0, TAU); c.fillStyle = fill; c.fill(); c.strokeStyle = INK; c.lineWidth = 2.2; c.stroke(); oval(c, 0, -12, 2.6, 10, dentro); c.restore(); };
const asta = (c, x, y, k) => { for (const [col, lw] of [[INK, 6.4], ['#b9835a', 3.6]]) { line(c, col, lw, [x, y], [x - 8 * k, y - 13], [x - 5 * k, y - 25]); line(c, col, lw, [x - 7 * k, y - 11], [x - 17 * k, y - 18]); } };
// Adornos del casco: detrás de la calota y delante
const DETRAS = {
  conejo(c) { oreja(c, -8, -14, -.5, '#f1f3f5', '#ffb4c2'); }, reno(c) { asta(c, -9, -13, 1); }, gato(c) { poly(c, [[-15, -6], [-16, -27], [-2, -17]], P.c, INK, 2.2); },
  cometa(c) { poly(c, [[-8, -16], [-44, -22], [-28, -11], [-50, -4], [-28, -1], [-38, 11], [-9, 10]], '#ff922b', INK, 2.2); poly(c, [[-8, -11], [-31, -14], [-22, -7], [-34, -2], [-10, 5]], '#ffe066'); },
  cresta(c) { [[-20, 2, 3.5], [-19, -10, 2.9], [-12, -19, 2.3], [-2, -23, 1.7], [8, -21, 1.2]].forEach(([x, y, a]) => { c.save(); c.translate(x * .82, y * .82); c.rotate(-a + Math.PI / 2); poly(c, [[-2, -6.5], [15, 0], [-2, 6.5]], P.a, INK, 2); c.restore(); }); },
  dino(c) { [[-17, 5, 3.3], [-17, -7, 2.8], [-9, -17, 2.1], [2, -20, 1.6]].forEach(([x, y, a]) => { c.save(); c.translate(x * .9, y * .9); c.rotate(-a + Math.PI / 2); poly(c, [[-2, -5.5], [11, 0], [-2, 5.5]], '#ffd23f', INK, 1.9); c.restore(); }); },
  // Los jefes
  jabali(c) { [[-20, 3, 3.4], [-19, -9, 2.8], [-11, -19, 2.2], [0, -22, 1.6]].forEach(([x, y, a]) => { c.save(); c.translate(x * .8, y * .8); c.rotate(-a + Math.PI / 2); poly(c, [[-2, -6], [14, 0], [-2, 6]], '#4a2f1d', INK, 1.9); c.restore(); }); poly(c, [[-12, -12], [-20, -29], [-1, -18]], '#8a5a34', INK, 2.2); },
  yeti(c) { for (let i = 0; i < 9; i++) { const a = 1.5 + i * .46; poly(c, [[Math.cos(a) * 13 - 6, Math.sin(a) * 13], [Math.cos(a + .2) * 27, Math.sin(a + .2) * 26], [Math.cos(a + .5) * 15, Math.sin(a + .5) * 15]], '#eaf7ff', INK, 1.8); } circ(c, -2, 0, 17, '#eaf7ff'); },
  faraon(c) { poly(c, [[6, -20], [-14, -21], [-27, 2], [-32, 27], [-9, 25], [-6, 6]], '#ffc62e', INK, 2.4); [[-19, -12, -7, -9], [-25, 0, -9, 3], [-29, 12, -9, 14], [-31, 22, -9, 22]].forEach(([x, y, a, b]) => line(c, '#2f6fe4', 4, [x + 2, y], [a, b])); },
  vampiro(c) { poly(c, [[-8, 10], [-30, 24], [-27, -2], [-12, 0]], '#e63946', INK, 2.2); poly(c, [[-15, -4], [-31, -25], [-4, -17]], '#4a2a7a', INK, 2.2); },
  unicornio(c) { ['#ff6fb5', '#8b45d6', '#38c6e8', '#5cd65c'].forEach((k, i) => { line(c, INK, 9.5, [-8 - i * 2, -15 + i * 6], [-21 - i, -13 + i * 7]); line(c, k, 6.6, [-8 - i * 2, -15 + i * 6], [-21 - i, -13 + i * 7]); }); },
};
const DELANTE = {
  conejo(c) { oreja(c, 1, -15, -.1, '#f1f3f5', '#ffb4c2'); }, reno(c) { asta(c, 5, -15, -1); circ(c, 19, 5, 4.6, INK); circ(c, 19, 5, 3.4, '#ff4d5e'); },
  gato(c) { poly(c, [[-3, -16], [4, -31], [11, -14]], P.c, INK, 2.2); poly(c, [[1, -18], [4.4, -25.5], [7.6, -16.5]], '#ffb4c2'); [8, 11.5].forEach(y => line(c, INK, 1.4, [16, y], [27, y - 9 + (y - 8) * 2.4])); },
  estrella(c) { cinco(c, -5, -9.5, 7.6, '#ffd23f'); }, cometa(c) { cinco(c, -4, -10, 6.6, '#ffe066'); }, dino(c) { poly(c, [[5, 6], [8, 12], [11, 6.4], [14, 11.5], [17, 5.4]], '#fff', INK, 1.2); circ(c, -5, -9, 4.4, '#fff'); circ(c, -3.8, -9, 2.2, INK); },
  unicornio(c) { poly(c, [[2, -17], [18, -40], [11, -15]], '#ffe066', INK, 2); line(c, '#d9982c', 1.6, [6, -23], [12, -20]); line(c, '#d9982c', 1.6, [10, -29], [14, -27]); },
  jabali(c) { poly(c, [[-4, -15], [4, -30], [11, -13]], '#8a5a34', INK, 2.2); poly(c, [[1, -14], [4.5, -24], [8, -13]], '#ffb4c2'); oval(c, 20, 7, 9, 7.6, INK); oval(c, 20, 7, 7.2, 5.8, '#ff9fb0'); [17.5, 22.5].forEach(x => oval(c, x, 6.4, 1.4, 2.4, INK)); poly(c, [[8, 13], [14, 14], [15, 2], [9, 6]], '#fff8e6', INK, 1.8); },
  yeti(c) { [[-9, -17, -1], [7, -17, 1]].forEach(([x, y, k]) => poly(c, [[x - 4, y + 3], [x + 5 * k, y - 15], [x + 4, y + 3]], '#8a94a8', INK, 2)); poly(c, [[-12, -10], [-8, -20], [-3, -14], [2, -22], [6, -14], [12, -18], [13, -8]], '#eaf7ff', INK, 1.8); poly(c, [[2, 7], [18, 6], [17, 14], [13, 9], [10, 15], [7, 9], [4, 15]], '#fff', INK, 1.5); },
  faraon(c) { poly(c, [[-13, -13], [14, -14], [16, -7], [-14, -5]], '#ffc62e', INK, 2.2); line(c, INK, 7, [13, -11], [19, -20], [14, -28]); line(c, '#38c26a', 4, [13, -11], [19, -20], [14, -28]); circ(c, 15, -28, 4.4, INK); circ(c, 15, -28, 3, '#38c26a'); line(c, '#e63946', 1.6, [18, -28], [23, -27]); line(c, INK, 2.2, [1, -2], [-6, 3]); poly(c, [[9, 14], [15, 14], [14, 27], [10, 26]], '#2f6fe4', INK, 1.8); },
  vampiro(c) { poly(c, [[-4, -16], [8, -34], [13, -12]], '#4a2a7a', INK, 2.2); poly(c, [[1, -16], [7.4, -27], [10, -13]], '#ff8fc7'); poly(c, [[-14, -12], [-2, -20], [15, -9], [2, -11]], '#26202f'); [[7, 6.5], [13.5, 6]].forEach(([x, y]) => poly(c, [[x - 2.6, y], [x + 2.6, y], [x, y + 8]], '#fff', INK, 1.3)); },
  corona(c) { poly(c, [[-14, -13], [-19, -32], [-9, -24], [-3, -37], [4, -24], [14, -31], [11, -14]], '#ffc62e', INK, 2.2); circ(c, -3, -21, 2.8, '#ff4d5e'); circ(c, -11, -19.5, 1.9, '#5fd0ff'); circ(c, 6, -19.5, 1.9, '#5fd0ff'); },
};
// Un casco diseñado por un niño (moto-cascos.js): sus colores, un dibujo, un adorno y un texto corto
const PEGA = {
  estrella: (c, k) => cinco(c, 0, 0, 7, k), rayo: (c, k) => poly(c, [[2, -8], [-5, 1.5], [-.5, 1.5], [-3, 8], [5, -2], [.8, -2]], k, INK, 1.3),
  corazon(c, k) { c.beginPath(); c.moveTo(0, 6.5); c.bezierCurveTo(-11, -1, -5, -8, 0, -3); c.bezierCurveTo(5, -8, 11, -1, 0, 6.5); c.fillStyle = k; c.fill(); c.strokeStyle = INK; c.lineWidth = 1.3; c.stroke(); },
  flor(c, k) { for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; circ(c, Math.cos(a) * 4, Math.sin(a) * 4, 3.9, INK); } for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; circ(c, Math.cos(a) * 4, Math.sin(a) * 4, 2.9, k); } circ(c, 0, 0, 2.5, '#ffe066'); },
  huella(c, k) { for (const [x, y, a, b] of [[0, 3, 4.6, 3.8], [-5, -1.5, 1.9, 2.5], [-1.8, -5, 1.9, 2.6], [2.2, -5, 1.9, 2.6], [5.2, -1.5, 1.9, 2.5]]) { oval(c, x, y, a + .9, b + .9, INK); oval(c, x, y, a, b, k); } },
  llama(c) { poly(c, [[-5, 6], [-7, -1], [-3.5, 1], [-2, -8], [2, -3], [4, -6], [6.5, 1], [4, 6]], '#ff5d2c', INK, 1.3); poly(c, [[-2.5, 6], [-2.5, 1], [0, -3], [2.5, 2], [2, 6]], '#ffe066'); },
  calavera(c) { circ(c, 0, -1.5, 6.6, INK); circ(c, 0, -1.5, 5.5, '#fff'); box(c, -3.4, 2, 6.8, 5, 1.4, '#fff', INK, 1); circ(c, -2.2, -1.6, 1.7, INK); circ(c, 2.2, -1.6, 1.7, INK); line(c, INK, .8, [0, 3.6], [0, 6.4]); },
};
const ALA = (c, x, y, k, e, rot) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(e, e); for (const [lw, col] of [[3.6, INK], [0, k]]) for (const [a, b, r, s] of [[-9, -4, 11, .25], [-8, 1, 9, -.05], [-6, 5, 7, -.35]]) { c.beginPath(); c.ellipse(a, b, r, 4, s, 0, TAU); if (lw) { c.strokeStyle = col; c.lineWidth = lw; c.stroke(); } c.fillStyle = col; c.fill(); } c.restore(); };
const ATRAS_MIO = {
  orejas(c, a) { poly(c, [[-15, -6], [-16, -27], [-2, -17]], a, INK, 2.2); }, alas(c) { ALA(c, 2, -14, '#dbe9ff', .9, .75); },
  cresta(c, a, b) { [[-20, 2, 3.5], [-19, -10, 2.9], [-12, -19, 2.3], [-2, -23, 1.7], [8, -21, 1.2]].forEach(([x, y, r]) => { c.save(); c.translate(x * .82, y * .82); c.rotate(-r + Math.PI / 2); poly(c, [[-2, -6.5], [15, 0], [-2, 6.5]], b, INK, 2); c.restore(); }); },
  cuernos(c) { poly(c, [[-13, -10], [-25, -17], [-24, -32], [-17, -22], [-6, -17]], '#fff3d6', INK, 2); },
  antena(c, a, b) { line(c, INK, 3.4, [-8, -16], [-16, -33]); circ(c, -16, -34, 5.2, INK); circ(c, -16, -34, 3.7, b); },
};
const DELANTE_MIO = {
  orejas(c, a) { poly(c, [[-3, -16], [4, -31], [11, -14]], a, INK, 2.2); poly(c, [[1, -18], [4.4, -25.5], [7.6, -16.5]], '#ffb4c2'); }, alas(c) { ALA(c, -11, -3, '#fff', 1.15, .5); }, corona: c => DELANTE.corona(c),
  cuernos(c) { poly(c, [[3, -16], [14, -19], [20, -32], [22, -18], [12, -12]], '#fff3d6', INK, 2); },
  antena(c, a, b) { line(c, INK, 3.4, [4, -17], [9, -35]); circ(c, 9, -36, 5.2, INK); circ(c, 9, -36, 3.7, b); },
};
function cascoMio(c, D) {
  const a = colorDe(D.f), b = colorDe(D.g), claro = ['blanco', 'amarillo', 'menta'].includes(D.f); ATRAS_MIO[D.a]?.(c, a, b);
  poly(c, [[2, -16], [25, -17], [27, -12.5], [12, -8]], b, INK, 2);
  c.beginPath(); c.moveTo(-14, 5); c.bezierCurveTo(-19, -20, 13, -23, 15, -6); c.lineTo(17.5, 4); c.quadraticCurveTo(19, 13, 11, 14.5); c.lineTo(1, 15); c.quadraticCurveTo(-11, 14, -14, 5); c.closePath();
  c.fillStyle = a; c.fill(); c.strokeStyle = INK; c.lineWidth = 2.2; c.stroke();
  c.save(); c.clip(); poly(c, [[-20, 9], [22, 8], [22, 20], [-20, 20]], b); c.restore();
  poly(c, [[0, -9.5], [15, -9], [17.5, 2], [2, 4]], '#26202f', INK, 1.4); poly(c, [[3, -7], [14, -6.8], [15.6, .4], [4.4, 1.8]], '#5fd0ff'); line(c, '#fff', 1.8, [6.5, -4.6], [10.5, -4.4]);
  line(c, INK, 1.5, [9, 8], [16, 7.4]); line(c, INK, 1.5, [9.5, 11], [15, 10.6]);
  if (D.d) { c.save(); c.translate(-6, 1.5); c.scale(.98, .98); PEGA[D.d]?.(c, D.g === D.f ? claro ? '#e63946' : '#fff' : b); c.restore(); }
  DELANTE_MIO[D.a]?.(c, a, b);
}
// El texto va en un cartel encima del casco: dentro no se leería
function rotulo(c, t, corre) { c.font = "11px 'Lilita One',system-ui"; const w = Math.max(20, c.measureText(t).width + 9); c.save(); c.translate(corre ? -15 - w / 2 : 1, corre ? P.dis.a === 'alas' ? 13 : 4 : 21); c.rotate(corre ? .08 : -.05); // al correr va detrás, como una banderola: delante lo taparían los brazos
  box(c, -w / 2, -7.5, w, 15, 4, '#fff', INK, 2); letrero(c, t, 0, 4, 11, INK); c.restore(); }
export function casco(c, x, y, rot, corre = false) {
  if (P.casco === 'propio' && P.dis) { c.save(); c.translate(x, y); c.rotate(rot); if (P.dis.t && corre) rotulo(c, P.dis.t, true); cascoMio(c, P.dis); if (P.dis.t && !corre) rotulo(c, P.dis.t); c.restore(); return; }
  c.save(); c.translate(x, y); c.rotate(rot); DETRAS[P.casco]?.(c);
  poly(c, [[2, -16], [25, -17], [27, -12.5], [12, -8]], P.a, INK, 2);                  // visera
  c.beginPath(); c.moveTo(-14, 5); c.bezierCurveTo(-19, -20, 13, -23, 15, -6); c.lineTo(17.5, 4); c.quadraticCurveTo(19, 13, 11, 14.5); c.lineTo(1, 15); c.quadraticCurveTo(-11, 14, -14, 5); c.closePath();
  c.fillStyle = '#fff'; c.fill(); c.strokeStyle = INK; c.lineWidth = 2.2; c.stroke();
  c.save(); c.clip(); poly(c, [[-20, -22], [-2, -22], [-12, 0], [-22, 4]], P.c); poly(c, [[-1, -22], [4, -22], [-7, 2], [-13, 2]], P.a); c.restore();
  poly(c, [[0, -9.5], [15, -9], [17.5, 2], [2, 4]], '#26202f', INK, 1.4); poly(c, [[3, -7], [14, -6.8], [15.6, .4], [4.4, 1.8]], '#5fd0ff'); line(c, '#fff', 1.8, [6.5, -4.6], [10.5, -4.4]);
  line(c, '#26202f', 3.4, [-13, -2], [4, -3]); line(c, INK, 1.5, [9, 8], [16, 7.4]); line(c, INK, 1.5, [9.5, 11], [15, 10.6]); DELANTE[P.casco]?.(c);
  c.restore();
}
function cuerpo(c, cadera, hombro) {
  line(c, INK, 21.5, cadera, hombro); line(c, P.c, 18, cadera, hombro);
  const a = Math.atan2(hombro[1] - cadera[1], hombro[0] - cadera[0]);
  c.save(); c.translate(lerp(cadera[0], hombro[0], .62), lerp(cadera[1], hombro[1], .62)); c.rotate(a + Math.PI / 2);
  box(c, -8.5, -8, 17, 17, 4, '#fff', INK, 1.4); letrero(c, P.dorsal, 0, 5.5, P.dorsal.length > 1 ? 11.5 : 14, P.d); c.restore();
  line(c, '#26202f', 3, [cadera[0] - 6, cadera[1] - 4], [cadera[0] + 7, cadera[1] - 1]);
}
// p: {de: de pie 0..1, atras: cuerpo hacia atrás -1..1, sus}
// truco: { id, p } mientras hace uno en el aire (p va de 0, sentado, a 1, estirado del todo)
export function drawRiderOn(c, p = {}) { c.save(); c.translate(0, 22 - (TAMANOS[P.rueda] || TAMANOS.nor).r); piloto(c, p); c.restore(); }
function piloto(c, p) {
  const de = p.de || 0, at = p.atras || 0, b = (p.sus || 0) * (6 + 2.4 * (P.mej?.muelles || 0)), q = p.truco ? p.truco.p * p.truco.p * (3 - 2 * p.truco.p) : 0, id = q ? p.truco.id : '', va = (a, z) => [lerp(a[0], z[0], q), lerp(a[1], z[1], q)];
  let pie = [-4, -29 + b], pie2 = pie, mano = [12, -83 + b], mano2 = [mano[0] + 3, mano[1]], giro = at * -.12 + de * .06;
  let cad = [-15 - at * 12 - de * 3, -73 - de * 13 + b * 1.6], hom = [lerp(3, 1, de) - at * 11, -106 - de * 7 + b * 2 + Math.abs(at) * 2];
  if (id === 'volador') { cad = va(cad, [-56, -108]); hom = va(hom, [-21, -101]); pie = va(pie, [-103, -112]); pie2 = va(pie2, [-101, -99]); giro -= q * .1; }
  else if (id === 'manos') { cad = va(cad, [-19, -84]); hom = va(hom, [-14, -121]); mano = va(mano, [8, -150]); mano2 = va(mano2, [-37, -149]); giro -= q * .25; }
  else if (id === 'pies') { cad = va(cad, [-20, -90]); hom = va(hom, [-4, -118]); pie = va(pie, [25, -76]); pie2 = va(pie2, [-64, -73]); }
  else if (id === 'saludo') { cad = va(cad, [-16, -98]); hom = va(hom, [-8, -132]); mano = va(mano, [26, -166 + Math.sin(performance.now() / 70) * 7]); mano2 = va(mano2, [-42, -152]); giro -= q * .1; }
  let cab = [hom[0] + 8, hom[1] - 17];
  if (id === 'pino') { cad = va(cad, [2, -158]); hom = va(hom, [8, -119]); pie = va(pie, [12, -207]); pie2 = va(pie2, [-22, -199]); cab = va([cab[0], cab[1]], [28, -112]); giro += q * .5; }
  brazo(c, [hom[0] + 2, hom[1] + 5], mano2, true); if (q) pierna(c, cad, pie2, true);
  pierna(c, cad, pie, false); cuerpo(c, cad, hom);
  casco(c, cab[0], cab[1], giro, true); brazo(c, [hom[0], hom[1] + 5], mano, false);
}
// Piloto suelto en una caída (origen en el centro del cuerpo).
export function drawRiderFall(c, t, quieto) {
  const k = quieto ? 0 : Math.sin(t * 16) * 9;
  brazo(c, [2, -14], [25, -30 + k], true); pierna(c, [0, 14], [-20 - k * .5, 46], true); pierna(c, [0, 14], [18 + k * .5, 47], false);
  cuerpo(c, [0, 14], [1, -17]); casco(c, 5, -35, -.1, true); brazo(c, [0, -14], [-26, -28 - k], false);
}

// ───────── Decorado ─────────
const PIEL = ['#ffd9b8', '#f2b98a', '#c98a5a', '#8a5a3a'], ROPA = ['#ff5964', '#ffc93c', '#35a7ff', '#5cd65c', '#b57bff', '#ff8fc7', '#ffffff'], PELO = ['#4a2f1d', '#201821', '#d9a441', '#a4502a'];
function persona(c, x, y, n, brazos) {                  // público: 34 de alto
  const h = k => hash(n * 17 + k), ropa = ROPA[Math.floor(h(1) * 7)], piel = PIEL[Math.floor(h(2) * 4)];
  c.save(); c.translate(x, y); c.scale(.92 + h(3) * .2, .92 + h(3) * .2);
  line(c, '#3a4a78', 4, [-2.6, 0], [-2.6, -11]); line(c, '#3a4a78', 4, [2.6, 0], [2.6, -11]);
  const up = brazos ? -31 : -15;
  line(c, piel, 3, [-5, -20], [-10, brazos ? -26 : -17], [-9 - (brazos ? 1 : -2), up]); line(c, piel, 3, [5, -20], [10, brazos ? -26 : -17], [9 + (brazos ? 1 : -2), up]);
  box(c, -6.5, -24, 13, 14, 4, ropa);
  circ(c, 0, -29.5, 6, piel); c.fillStyle = h(4) < .4 ? ROPA[Math.floor(h(5) * 6)] : PELO[Math.floor(h(5) * 4)]; c.beginPath(); c.arc(0, -30.5, 6.4, Math.PI, TAU); c.fill();
  if (h(4) < .4) c.fillRect(0, -31.6, 9.5, 2);
  circ(c, -2, -28.6, .9, INK); circ(c, 2.4, -28.6, .9, INK); c.strokeStyle = INK; c.lineWidth = .9; c.beginPath(); c.arc(.2, -27.4, 2.2, .2, Math.PI - .2); c.stroke();
  if (brazos && h(6) < .35) { line(c, '#6b4a2f', 1.4, [10, -31], [11, -44]); poly(c, [[11, -44], [24, -41], [11, -36]], ROPA[Math.floor(h(7) * 6)]); }
  c.restore();
}
function copa(c, x, y, r, col, luz) { circ(c, x, y, r, col); circ(c, x - r * .8, y + r * .35, r * .72, col); circ(c, x + r * .8, y + r * .35, r * .74, col); circ(c, x - r * .25, y - r * .3, r * .52, luz); circ(c, x - r * .85, y + r * .1, r * .32, luz); }
const DECOR = {
  roble: { w: 130, h: 170, d(c) { poly(c, [[-9, 0], [-6, -70], [7, -70], [11, 0]], '#7a4b2a'); line(c, '#7a4b2a', 6, [0, -55], [-22, -88]); copa(c, 0, -112, 40, '#3d9a4a', '#62bf5f'); } },
  pino: { w: 100, h: 200, d(c) { box(c, -6, -34, 12, 34, 2, '#6d4327'); [[46, -24, 66], [38, -68, 60], [28, -110, 56], [18, -148, 46]].forEach(([w, y, h], i) => { poly(c, [[-w, y], [0, y - h], [w, y]], ['#21704a', '#27805a', '#2f9165', '#3ba676'][i]); poly(c, [[-w, y], [0, y - h], [-w * .25, y]], 'rgba(255,255,255,.12)'); }); } },
  otono: { w: 120, h: 150, d(c) { poly(c, [[-7, 0], [-5, -60], [6, -60], [9, 0]], '#7a4b2a'); copa(c, 0, -95, 34, '#e8893a', '#ffb454'); } },
  arbusto: { w: 90, h: 50, d(c) { copa(c, 0, -20, 22, '#4aa84f', '#74cc68'); oval(c, 0, -6, 38, 9, '#4aa84f'); [[-18, -22], [8, -30], [22, -14]].forEach(p => circ(c, p[0], p[1], 3.4, '#ff8fc7')); } },
  flores: { w: 80, h: 34, d(c) { for (let i = 0; i < 9; i++) { const x = -34 + i * 8.5, h = 12 + hash(i + 5) * 12; line(c, '#3d9a4a', 2, [x, 0], [x + 1, -h]); for (let k = 0; k < 5; k++) circ(c, x + 1 + Math.cos(k * 1.256) * 3.4, -h + Math.sin(k * 1.256) * 3.4, 2.4, ['#fff', '#ff8fc7', '#ffc93c'][i % 3]); circ(c, x + 1, -h, 2, '#e8893a'); } } },
  grada: { w: 330, h: 210, f: 2, d(c, f) {
    poly(c, [[-150, 0], [-150, -40], [-120, -138], [150, -138], [150, 0]], '#5a6b8c'); for (let i = 0; i < 4; i++) box(c, -150 + i * 9, -36 - i * 30, 300 - i * 9, 9, 2, '#c5cede');
    for (let i = 3; i >= 0; i--) for (let k = 0; k < 12; k++) persona(c, -134 + i * 9 + k * 23.5 - i * k * .7, -36 - i * 30, i * 31 + k, (k + i + f) % 2);
    box(c, -156, -40, 312, 40, 4, '#e63946', INK, 2); for (let i = 0; i < 8; i++) box(c, -152 + i * 39, -36, 19, 32, 2, '#fff'); box(c, -88, -34, 176, 28, 6, '#2b1d3a'); letrero(c, '¡VAMOS, CAMPEONES!', 0, -14, 17, '#ffc93c');
    line(c, '#8b97ad', 5, [-140, -130], [-140, -186]); line(c, '#8b97ad', 5, [140, -130], [140, -186]);
    for (let i = 0; i < 10; i++) poly(c, [[-160 + i * 32, -184], [-150 + i * 30, -206], [-120 + i * 30, -206], [-128 + i * 32, -184]], i % 2 ? '#fff' : '#35a7ff'); } },
  gente: { w: 210, h: 66, f: 2, d(c, f) { for (let k = 0; k < 8; k++) persona(c, -84 + k * 24, -4 - (k % 2) * 4, 200 + k, (k + f) % 2); for (let k = 0; k < 6; k++) line(c, '#8b97ad', 3, [-95 + k * 38, 0], [-95 + k * 38, -16]); box(c, -98, -18, 196, 10, 3, '#ffc93c'); for (let k = 0; k < 7; k++) poly(c, [[-94 + k * 28, -8], [-84 + k * 28, -18], [-74 + k * 28, -18], [-84 + k * 28, -8]], INK); } },
  gente2: { w: 210, h: 76, f: 2, d(c, f) { for (let k = 0; k < 7; k++) persona(c, -80 + k * 27, -4 - (k % 3) * 3, 300 + k, (k + f + 1) % 2); line(c, '#6b4a2f', 2.6, [-50, -36], [-50, -52]); line(c, '#6b4a2f', 2.6, [50, -36], [50, -52]); box(c, -62, -72 + f * 2, 124, 24, 4, '#fff', '#35a7ff', 3); letrero(c, '¡DALE GAS!', 0, -54 + f * 2, 17, '#e63946'); } },
  carpa: { w: 170, h: 130, d(c) { line(c, '#8b97ad', 5, [-66, 0], [-66, -64]); line(c, '#8b97ad', 5, [66, 0], [66, -64]); box(c, -50, -30, 100, 30, 3, '#b9835a', INK, 2); box(c, -40, -44, 18, 14, 3, '#5cd65c'); box(c, -8, -48, 14, 18, 3, '#ffc93c'); circ(c, 28, -38, 8, '#ff5964');
    for (let i = 0; i < 6; i++) poly(c, [[-78 + i * 26, -62], [-14 + i * 5, -118], [-9 + i * 5, -118], [-52 + i * 26, -62]], i % 2 ? '#fff' : '#ff8a3d'); for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? '#fff' : '#ff8a3d'; c.beginPath(); c.arc(-65 + i * 26, -62, 13, 0, Math.PI); c.fill(); } poly(c, [[0, -118], [0, -130], [16, -124]], '#e63946'); } },
  banderas: { w: 150, h: 110, f: 2, d(c, f) { [['#ff5964', -52], ['#ffc93c', 0], ['#35a7ff', 52]].forEach(([col, x], i) => { line(c, '#e8edf3', 4, [x, 0], [x, -100]); const w = (f + i) % 2 ? 5 : -4; c.fillStyle = col; c.beginPath(); c.moveTo(x + 2, -100); c.quadraticCurveTo(x + 14, -100 + w, x + 30, -94); c.lineTo(x + 26, -52); c.quadraticCurveTo(x + 14, -48 + w, x + 2, -40); c.fill(); }); } },
  valla: { w: 170, h: 90, d(c) { line(c, '#6d4327', 7, [-62, 0], [-62, -40]); line(c, '#6d4327', 7, [62, 0], [62, -40]); box(c, -80, -84, 160, 48, 6, '#2f6fe4', '#fff', 4); letrero(c, 'MOTOCROSS', 0, -52, 25, '#ffc93c', INK); } },
  casa: { w: 170, h: 140, d(c) { box(c, -56, -70, 112, 70, 2, '#f7e3c0'); poly(c, [[-70, -66], [-42, -112], [42, -112], [70, -66]], '#c8553d'); box(c, 22, -126, 14, 30, 2, '#a4502a'); box(c, -12, -44, 26, 44, 3, '#8a5a3a'); [-42, 28].forEach(x => { box(c, x, -50, 20, 20, 3, '#9ddcf5', '#fff', 3); }); } },
  molino: { w: 150, h: 200, f: 4, d(c, f) { poly(c, [[-26, 0], [-17, -112], [17, -112], [26, 0]], '#fbf4e4'); poly(c, [[-22, -110], [0, -140], [22, -110]], '#c8553d'); box(c, -9, -30, 18, 30, 8, '#8a5a3a'); box(c, -6, -80, 12, 14, 3, '#5b8fb9'); c.save(); c.translate(0, -112); c.rotate(f * Math.PI / 8); for (let i = 0; i < 4; i++) { c.rotate(Math.PI / 2); line(c, '#6d4327', 4, [0, 0], [0, -66]); box(c, 1, -64, 15, 46, 1, 'rgba(255,255,255,.95)', '#c5a27a', 1.5); } circ(c, 0, 0, 6, '#6d4327'); c.restore(); } },
  roca: { w: 90, h: 46, d(c) { poly(c, [[-38, 0], [-30, -24], [-8, -38], [16, -32], [34, -14], [38, 0]], '#98a0ac'); poly(c, [[-30, -24], [-8, -38], [16, -32], [-4, -18]], '#bcc4ce'); oval(c, 0, 0, 42, 5, '#4aa84f'); } },
  fotografo: { w: 60, h: 50, f: 2, d(c, f) { persona(c, 0, 0, 77, 0); box(c, 6, -34, 12, 9, 2, INK); circ(c, 19, -29.5, 4, '#5b5566'); if (f) { c.globalAlpha = .8; circ(c, 22, -30, 8, '#fff'); c.globalAlpha = 1; } } },
};
const OBST = {
  piedras: { w: 100, h: 66, d(c, k) { if (k % 2) c.scale(-1, 1); poly(c, [[-39, 2], [-34, -26], [-16, -46], [6, -42], [16, -20], [16, 2]], '#8b93a1', INK, 3); poly(c, [[-34, -26], [-16, -46], [6, -42], [-8, -26]], '#c1c8d2'); poly(c, [[-4, 2], [2, -22], [18, -32], [34, -20], [39, 2]], '#737b8a', INK, 3); poly(c, [[2, -22], [18, -32], [34, -20], [18, -15]], '#aab2be'); line(c, 'rgba(43,29,58,.35)', 2, [-20, -20], [-14, -8]); oval(c, -26, 0, 10, 4, '#4aa84f'); } },
  troncos: { w: 124, h: 76, d(c) { [[-32, -16], [0, -16], [32, -16], [-16, -43], [16, -43]].forEach(([x, y]) => { circ(c, x, y, 17.5, INK); circ(c, x, y, 15.5, '#7a4b2a'); circ(c, x, y, 12.4, '#e9c79a'); c.strokeStyle = '#b9835a'; c.lineWidth = 1.8; [8.5, 4.5].forEach(r => { c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); }); circ(c, x, y, 1.6, '#7a4b2a'); }); line(c, '#7a4b2a', 6, [-52, 0], [-49, -22]); line(c, '#7a4b2a', 6, [52, 0], [49, -22]); } },
  barrera: { w: 84, h: 72, d(c) { line(c, INK, 8, [-24, 0], [-24, -52]); line(c, INK, 8, [24, 0], [24, -52]); line(c, '#e8edf3', 4.5, [-24, 0], [-24, -52]); line(c, '#e8edf3', 4.5, [24, 0], [24, -52]);
    [-52, -28].forEach(y => { c.save(); c.beginPath(); c.roundRect(-34, y, 68, 17, 4); c.fillStyle = '#fff'; c.fill(); c.clip(); for (let i = -1; i < 5; i++) poly(c, [[-34 + i * 18, y + 17], [-25 + i * 18, y], [-16 + i * 18, y], [-25 + i * 18, y + 17]], '#e63946'); c.restore(); box(c, -34, y, 68, 17, 4, null, INK, 2.6); });
    circ(c, -24, -57, 6, '#ff8a3d'); circ(c, 24, -57, 6, '#ff8a3d'); } },
  neumaticos: { w: 100, h: 74, d(c) { [[-22, 0], [22, 0], [-22, -15], [22, -15], [-22, -30], [22, -30], [0, -45]].forEach(([x, y], i) => { box(c, x - 21, y - 15, 42, 15, 7, i % 2 ? '#3d3648' : '#2a2433', INK, 2); line(c, '#6b6478', 1.6, [x - 13, y - 7.5], [x + 13, y - 7.5]); }); box(c, -21, -45, 42, 15, 7, '#fff', INK, 2); } },
  barriles: { w: 110, h: 78, d(c) { [[-23, '#e63946'], [23, '#2f6fe4']].forEach(([x, col]) => { box(c, x - 20, -58, 40, 58, 6, col, INK, 2.8); c.fillStyle = 'rgba(255,255,255,.28)'; c.fillRect(x - 13, -55, 7, 52); [-42, -20].forEach(y => line(c, INK, 2.6, [x - 20, y], [x + 20, y])); poly(c, [[x, -38], [x + 9, -24], [x - 9, -24]], '#ffc93c', INK, 1.6); }); } },
  paja: { w: 116, h: 70, d(c) { [[-47, -28, 46], [1, -28, 46], [-24, -55, 48]].forEach(([x, y, w]) => { box(c, x, y, w, 28, 5, '#efc04e', INK, 2.6); for (let i = 0; i < 6; i++) line(c, '#c9942c', 1.6, [x + 6 + i * 7, y + 6 + (i % 3) * 5], [x + 11 + i * 6, y + 9 + (i % 3) * 5]); line(c, '#e63946', 2.6, [x + w * .3, y + 1], [x + w * .3, y + 27]); line(c, '#e63946', 2.6, [x + w * .7, y + 1], [x + w * .7, y + 27]); }); } },
  coche: { w: 190, h: 82, d(c) { poly(c, [[-82, -14], [-80, -38], [-46, -42], [-30, -66], [26, -66], [46, -42], [78, -36], [84, -14]], '#4fb3a5', INK, 3); poly(c, [[-40, -42], [-26, -60], [-4, -60], [-4, -42]], '#c9eef7', INK, 2); poly(c, [[4, -42], [4, -60], [22, -60], [37, -42]], '#c9eef7', INK, 2); line(c, INK, 1.6, [10, -58], [18, -50], [13, -46]); poly(c, [[-70, -36], [-50, -39], [-54, -28]], '#b9703f'); poly(c, [[44, -20], [70, -24], [62, -14]], '#b9703f'); circ(c, 77, -28, 5, '#ffe58a'); box(c, -88, -18, 176, 8, 3, '#d6d9e0', INK, 2); [-50, 50].forEach(x => { circ(c, x, -13, 15, INK); circ(c, x, -13, 7, '#b8c0cc'); }); } },
};
const NOMBRE = { piedras: 'PIEDRAS', troncos: 'TRONCOS', barrera: 'BARRERA', neumaticos: 'RUEDAS', barriles: 'BARRILES', paja: 'PAJA', coche: 'COCHE', agua: 'AGUA', barro: 'BARRO', ...CARTEL };

const ZONA = { cuesta: ['CUESTA', '¡ADELANTE!'], barro: ['BARRO', '¡CABALLITO!'], baches: ['BACHES', '¡SUELTA GAS!'], hielo: ['HIELO', '¡SUELTA GAS!'], dunas: ['DUNAS', '¡ADELANTE!'], balancin: ['TRONCO', '¡POR TURNOS!'] };
// Los otros mundos ponen sus piezas junto a las del valle
{ const M = piezas({ poly, circ, oval, box, line, letrero, INK }); Object.assign(DECOR, M.DECOR); Object.assign(OBST, M.OBST); }

export function makeScene() {
  let Z = 1, W = 0, H = 0, camY = null, T = 0, gx = 0, C = TEMAS[0];
  const yo = { s: null, giro: 0, pose: { de: 0, atras: 0 }, piel: null }, cache = new Map(), parts = [];
  let px = 0, baseY = 0, camX = 0;
  const X = x => px + (x - camX) * Z, Y = y => baseY - (y - camY) * Z;
  const lienzo = (w, h) => { const k = document.createElement('canvas'); k.width = Math.max(1, Math.ceil(w)); k.height = Math.max(1, Math.ceil(h)); return k; };
  // Sprites: cada dibujo se pinta una vez por tamaño y luego solo se copia (fluido en móviles modestos).
  function sprite(c, tabla, id, x, y, f = 0, esc = 1, flip = false) {
    const D = tabla[id], z = Z * esc, key = `${id}|${f}|${esc}`;
    let k = cache.get(key);
    if (!k) { k = lienzo((D.w + 12) * z, (D.h + 18) * z); const q = k.getContext('2d'); q.scale(z, z); q.translate((D.w + 12) / 2, D.h + 8); D.d(q, f); cache.set(key, k); }
    const w = (D.w + 12) * z, h = (D.h + 18) * z;
    if (x + w / 2 < 0 || x - w / 2 > W) return;
    if (flip) { c.save(); c.translate(x, 0); c.scale(-1, 1); c.drawImage(k, -w / 2, y - (D.h + 8) * z); c.restore(); } else c.drawImage(k, x - w / 2, y - (D.h + 8) * z);
  }
  // Capas lejanas: una tira que se repite, desplazada más despacio cuanto más lejos.
  function capa(c, id, wU, hU, parallax, yBase, dibuja) {
    let k = cache.get(id); const w = Math.ceil(wU * Z);
    if (!k) { k = lienzo(w, hU * Z); const q = k.getContext('2d'); q.scale(w / wU, Z); dibuja(q, wU, hU); cache.set(id, k); }
    for (let x = -mod(camX * parallax * Z, w); x < W; x += w) c.drawImage(k, Math.round(x), Math.round(yBase - hU * Z));
  }
  const onda = (x, w, n, a, f = 0) => Math.sin(x / w * TAU * n + f) * a;
  function lejanas(c, w, h) {                           // montañas nevadas; en el desierto, mesetas y pirámides
    const [m1, m2, m3, m4] = C.monte, noche = C.id === 'noche';
    if (C.id === 'desierto') {
      for (const [n, alto, col, sombra, off] of [[6, 175, m1, m2, .5], [5, 125, m3, m4, 0]]) for (let i = -1; i <= n; i++) { const j = mod(i, n), x = (i + off + .5) * w / n, a = alto * (.7 + hash(j * 3 + n) * .5), s = w / n * (.26 + hash(j + n * 7) * .14);
        poly(c, [[x - s * 1.35, h], [x - s, h - a * .72], [x - s * .86, h - a], [x + s * .8, h - a], [x + s, h - a * .66], [x + s * 1.4, h]], col); poly(c, [[x + s * .3, h - a], [x + s * .8, h - a], [x + s, h - a * .66], [x + s * 1.4, h], [x + s * .5, h]], sombra); line(c, sombra, 4, [x - s * .95, h - a * .8], [x + s * .86, h - a * .8]); }
      for (const [x, a] of [[w * .3, 150], [w * .39, 105], [w * .8, 125]]) { poly(c, [[x - a, h], [x, h - a], [x + a, h]], '#f0c274'); poly(c, [[x, h - a], [x + a, h], [x + a * .2, h]], '#d29a50'); }
      return;
    }
    for (const [n, base, alto, col, sombra, off] of [[6, h, 235, m1, m2, .5], [5, h, 185, m3, m4, 0]]) {
      const paso = w / n;
      for (let i = -1; i <= n; i++) { const j = mod(i, n), x = (i + off + .5) * paso, a = alto * (.7 + hash(j * 3 + n) * .42), s = paso * (.72 + hash(j + n * 7) * .16), t = base - a;
        poly(c, [[x - s, base], [x, t], [x + s, base]], col); poly(c, [[x, t], [x + s, base], [x + s * .1, base], [x - s * .08, t + a * .45]], sombra);
        const q = .3; poly(c, [[x, t], [x + s * q, t + a * q], [x + s * q * .55, t + a * q * .84], [x + s * .08, t + a * q * 1.22], [x - s * .08, t + a * q * .86], [x - s * q * .6, t + a * q * 1.1], [x - s * q, t + a * q]], noche ? '#9a9be0' : '#fff');
        poly(c, [[x, t], [x + s * q, t + a * q], [x + s * q * .55, t + a * q * .84], [x + s * .08, t + a * q * 1.22], [x + s * .02, t + a * q * .5]], noche ? '#7c7cc8' : '#dbe6f5'); }
    }
  }
  function colinas(c, w, h) {                           // valle con pueblo, molino y bosque
    const y1 = x => h - 95 - onda(x, w, 2, 26) - onda(x, w, 5, 9, 1), y2 = x => h - 48 - onda(x, w, 3, 18, 2) - onda(x, w, 1, 10);
    const relleno = (f, a, b) => { const g = c.createLinearGradient(0, h - 140, 0, h); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.beginPath(); c.moveTo(0, h); for (let x = 0; x <= w; x += 10) c.lineTo(x, f(x)); c.lineTo(w, h); c.fill(); };
    const pon = (id, x, y, e, f = 0) => { for (const q of [x - w, x, x + w]) { c.save(); c.translate(q, y); c.scale(e, e); DECOR[id].d(c, f); c.restore(); } };
    relleno(y1, C.valle[0], C.valle[1]);
    for (let i = 0; i < 46; i++) { const x = hash(i + 40) * w; pon(C.bosque[hash(i + 90) < .7 ? 0 : 1], x, y1(x) + 5, .26 + hash(i) * .14); }
    if (C.id === 'noche') pon('noria', w * .2, y1(w * .2) + 6, .85); if (C.id === 'valle') pon('molino', w * .2, y1(w * .2) + 4, .55, 1); if (C.id !== 'desierto') [.5, .55, .61, .58].forEach((q, i) => pon(C.id === 'nieve' ? 'casa' : C.casa, w * q, y1(w * q) + 6 + i * 3, .4 + i * .03));
    const ix = w * .535, iy = y1(ix); if (C.id === 'valle') c.fillStyle = '#fbf4e4', c.fillRect(ix - 9, iy - 62, 18, 66), poly(c, [[ix - 12, iy - 60], [ix, iy - 88], [ix + 12, iy - 60]], '#c8553d');
    relleno(y2, C.valle[2], C.valle[3]);
    if (C.id === 'valle') for (let i = 0; i < 9; i++) { c.save(); const x0 = w * .72 + i * 18, yy = y2(x0); line(c, i % 2 ? '#e9d36b' : '#cdb850', 5, [x0, yy + 8], [x0 - 26, h]); c.restore(); }
    for (let i = 0; i < 26; i++) { const x = hash(i + 140) * w; pon(C.bosque[Math.floor(hash(i + 190) * 3)], x, y2(x) + 10, .42 + hash(i + 7) * .2); }
  }
  function cielo(c) {
    let k = cache.get('cielo');
    if (!k) { k = lienzo(W / 2, H / 2); const q = k.getContext('2d'); q.scale(.5, .5);
      const g = q.createLinearGradient(0, 0, 0, H * .75); C.cielo.forEach((q, i) => g.addColorStop([0, .55, 1][i], q)); q.fillStyle = g; q.fillRect(0, 0, W, H);
      const sx = W * .8, sy = H * .2, r = 46 * Z;
      if (C.id === 'noche') { for (let i = 0; i < 90; i++) { q.globalAlpha = .4 + hash(i + 5) * .6; circ(q, hash(i + 300) * W, hash(i + 400) * H * .55, (1 + hash(i + 500) * 2.2) * Z, '#fff'); } q.globalAlpha = 1; circ(q, sx, sy, r * 1.5, 'rgba(253,243,196,.16)'); circ(q, sx, sy, r, C.sol); [[-14, -8, 9], [12, 12, 12], [10, -18, 6]].forEach(([x, y, a]) => circ(q, sx + x * Z, sy + y * Z, a * Z, '#e8d99a')); cache.set('cielo', k); c.drawImage(k, 0, 0, W, H); return; }
      q.fillStyle = 'rgba(255,244,190,.28)'; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; q.beginPath(); q.moveTo(sx, sy); q.arc(sx, sy, r * 3.4, a, a + .2); q.fill(); }
      circ(q, sx, sy, r * 1.35, 'rgba(255,236,150,.5)'); circ(q, sx, sy, r, C.sol); cache.set('cielo', k); }
    c.drawImage(k, 0, 0, W, H);
  }
  const NUBE = { nube: { w: 210, h: 80, d(c) { circ(c, -45, -28, 28, '#fff'); circ(c, -8, -44, 36, '#fff'); circ(c, 36, -32, 31, '#fff'); box(c, -85, -26, 165, 26, 13, '#fff'); box(c, -70, -10, 135, 10, 5, '#dcecf8'); } },
    globo: { w: 90, h: 130, d(c) { for (let i = 0; i < 5; i++) { c.save(); c.beginPath(); c.arc(0, -86, 38, 0, TAU); c.clip(); c.fillStyle = ['#ff5964', '#ffc93c', '#5cd65c', '#35a7ff', '#b57bff'][i]; c.fillRect(-38 + i * 15.2, -126, 15.4, 90); c.restore(); } poly(c, [[-26, -58], [26, -58], [9, -34], [-9, -34]], '#ffc93c'); line(c, '#6b4a2f', 1.5, [-8, -34], [-7, -18]); line(c, '#6b4a2f', 1.5, [8, -34], [7, -18]); box(c, -9, -19, 18, 14, 3, '#a4502a'); } } };

  // Decorado del arcén: por casillas de 105 unidades, siempre el mismo en cada sitio.
  function arcenes(c, x0, x1) {
    const f2 = Math.floor(T * 3.2) % 2, atras = [], delante = [];
    for (let i = Math.floor(x0 / 105) - 2; i <= x1 / 105 + 2; i++) {
      const x = i * 105 + hash(i + 900) * 50, h = hash(i + 1700), s = tramoEn(Math.max(0, x)), y = arcen(x);
      const salto = x > s.r - 60 && x < s.end + 260;     // junto a los saltos se junta el público
      const e = .85 + Math.floor(hash(i + 60) * 4) * .12;
      const fl = hash(i + 33) < .5;
      if (i % 4 === 0 && salto) atras.push(['grada', x, y + 34, f2, 1]);
      else if (salto) { if (i % 2 === 0) delante.push([i % 4 === 2 ? 'gente2' : 'gente', x, y + 26, f2, 1]); else if (h < .4) delante.push(['fotografo', x, y + 22, Math.floor(T * 2 + i) % 5 === 0 ? 1 : 0, 1]); else if (h < .75) delante.push(['banderas', x, y + 28, f2, 1]); }
      else { atras.push([C.arboles[Math.floor(h * 5)], x, y + 40, 0, e, fl]); if (hash(i + 2100) < .45) atras.push([C.bosque[hash(i + 70) < .6 ? 0 : 2], x + 58, y + 46, 0, .73, fl]);
        const q = i % 2 ? 1 : hash(i + 2500); if (q < .2) delante.push(['carpa', x + 30, y + 28, 0, 1]); else if (q < .42 && Math.abs(x + 20 - s.r + 300) > 180 && !(s.zona && Math.abs(x + 20 - s.zona.a + 230) < 200)) delante.push(['valla', x + 20, y + 26, 0, 1]); else if (q < .64) delante.push(['gente', x + 30, y + 26, f2, 1]); else if (q < .78) delante.push([C.casa, x, y + 34, 0, 1]); else if (q < .95) delante.push([C.roca, x + 40, y + 22, 0, 1]); }
      if (hash(i + 3000) < .6) delante.push([C.suelto[hash(i + 3100) < .5 ? 0 : 1], x + 70, y + 20, 0, 1]);
    }
    // El molino del arcén y la hierba van por detrás de la pista
    const hierba = (dy, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(X(x0), H); for (let x = x0; x <= x1 + 24; x += 24) c.lineTo(X(x), Y(arcen(x) + dy + Math.sin(x / 70) * 3)); c.lineTo(X(x1 + 24), H); c.fill(); };
    hierba(50, C.hierba[0]); for (const a of atras) if (a[0] !== 'farola') sprite(c, DECOR, a[0], X(a[1]), Y(a[2]), a[3], a[4], a[5]);
    if (C.id === 'noche') { c.fillStyle = 'rgba(24,18,80,.34)'; c.fillRect(0, 0, W, H); for (const a of atras) if (a[0] === 'farola') sprite(c, DECOR, a[0], X(a[1]), Y(a[2]), 0, a[4]); }
    hierba(33, C.hierba[1]); for (const a of delante) sprite(c, DECOR, a[0], X(a[1]), Y(a[2]), a[3], a[4]);
    hierba(13, C.hierba[2]);
  }

  function puntos(x0, x1, secs) {                       // contorno exacto del suelo, con los bordes de rampas y fosos
    const xs = []; for (let x = Math.floor(x0 / 12) * 12; x <= x1 + 12; x += 12) xs.push(x);
    for (const s of secs) { xs.push(s.r, s.lip - .01, s.lip, s.r + s.L); if (s.pit) xs.push(s.pit.a, s.pit.a + .01, s.pit.b - .01, s.pit.b); if (s.landH) xs.push(s.zoneEnd - .01, s.zoneEnd, s.zoneEnd + 30); }
    return xs.filter(x => x >= x0 - 12 && x <= x1 + 12).sort((a, b) => a - b);
  }
  // Las rampas de madera y metal son estructuras: debajo, el suelo sigue llano.
  const estructura = s => s.tipo === 'madera' || s.tipo === 'plataforma' || s.tipo === 'camello' || s.tipo === 'muelle';
  const suelo = x => { const s = tramoEn(x); return s.zona?.tipo === 'balancin' && x > s.zona.a && x < s.zona.b ? arcen(x, s) : estructura(s) && x >= s.r && x < s.lip ? s.level : groundH(x, s); };
  function pista(c, x0, x1, secs) {
    const xs = puntos(x0, x1, secs), borde = dy => xs.forEach((x, i) => c[i ? 'lineTo' : 'moveTo'](X(x), Y(suelo(x) - dy)));
    const g = c.createLinearGradient(0, baseY - 60 * Z, 0, H); [0, .45, 1].forEach((q, i) => g.addColorStop(q, C.tierra[i]));
    const cerrar = () => { c.lineTo(X(xs[xs.length - 1]), H + 40); c.lineTo(X(xs[0]), H + 40); c.closePath(); };
    c.save(); c.beginPath(); borde(0); cerrar(); c.fillStyle = g; c.fill(); c.clip();
    c.lineJoin = 'round'; c.strokeStyle = C.tierra[3]; c.lineWidth = 15 * Z; c.beginPath(); borde(0); c.stroke();   // capa de tierra suelta
    c.strokeStyle = 'rgba(110,62,30,.3)'; c.lineWidth = 3 * Z; [26, 64].forEach(q => { c.beginPath(); xs.forEach((x, i) => c[i ? 'lineTo' : 'moveTo'](X(x), Y(arcen(x) - q))); c.stroke(); });
    for (let i = Math.floor(x0 / 34); i <= x1 / 34; i++) { const x = i * 34 + hash(i + 77) * 26, dy = 16 + hash(i + 11) * 170; oval(c, X(x), Y(suelo(x) - dy), (2.5 + hash(i) * 6) * Z, (2 + hash(i + 3) * 3.4) * Z, hash(i + 5) < .5 ? 'rgba(255,226,180,.35)' : 'rgba(85,45,22,.35)'); }
    c.restore();
    c.strokeStyle = C.tierra[4]; c.lineWidth = 2.6 * Z; c.beginPath(); borde(0); c.stroke();
  }
  function rampa(c, s) {
    const top = x => s.level + s.H * (groundH(x, s) - s.level) / s.H, pts = []; for (let i = 0; i <= 48; i++) { const x = lerp(s.r, s.lip - .01, i / 48); pts.push([X(x), Y(top(x))]); }
    if (s.tipo === 'muelle') {                            // cama elástica: muelles y lona
      const n = 4; for (let i = 1; i <= n; i++) { const x = X(lerp(s.r + 26, s.lip - 14, i / n)), y0 = Y(s.level), y1 = Y(top(lerp(s.r + 26, s.lip - 14, i / n))) + 10 * Z, v = 7, p = Array.from({ length: v + 1 }, (_, k) => [x + (k % 2 ? 9 : -9) * Z, lerp(y0, y1, k / v)]); line(c, INK, 7 * Z, ...p); line(c, '#dfe5ec', 3.6 * Z, ...p); }
      c.lineCap = 'round'; line(c, INK, 17 * Z, ...pts.map(p => [p[0], p[1] + 7.5 * Z])); line(c, '#ff4d8d', 12 * Z, ...pts.map(p => [p[0], p[1] + 7.5 * Z])); line(c, '#ffd23f', 3.4 * Z, ...pts.map(p => [p[0], p[1] + 5 * Z]));
    } else if (estructura(s)) {
      c.save(); c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.lineTo(X(s.lip), Y(s.level)); c.closePath(); c.fillStyle = 'rgba(70,38,20,.55)'; c.fill(); c.restore();
      const n = Math.round((s.lip - s.r) / 55), [m1, m2, m3] = C.id === 'noche' ? ['#6d4b8a', '#a57bc4', '#c79be0'] : ['#8a5a34', '#c98f56', '#e2ab6c']; let ant = null;
      for (let i = 1; i <= n; i++) { const x = lerp(s.r, s.lip - 4, i / n), a = [X(x), Y(s.level)], b = [X(x), Y(top(x))]; if (ant) line(c, m1, 5 * Z, ant, b); line(c, INK, 10 * Z, a, b); line(c, m2, 6.5 * Z, a, b); ant = a; }
      c.lineJoin = 'round'; c.lineCap = 'butt'; const trazo = (col, lw, dy) => { c.strokeStyle = col; c.lineWidth = lw * Z; c.beginPath(); pts.forEach((p, i) => c[i ? 'lineTo' : 'moveTo'](p[0], p[1] + dy * Z)); c.stroke(); };
      trazo(INK, 15, 7.5); trazo(m3, 11, 7.5); c.setLineDash([2.4 * Z, 15 * Z]); trazo(m1, 11, 7.5); c.setLineDash([]);
    } else {
      c.lineJoin = 'round'; c.strokeStyle = s.tipo === 'gigante' ? '#e63946' : s.tipo === 'pared' ? '#8b45d6' : '#ff8a3d'; c.lineWidth = 7 * Z; c.beginPath(); pts.slice(20).forEach((p, i) => c[i ? 'lineTo' : 'moveTo'](p[0], p[1] + 3.5 * Z)); c.stroke();
    }
    // Flechas en la cara de la rampa y banderas en el borde
    if (s.tipo !== 'muelle') for (const q of s.tipo === 'camello' ? [.2, .9] : [.5, .72, .92]) { const x = lerp(s.r, s.r + s.L, q), a = Math.atan2(top(x + 6 < s.lip ? x + 6 : s.lip - .01) - top(x - 6), 12);
      c.save(); c.translate(X(x), Y(top(x)) + 25 * Z); c.rotate(-a); c.scale(Z, Z); line(c, INK, 8, [-6, -8], [3, 0], [-6, 8]); line(c, s.turbo ? '#ffe066' : '#fff', 4.4, [-6, -8], [3, 0], [-6, 8]); c.restore(); }
  }
  function cartel(c, s) {                               // avisa del obstáculo y de la velocidad necesaria
    const x = X(s.r - 300), y = Y(groundH(s.r - 300)); if (x < -120 * Z || x > W + 120 * Z) return;
    c.save(); c.translate(x, y); c.scale(Z, Z); line(c, INK, 9, [0, 0], [0, -70]); line(c, '#c98f56', 5.5, [0, 0], [0, -70]);
    box(c, -58, -136, 116, 70, 9, s.turbo ? '#ff8a3d' : '#ffd23f', INK, 4); letrero(c, NOMBRE[s.obst], 0, -113, 19, INK); letrero(c, s.turbo ? '¡TURBO!' : `${Math.ceil(s.vReq * KMH / 5) * 5} km/h`, 0, -78, 27, s.turbo ? '#fff' : '#c1121f', s.turbo ? INK : null); c.restore();
  }
  // El tronco balancín: gira sobre su tocón. Si alguien va encima, sigue a la moto; si no, está echado a un lado u otro
  function balancin(c, k, quien, otros) {
    const z = k.zona, p = pivote(z), L = ZONAS.balancin.medio, H0 = ZONAS.balancin.alto, max = Math.atan(H0 / L), encima = [quien, ...otros].filter(s => !s.crash && Math.abs(s.x - p) < L).sort((a, b) => b.x - a.x)[0]; if (X(p + L + 30) < 0 || X(p - L - 30) > W) return;
    const a = encima ? max * Math.max(-1, Math.min(1, (p - encima.x) / 40)) : -max * echado(quien, k.i), espera = !encima && echado(quien, k.i) > -.9;
    c.save(); c.translate(X(p), Y(k.level0)); c.scale(Z, Z); poly(c, [[-34, 4], [-19, -H0 + 10], [19, -H0 + 10], [34, 4]], '#7a4b2a', INK, 3); [[-9, .3], [6, .7]].forEach(([x]) => line(c, '#5b3620', 3, [x, -8], [x * .7, -H0 + 20]));
    c.translate(0, -H0 + 12); c.rotate(-a); box(c, -L - 6, -12, 2 * L + 12, 25, 12, '#b9773f', INK, 3.4); [-5, 5].forEach((y, i) => line(c, 'rgba(90,50,22,.5)', 2.4, [-L + 24 + i * 50, y], [L - 70 + i * 40, y])); [-L + 5, L - 5].forEach(x => { oval(c, x, 0, 9, 11.5, '#e9c79a'); c.strokeStyle = '#a4713f'; c.lineWidth = 1.8; c.beginPath(); c.ellipse(x, 0, 5, 7, 0, 0, TAU); c.stroke(); });
    circ(c, 0, 0, 9, INK); circ(c, 0, 0, 6, '#ffd23f'); c.restore();
    // Semáforo: rojo mientras está volcado
    c.save(); c.translate(X(z.a - 6), Y(k.level0)); c.scale(Z, Z); line(c, INK, 7, [0, 0], [0, -176]); box(c, -14, -222, 28, 50, 9, '#2b1d3a', '#fff', 2.5); circ(c, 0, -209, 8.4, espera ? '#ff4d5e' : '#5a4a6a'); circ(c, 0, -186, 8.4, espera ? '#5a4a6a' : '#4ee06b'); c.restore();
  }
  function zona(c, s, quien, otros) {
    const z = s.zona; if (!z) return; const [titulo, gesto] = ZONA[z.tipo], x = X(z.a - 230); if (z.tipo === 'balancin') balancin(c, s, quien, otros);
    if (z.tipo === 'barro') {                             // franja de barro a ras de pista
      const f = (dy, y0) => { c.beginPath(); for (let x = z.a; x <= z.b; x += 10) c.lineTo(X(x), Y(groundH(x) - y0 + Math.sin(x / 16 + T * 1.5) * 1.6)); for (let x = z.b; x >= z.a; x -= 10) c.lineTo(X(x), Y(groundH(x) - dy * Math.min(1, (x - z.a) / 40, (z.b - x) / 40 + .02))); c.fill(); };
      c.fillStyle = '#5b3a22'; f(26, 0); c.fillStyle = '#80573a'; f(6, -2);
      for (let i = 0; i < 6; i++) oval(c, X(z.a + 40 + i * 66), Y(groundH(z.a) - 5), 15 * Z, 2.6 * Z, 'rgba(255,235,205,.45)');
    }
    if (z.tipo === 'hielo') {                             // placa de hielo con brillos
      const f = (dy, y0, col) => { c.fillStyle = col; c.beginPath(); for (let x = z.a; x <= z.b; x += 13) c.lineTo(X(x), Y(groundH(x) - y0)); for (let x = z.b; x >= z.a; x -= 13) c.lineTo(X(x), Y(groundH(x) - dy * Math.min(1, (x - z.a) / 40, (z.b - x) / 40 + .02))); c.fill(); };
      f(26, 0, '#6cc0ee'); f(9, 0, '#d8f3ff'); for (let i = 0; i < 9; i++) { const x = z.a + 40 + i * 54, y = groundH(x); line(c, 'rgba(255,255,255,.85)', 3 * Z, [X(x), Y(y - 20)], [X(x + 13), Y(y - 11)]); }
    }
    if (x < -120 * Z || x > W + 120 * Z) return;
    c.save(); c.translate(x, Y(groundH(z.a - 230))); c.scale(Z, Z); line(c, INK, 9, [0, 0], [0, -70]); line(c, '#e8edf3', 5.5, [0, 0], [0, -70]);
    box(c, -72, -136, 144, 70, 9, '#2f6fe4', INK, 4); letrero(c, titulo, 0, -113, 19, '#fff'); letrero(c, gesto, 0, -80, gesto.length > 11 ? 19 : 22, '#ffe066', INK); c.restore();
  }
  // Indicador de equilibrio delante de la moto: hay que llevar la flecha a lo verde.
  // En el aire marca cómo caer; en el suelo, hasta dónde se puede levantar la rueda.
  function indicador(c, s) {
    const aire = s.air, base = aire ? anguloCaida(s) : slopeAngle(s.x); if (!aire && s.rel < .2) return;
    const [bien, justo] = margenes(s.exig), w = ruedas(s), R = 100;
    const arcos = aire ? [[-justo - .4, justo + .4, '#ff4d5e'], [-justo, justo, '#ffc93c'], [-bien, bien, '#4ee06b']] : [[0, 1.45, '#ff4d5e'], [0, 1.1, '#ffc93c'], [0, .8, '#4ee06b']];
    c.save(); c.translate(X((w.rx + w.fx) / 2 - Math.sin(s.pitch) * 40), Y((w.ry + w.fy) / 2 + Math.cos(s.pitch) * 40)); c.scale(Z, Z); c.lineCap = 'butt'; c.globalAlpha = .88;
    c.strokeStyle = INK; c.lineWidth = 17; c.beginPath(); c.arc(0, 0, R, -(base + arcos[0][1]) - .03, -(base + arcos[0][0]) + .03); c.stroke();
    for (const [a, b, col] of arcos) { c.strokeStyle = col; c.lineWidth = 11; c.beginPath(); c.arc(0, 0, R, -(base + b), -(base + a)); c.stroke(); }
    c.globalAlpha = 1; c.rotate(-s.pitch); poly(c, [[R - 4, 0], [R + 22, -11], [R + 22, 11]], '#fff', INK, 3.4); c.restore();
  }
  function foso(c, s, delante) {
    const p = s.pit, F = FOSOS[p.tipo], ola = i => Math.sin(T * F.v + i * 1.3) * 3 * Z, a = X(p.a), b = X(p.b), yy = Y(s.level - 34);
    if (!delante) { c.fillStyle = F.pared; c.fillRect(a, Y(s.level), b - a, PIT * Z); c.fillStyle = 'rgba(0,0,0,.22)'; c.fillRect(a, Y(s.level), b - a, 9 * Z); return; }
    if (F.brilla) { const g = c.createLinearGradient(0, yy - 90 * Z, 0, yy); g.addColorStop(0, 'rgba(255,140,40,0)'); g.addColorStop(1, 'rgba(255,140,40,.5)'); c.fillStyle = g; c.fillRect(a, yy - 90 * Z, b - a, 90 * Z); }
    c.fillStyle = F.c; c.beginPath(); c.moveTo(a, Y(s.level - PIT)); for (let i = 0; i <= 20; i++) c.lineTo(lerp(a, b, i / 20), yy + ola(i)); c.lineTo(b, Y(s.level - PIT)); c.fill();
    c.strokeStyle = F.l; c.lineWidth = 3.4 * Z; c.beginPath(); for (let i = 0; i <= 20; i++) c[i ? 'lineTo' : 'moveTo'](lerp(a, b, i / 20), yy + ola(i)); c.stroke();
    if (F.flota === 'pato') { const dx = lerp(a, b, .5) + Math.sin(T) * 14 * Z; c.save(); c.translate(dx, yy + Math.sin(T * 4) * 2 * Z); c.scale(Z, Z); oval(c, 0, -4, 15, 9, '#ffd23f'); circ(c, 9, -16, 8, '#ffd23f'); poly(c, [[15, -18], [24, -14], [15, -12]], '#ff8a3d'); circ(c, 11, -18, 1.6, INK); c.restore(); }
    else if (F.flota === 'placa') { for (const q of [.24, .72]) { c.save(); c.translate(lerp(a, b, q) + Math.sin(T + q * 9) * 7 * Z, yy + Math.sin(T * 2 + q * 5) * 2 * Z); c.scale(Z, Z); poly(c, [[-25, -5], [22, -6], [27, 1], [10, 8], [-20, 7]], '#fff', '#8fc3e6', 2); c.restore(); } sprite(c, DECOR, 'pinguino', lerp(a, b, .72) + Math.sin(T + 6.48) * 7 * Z, yy - 3 * Z, 0, .6); }
    else for (let i = 0; i < 3; i++) { const q = mod(T * .5 + i / 3, 1); c.globalAlpha = 1 - q; circ(c, lerp(a, b, .25 + i * .25), yy - 2 * Z, (4 + q * 8) * Z, F.l); c.globalAlpha = 1; }
  }
  // El tiempo que hace: nieve, arena con matojos que ruedan, y luciérnagas con fuegos artificiales
  function cohetes(c) {
    for (let i = 0; i < 2; i++) { const q = mod(T / 2.6 + i * .5, 1), n = Math.floor(T / 2.6 + i * .5) + i * 50, x = W * (.12 + hash(n) * .55), y = H * (.1 + hash(n + 9) * .16); if (q > .55) continue; const k = q / .55;
      for (let j = 0; j < 14; j++) { const a = j / 14 * TAU, r = (20 + 60 * Math.sqrt(k)) * Z; c.globalAlpha = 1 - k; circ(c, x + Math.cos(a) * r, y + Math.sin(a) * r + 24 * k * k * Z, 4 * (1 - k * .5) * Z, ['#ff8fc7', '#ffe066', '#5fd0ff', '#8ff0a4'][mod(n, 4)]); } } c.globalAlpha = 1;
  }
  function clima(c, x0, x1) {
    if (C.id === 'nieve') for (let i = 0; i < 46; i++) circ(c, mod(hash(i + 20) * W - camX * .55 * Z - T * 26 * Z + Math.sin(T + i) * 14 * Z, W), mod(hash(i + 70) * H + T * (50 + hash(i) * 60) * Z, H), (2.2 + hash(i + 120) * 3.4) * Z, 'rgba(255,255,255,.9)');
    else if (C.id === 'desierto') { c.lineCap = 'round'; for (let i = 0; i < 12; i++) { const x = mod(hash(i + 20) * W - camX * .8 * Z - T * 260 * Z, W * 1.3) - W * .15, y = H * (.45 + hash(i + 70) * .35); line(c, 'rgba(255,226,160,.4)', 3 * Z, [x, y], [x + (40 + hash(i) * 80) * Z, y]); }
      const wx = x0 + mod(hash(3) * 2400 - camX * .3 - T * 130, x1 - x0 + 200) - 100, y = arcen(wx) + 10 + Math.abs(Math.sin(T * 4)) * 26; c.save(); c.translate(X(wx), Y(y) - 12 * Z); c.rotate(-T * 6); c.scale(Z, Z); c.strokeStyle = '#a07a3c'; c.lineWidth = 2.4; for (let i = 0; i < 6; i++) { c.beginPath(); c.ellipse(0, 0, 18, 8 + i % 3 * 4, i * .55, 0, TAU); c.stroke(); } c.restore(); }
    else if (C.id === 'noche') for (let i = 0; i < 16; i++) { const x = mod(hash(i + 20) * W - camX * Z + Math.sin(T * .9 + i) * 30 * Z, W), y = H * (.42 + hash(i + 70) * .24) + Math.sin(T * 1.3 + i * 2) * 16 * Z, a = .5 + .5 * Math.sin(T * 3 + i * 1.7); c.globalAlpha = a; circ(c, x, y, 7 * Z, 'rgba(214,255,120,.3)'); circ(c, x, y, 2.8 * Z, '#eaff9a'); c.globalAlpha = 1; }
  }
  function arco(c, x, txt, col) {                       // salida y meta
    const sx = X(x); if (sx < -200 * Z || sx > W + 200 * Z) return; c.save(); c.translate(sx, Y(groundH(x))); c.scale(Z, Z);
    [-104, 104].forEach(q => { box(c, q - 13, -190, 26, 204, 10, col, INK, 3); for (let i = 0; i < 5; i++) c.fillStyle = 'rgba(255,255,255,.85)', c.fillRect(q - 11, -170 + i * 36, 22, 13); });
    box(c, -122, -226, 244, 52, 16, col, INK, 3.4); letrero(c, txt, 0, -188, 32, '#fff', INK); c.restore();
  }

  // ───────── Partículas en coordenadas del mundo ─────────
  const R = (a, b) => a + Math.random() * (b - a);
  function polvo(x, y, n, vx, col, r = 9) { for (let i = 0; i < n && parts.length < 260; i++) parts.push({ k: 'polvo', x: x + R(-8, 8), y: y + R(0, 8), vx: vx + R(-70, 70), vy: R(10, 120), r: r * R(.6, 1.3), col, t: 0, v: R(.45, .9) }); }
  function trozos(x, y, n, cols, f = 1) { for (let i = 0; i < n && parts.length < 260; i++) parts.push({ k: 'trozo', x, y, vx: R(-300, 380) * f, vy: R(120, 520) * f, r: R(3, 9), rot: R(0, 6), vr: R(-12, 12), col: cols[i % cols.length], t: 0, v: R(.8, 1.4) }); }
  function pintaParts(c, dt) {
    for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.t += dt; if (p.t > p.v) { parts.splice(i, 1); continue; }
      const q = p.t / p.v; p.x += p.vx * dt; p.y += p.vy * dt;
      if (p.k === 'polvo') { p.vx *= 1 - 2.5 * dt; p.vy *= 1 - 2 * dt; c.globalAlpha = .6 * (1 - q); circ(c, X(p.x), Y(p.y), p.r * (1 + q * 1.9) * Z, p.col); }
      else if (p.k === 'onda') { c.globalAlpha = 1 - q; c.strokeStyle = '#fff'; c.lineWidth = 8 * (1 - q) * Z; c.beginPath(); c.arc(X(p.x), Y(p.y), (20 + q * 110) * Z, 0, TAU); c.stroke(); }
      else { p.vy -= 1000 * dt; const g = groundH(p.x); if (p.y < g && p.vy < 0) { p.y = g; p.vy *= -.35; p.vx *= .6; } p.rot += p.vr * dt; c.globalAlpha = Math.min(1, (1 - q) * 2.5); c.save(); c.translate(X(p.x), Y(p.y)); c.rotate(p.rot); c.fillStyle = p.col; if (p.k === 'gota') { c.beginPath(); c.arc(0, 0, p.r * Z * .8, 0, TAU); c.fill(); } else c.fillRect(-p.r * Z, -p.r * .55 * Z, p.r * 2 * Z, p.r * 1.1 * Z); c.restore(); } }
    c.globalAlpha = 1;
  }
  const RESTOS = { piedras: ['#8b93a1', '#c1c8d2'], troncos: ['#7a4b2a', '#e9c79a'], barrera: ['#e63946', '#fff'], neumaticos: ['#2a2433', '#fff'], barriles: ['#e63946', '#2f6fe4', '#ffc93c'], paja: ['#efc04e', '#c9942c'], coche: ['#4fb3a5', '#c9eef7'], agua: ['#5fc4ff', '#d5f3ff'], barro: ['#70482a', '#a9784c'], aterrizaje: ['#c98a52', '#e63946'], caballito: ['#c98a52', '#ffc93c'], truco: ['#c98a52', '#ff8fc7'], ...RESTOS_M };
  function evento(e, s) {
    if (e === 'rampa') polvo(s.x - HB, s.y, 7, -120, C.polvo);
    else if (e === 'toma' || e === 'brusco') { const w = ruedas(s), n = e === 'brusco' ? 16 : 9; polvo(w.rx, w.ry, n, s.v * .25, C.polvo, 12); polvo(w.fx, w.fy, n, s.v * .45, C.polvo, 11); }
    else if (e.startsWith('choque-')) { const q = e.slice(7), liq = !!OBSTACULOS[q]?.foso;
      if (!liq) parts.push({ k: 'onda', x: s.x + HB, y: s.y + 40, vx: 0, vy: 0, t: 0, v: .35 });
      trozos(s.x + 30, s.y + 25, liq ? 30 : 22, RESTOS[q] || ['#ccc']); if (liq) parts.slice(-30).forEach(p => { p.k = 'gota'; p.vx *= .6; }); polvo(s.x + 20, s.y + 10, liq ? 0 : 16, 60, C.polvo, 15); }
    else if (e === 'patina') { trozos(s.x - HB, groundH(s.x) + 4, 12, ['#fff', '#d8f3ff'], .5); }
    else if (e === 'mojado') { trozos(s.x, s.y + 70, 26, ['#5fc4ff', '#d5f3ff', '#35a7ff'], .7); parts.slice(-26).forEach(p => { p.k = 'gota'; }); }
    else if (e === 'empujado') { parts.push({ k: 'onda', x: s.x, y: s.y + 50, vx: 0, vy: 0, t: 0, v: .3 }); polvo(s.x, s.y, 9, -90, C.polvo, 12); }
    else if (e === 'vuelca') polvo(s.x + 190, groundH(s.x + 190), 12, 20, C.polvo, 13);
    else if (e === 'tope') polvo(s.x + HB, s.y, 8, -60, C.polvo, 11);
    else if (e.startsWith('salpica-')) trozos(s.x + HB, groundH(s.x + HB) + 8, 16, { charco: ['#5b3a22', '#80573a'], nieve: ['#fff', '#cfe6f7'], arena: ['#e0a94e', '#f6d28a'], moco: ['#7ee04a', '#d9ffb8'] }[e.slice(8)], .6);
    else if (e === 'bache') polvo(s.x + HB, groundH(s.x + HB), 5, 40, C.polvo, 9);
    else if (e === 'meta') for (let i = 0; i < 5; i++) trozos(s.x - 60 + i * 50, s.y + 190, 12, ['#ff5964', '#ffc93c', '#35a7ff', '#5cd65c', '#fff'], .8);
    else if (e === 'bote-moto' && s.crash) polvo(s.crash.moto.x, s.crash.moto.y - 20, 8, 0, C.polvo, 11);
    else if (e === 'bote-piloto' && s.crash) polvo(s.crash.piloto.x, s.crash.piloto.y - 18, 6, 30, C.polvo, 9);
  }

  // m: { s, giro, pose, piel } del jugador o de un rival
  function moto(c, q, activo) {
    const { s, giro, pose } = q; viste(q.piel);
    if (s.crash) {
      const { moto: m, piloto: p, t } = s.crash; if (X(Math.max(m.x, p.x)) < -90 * Z || X(Math.min(m.x, p.x)) > W + 90 * Z) return;
      c.save(); c.translate(X(m.x), Y(m.y)); c.rotate(-m.rot); c.scale(Z, Z); c.translate(0, 36); drawBike(c, T * 9, 0); c.restore();
      const quieto = p.b > 1 && Math.abs(p.vx) < 60;
      c.save(); c.translate(X(p.x), Y(p.y)); c.rotate(-p.rot); c.scale(Z, Z); drawRiderFall(c, t, quieto); c.restore();
      if (quieto || t > 1.1) for (let i = 0; i < 4; i++) { const a = T * 5 + i * TAU / 4; estrella(c, X(p.x) + Math.cos(a) * 36 * Z, Y(p.y + 48) + Math.sin(a) * 10 * Z, 8 * Z); }
      return;
    }
    if (X(s.x) < -90 * Z || X(s.x) > W + 90 * Z) return;
    const w = ruedas(s), ang = -Math.atan2(w.fy - w.ry, w.fx - w.rx);
    // Sombra pegada al suelo, más pequeña cuanto más alto se salta
    const g = groundH(s.x), alto = Math.max(0, s.y - g), k = Math.max(.35, 1 - alto / 420);
    c.save(); c.translate(X(s.x), Y(g) + 3 * Z); c.rotate(s.air ? 0 : -slopeAngle(s.x)); oval(c, 0, 0, 62 * k * Z, 7 * k * Z, `rgba(43,29,58,${.32 * k})`); c.restore();
    if (s.inv > 0 && Math.floor(s.inv * 9) % 2) c.globalAlpha = .45;
    c.save(); c.translate(X((w.rx + w.fx) / 2), Y((w.ry + w.fy) / 2)); c.rotate(ang); c.scale(Z * (q.esc || 1), Z * (q.esc || 1));
    if (s.turboOn && activo) echa(c, P.estela, T);
    if (C.id === 'noche') { const g = c.createLinearGradient(38, 0, 330, 0); g.addColorStop(0, 'rgba(255,240,170,.55)'); g.addColorStop(1, 'rgba(255,240,170,0)'); poly(c, [[36, -66], [330, -128], [330, -2], [36, -58]], g); }
    if (q.mareo > 0) c.rotate(Math.sin(T * 9) * .05);
    const sus = s.squash + (s.air ? -.35 : 0); drawBike(c, giro, sus); drawRiderOn(c, { de: pose.de, atras: pose.atras, sus, truco: s.air ? s.truco : null }); c.restore(); c.globalAlpha = 1;
    if (q.mareo > 0) for (let i = 0; i < 5; i++) { const a = T * 5 + i * TAU / 5; estrella(c, X(s.x) + Math.cos(a) * 46 * Z, Y(s.y + 186) + Math.sin(a) * 12 * Z, 11 * Z); } // jefe mareado por un truco
  }
  // Trampas de los jefes: vuelan hasta su sitio y se quedan en la pista
  const TRAMPA = {
    charco(c, v) { if (v) { circ(c, 0, 0, 17, INK); circ(c, 0, 0, 14, '#80573a'); circ(c, -4, -5, 4, '#a9784c'); return; } oval(c, 0, -1, 52, 12, INK); oval(c, 0, -2, 48, 9.5, '#80573a'); oval(c, -10, -4, 24, 4, '#a9784c'); [[-26, -12, 5], [18, -15, 6], [34, -9, 4]].forEach(([x, y, r]) => { circ(c, x, y, r + 2, INK); circ(c, x, y, r, '#80573a'); }); },
    nieve(c, v) { if (v) { circ(c, 0, 0, 19, INK); circ(c, 0, 0, 16, '#fff'); circ(c, 4, 5, 9, '#d8ecfa'); return; } c.beginPath(); c.moveTo(-50, 3); c.quadraticCurveTo(-36, -18, -18, -13); c.quadraticCurveTo(2, -30, 20, -13); c.quadraticCurveTo(38, -18, 50, 3); c.closePath(); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke(); oval(c, 6, -2, 30, 4, '#cfe6f7'); },
    arena(c, v) { if (v) { circ(c, 0, 0, 18, INK); circ(c, 0, 0, 15, '#e0a94e'); [[-5, -4], [5, 2], [-2, 7]].forEach(q => circ(c, ...q, 2.2, '#a9712a')); return; } poly(c, [[-52, 3], [-26, -13], [-6, -23], [14, -14], [52, 3]], '#e0a94e', INK, 3); [[-20, -5], [0, -12], [16, -5], [30, -2]].forEach(q => circ(c, ...q, 2.4, '#a9712a')); line(c, '#f6d28a', 3, [-22, -11], [-7, -18]); },
    moco(c, v) { if (v) { circ(c, 0, 0, 18, INK); circ(c, 0, 0, 15, '#7ee04a'); circ(c, -5, -5, 4, '#d9ffb8'); return; } oval(c, 0, -2, 53, 14, INK); oval(c, 0, -3, 49, 11.5, '#7ee04a'); [[-22, 0], [8, .4], [28, .7]].forEach(([x, f]) => { const q = mod(T * .8 + f, 1); circ(c, x, -8 - q * 8, 3 + q * 5, '#b8ff86'); }); oval(c, -12, -7, 16, 3, '#d9ffb8'); },
  };
  function trampas(c, r) {
    for (const p of r.trampas) { const g = groundH(p.x), q = dondeTrampa(p, g), x = X(q.x); if (x < -80 * Z || x > W + 80 * Z) continue;
      c.save(); c.globalAlpha = p.h === 2 ? .55 : 1; c.translate(x, Y(q.y)); c.scale(Z, Z); if (q.vuela) c.rotate(T * 8); else c.rotate(-slopeAngle(p.x)); TRAMPA[r.tira](c, q.vuela);
      if (!q.vuela && !p.h) { const b = Math.sin(T * 9) * 5; poly(c, [[-15, -66 + b], [15, -66 + b], [0, -42 + b]], '#ffd23f', INK, 3.4); } c.restore(); }
  }
  function nombre(c, r, i) {                                // etiqueta del rival, encima de su casco
    const s = r.s, x = X(s.crash ? s.crash.piloto.x : s.x), y = Y((s.crash ? s.crash.piloto.y - 10 : s.y) + (r.jefe ? 224 : [168, 196, 224][i % 3])); if (x < -60 * Z || x > W + 60 * Z) return;
    c.save(); c.translate(x, y); c.scale(Z, Z); c.font = "19px 'Lilita One',system-ui"; const w = c.measureText(r.corto).width + 20;
    poly(c, [[-7, 5], [7, 5], [0, 14]], r.piel.c, INK, 2.4); box(c, -w / 2, -19, w, 26, 9, r.piel.c, INK, 2.6); letrero(c, r.corto, 0, 1, 19, '#fff', INK); c.restore();
  }
  // Movimiento de las ruedas y del cuerpo de cada piloto
  function anima(q, I, dt, activo) {
    const { s, pose } = q, amort = Math.min(1, 9 * dt); q.giro += s.v * dt / s.tam.r;
    pose.de += ((s.air || (activo && s.x > tramoEn(s.x).r - 40) ? 1 : s.turboOn ? .1 : activo ? .35 : 0) - pose.de) * amort; pose.atras += ((s.rel > .15 || (s.air && I.lean) ? 1 : I.fwd ? -.9 : s.turboOn ? -.5 : 0) - pose.atras) * amort;
  }
  function estrella(c, x, y, r) { c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fillStyle = '#ffd23f'; c.fill(); c.strokeStyle = INK; c.lineWidth = r * .16; c.stroke(); }
  function recogibles(c, s, secs) {
    for (const sec of secs) for (const p of sec.pick) { if (s.done[p.id] || p.type === 'caja' && (!s.cajas || s.caja)) continue; const x = X(p.x), y = Y(p.y + Math.sin(T * 4 + p.x) * 4); if (x < -50 * Z || x > W + 50 * Z) continue;
      c.save(); c.translate(x, y); c.scale(Z, Z);
      if (p.type === 'moneda') { const q = Math.abs(Math.cos(T * 3 + p.x * .01)) * .75 + .25; c.scale(q, 1); circ(c, 0, 0, 17, INK); circ(c, 0, 0, 14.6, '#ffc21a'); circ(c, 0, 0, 11, '#ffe066'); estrella(c, 0, 0, 7.5); }
      else if (p.type === 'caja') { c.rotate(Math.sin(T * 3) * .12); circ(c, 0, 0, 31, 'rgba(144,224,239,.45)'); box(c, -20, -20, 40, 40, 8, '#8b45d6', INK, 3.4); box(c, -14, -14, 28, 28, 5, '#a86bea'); letrero(c, '?', 0, 10, 29, '#ffe066', INK); }
      else { circ(c, 0, 0, 27, 'rgba(255,224,102,.45)'); circ(c, 0, 0, 21, '#ff8a3d'); poly(c, [[5, -17], [-10, 3], [-1, 3], [-6, 17], [11, -5], [2, -5]], '#fff3b0', INK, 2.4); }
      c.restore(); }
  }

  return {
    evento, reset() { parts.length = 0; camY = null; },
    pos: () => ({ x: px, y: Y(gx) }),
    draw(c, w, h, s, input, dt, activo, piel, rivales = [], pelea = null, reloj = 0) {
      // Plano alejado: caben unas 700 unidades de alto (la moto mide 125) y al menos 1150 de ancho (860 en vertical).
      const z = Math.min(h / 700, w / (w < h ? 860 : 1150)); if (z !== Z || w !== W || h !== H) { Z = z; W = w; H = h; cache.clear(); }
      const tema = TEMAS[Math.max(0, s.pantalla - 1) % MUNDOS.length]; if (tema !== C) { C = tema; cache.clear(); }
      T += dt; const foco = s.crash ? s.crash.piloto : s;
      camX = s.crash ? lerp(s.x, foco.x, Math.min(1, s.crash.t)) : s.x; px = w * (w < h ? .22 : .27); baseY = h * (w < h ? .64 : .72);
      const meta = arcen(camX) + Math.max(0, foco.y - arcen(camX) - 90) * .6;
      if (camY === null || Math.abs(camY - meta) > 900) camY = meta; camY += (meta - camY) * Math.min(1, 6 * dt); gx = foco.y + 60;
      yo.s = s; yo.piel = piel; anima(yo, input, dt, activo);
      for (const r of rivales) { r.giro ??= 0; r.pose ??= { de: 0, atras: 0 }; r.piel ??= aspecto(r); anima(r, {}, dt, activo); }
      if (activo && !s.air && !s.crash && s.v > 90 && (input.gas || s.turboOn) && Math.random() < dt * 42) polvo(s.x - HB - 10, groundH(s.x - HB), 1, -s.v * .15, C.polvo, s.turboOn ? 12 : 8);

      if (activo) for (const q of [yo, ...rivales]) if (q.s.turboOn && !q.s.crash && q.piel.estela === 'barro' && Math.random() < dt * 45) trozos(q.s.x - HB - 24, q.s.y + 24, 2, ['#5b3a22', '#80573a'], .55);
      if (activo && s.zona === 'barro' && !s.air && !s.crash && s.v > 60 && Math.random() < dt * 40) { trozos(s.x + (s.rel < .16 ? HB : -HB), groundH(s.x) + 4, 2, ['#5b3a22', '#80573a'], .5); parts.slice(-2).forEach(p => { p.k = 'gota'; }); }

      c.save(); if (s.shake > 0) c.translate(R(-9, 9) * Z * s.shake * 2, R(-7, 7) * Z * s.shake * 2);
      cielo(c); const hor = baseY + Math.max(-60, Math.min(120, (camY - 40) * .12)) * Z;
      if (C.id === 'noche') { cohetes(c); c.globalAlpha = .22; }
      for (let i = 0; i < (C.id === 'desierto' ? 3 : 6); i++) sprite(c, NUBE, 'nube', mod(i * 330 * Z + hash(i + 8) * 200 * Z - camX * .05 * Z - T * 6 * Z, W + 300 * Z) - 150 * Z, h * (.16 + hash(i + 2) * .2), 0, [.6, .9, .75][i % 3]);
      c.globalAlpha = 1; if (C.id !== 'noche') for (let i = 0; i < 2; i++) sprite(c, NUBE, 'globo', mod(W * (.35 + i * .55) - camX * .09 * Z, W + 200 * Z) - 100 * Z, h * (.36 + i * .07) + Math.sin(T * .8 + i) * 7 * Z, 0, .8 - i * .25);
      capa(c, 'lejanas', 1700, 290, .06, hor - 70 * Z, lejanas); capa(c, 'colinas', 2000, 240, .2, hor + 15 * Z, colinas);
      const x0 = camX - px / Z - 60, x1 = camX + (w - px) / Z + 60, secs = tramosEntre(x0 - 200, x1 + 200);
      arcenes(c, x0, x1); arco(c, 120, 'SALIDA', '#e63946'); arco(c, s.metaX, 'META', '#2f6fe4');
      pista(c, x0, x1, secs);
      const mx = X(s.metaX); for (let i = 0; i < 24; i++) { const k = i % 12, f = i < 12 ? 0 : 1; c.fillStyle = (k + f) % 2 ? '#fff' : INK; c.fillRect(mx + (k - 6) * 15 * Z, Y(groundH(s.metaX)) + f * 9 * Z, 15.5 * Z, 9.5 * Z); }
      for (const q of secs) { zona(c, q, s, rivales.map(r => r.s)); if (q.fin) continue; if (q.pit) foso(c, q, false); rampa(c, q); cartel(c, q);
        for (const o of q.items) { oval(c, X(o.x), Y(q.level) + 2 * Z, o.w * .56 * Z, 6 * Z, 'rgba(43,29,58,.28)'); sprite(c, OBST, o.tipo, X(o.x), Y(q.level), o.tipo === 'piedras' ? o.k % 2 : o.tipo === 'hoguera' ? Math.floor(T * 7 + o.k) % 2 : 0); } }
      recogibles(c, s, secs); for (const r of rivales) if (r.trampas) trampas(c, r); if (pelea) trampas(c, { tira: 'charco', trampas: pelea.charcos.map(q => ({ x: q.x, ox: q.ox, oy: groundH(q.x) + q.oy, t: .45 + Math.max(0, reloj - q.t), h: q.ya[pelea.id] || q.de === pelea.id ? 2 : 0 })) }); for (let i = rivales.length; i--;) moto(c, rivales[i], activo);
      moto(c, yo, activo); if (pelea) for (const g of pelea.globos) { const q = pelea.vuela(g, reloj); c.save(); c.translate(X(q.x), Y(q.y)); c.scale(Z, Z); c.rotate(T * 7); circ(c, 0, 0, 17, INK); circ(c, 0, 0, 14, '#35a7ff'); circ(c, -5, -5, 4, '#d5f3ff'); poly(c, [[-5, 13], [5, 13], [0, 21]], '#35a7ff', INK, 2); c.restore(); }
      if (activo && !s.crash && !s.meta) indicador(c, s); for (const q of secs) if (q.pit) foso(c, q, true); pintaParts(c, dt); clima(c, x0, x1); rivales.forEach((q, i) => nombre(c, q, i));
      if ((s.turboOn || s.reb && !s.air) && activo) { c.strokeStyle = s.turboOn ? 'rgba(255,255,255,.7)' : 'rgba(144,224,239,.55)'; c.lineWidth = 3 * Z; c.lineCap = 'round'; for (let i = 0; i < 7; i++) { const y = R(.2, .8) * h, x = R(0, w), l = R(80, 200) * Z; c.beginPath(); c.moveTo(x, y); c.lineTo(x + l, y); c.stroke(); } }
      c.restore();
    },
  };
}

// Dibujo pequeño de una pieza para el constructor de pistas (moto-constructor.js). que: 0 rampa, 1 obstáculo, 2 camino, 3 el salto entero
export function pintaPieza(c, w, h, que, id, obst = '') {
  c.clearRect(0, 0, w, h); const y0 = h * .86, tierra = pts => { c.beginPath(); c.moveTo(0, h); pts.forEach(p => c.lineTo(...p)); c.lineTo(w, h); c.closePath(); c.fillStyle = '#c98a52'; c.fill(); line(c, INK, Math.max(1.5, h * .035), ...pts); };
  const foso = (F, a, b) => { c.fillStyle = F.pared; c.fillRect(a, y0, b - a, h - y0); c.fillStyle = F.c; c.fillRect(a, y0 + h * .03, b - a, h - y0); line(c, F.l, h * .04, [a, y0 + h * .03], [b, y0 + h * .03]); };
  const cosa = (x, z) => { const D = OBST[obst || id]; c.save(); c.translate(x, y0); c.scale(z, z); D.d(c, 0); c.restore(); };
  if (que === 2) { // el perfil del camino, y lo que se pisa
    const n = 60, f = { '': () => 0, cuesta: u => .62 * Math.sin(Math.PI * u) ** 2, baches: u => .16 * (1 - Math.cos(u * TAU * 5)) / 2, barro: () => 0, hielo: () => 0, dunas: u => .4 * (1 - Math.cos(u * TAU * 3)) / 2, balancin: () => 0 }[id], pts = Array.from({ length: n + 1 }, (_, i) => [w * i / n, y0 - h * .1 - h * f(i / n)]);
    tierra(pts); if (id === 'barro' || id === 'hielo') { box(c, w * .14, y0 - h * .12, w * .72, h * .14, h * .06, id === 'barro' ? '#5b3a22' : '#8fd4f7', INK, h * .03); for (const q of [.3, .5, .7]) line(c, id === 'barro' ? '#a9784c' : '#ffffff', h * .03, [w * q - h * .05, y0 - h * .05], [w * q + h * .05, y0 - h * .08]); } return;
  }
  if (que === 1) { tierra([[0, y0], [w, y0]]); if (OBSTACULOS[id].foso) foso(FOSOS[id], w * .18, w * .82); else cosa(w / 2, Math.min(w * .8 / OBSTACULOS[id].w, h * .68 / OBSTACULOS[id].h)); return; }
  const R = RAMPAS[id], largo = R.L + R.top, z = Math.min(w * (que ? .5 : id === 'doble' ? .55 : .8) / largo, h * .7 / R.H), x0 = que || id === 'doble' ? w * .04 : (w - largo * z) / 2, x1 = x0 + largo * z, S = { tipo: id }, pts = Array.from({ length: 31 }, (_, i) => { const u = i / 30 * largo; return [x0 + u * z, y0 - R.H * z * (u < R.L ? perfil(S, u / R.L) : 1)]; });
  tierra([[0, y0], [w, y0]]); poly(c, [[x0, y0], ...pts, [x1, y0]], { gigante: '#e63946', pared: '#8b45d6', muelle: '#ff8fc7', tierra: '#d99a5c', doble: '#d99a5c' }[id] || '#e2ab6c', INK, h * .035); line(c, '#fff3b0', h * .035, ...pts.map(p => [p[0], p[1] + h * .035]));
  if (!que && id === 'doble') poly(c, [[x1 + w * .06, y0], [x1 + w * .06, y0 - h * .34], [w, y0]], '#d99a5c', INK, h * .035); // el montículo donde se cae
  if (que) { if (OBSTACULOS[obst].foso) foso(FOSOS[obst], x1 + w * .04, w * .95); else cosa(x1 + (w - x1) * .52, Math.min((w - x1) * .86 / OBSTACULOS[obst].w, h * .5 / OBSTACULOS[obst].h)); }
}
