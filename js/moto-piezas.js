// Cómo se dibujan las piezas de la moto (v4.87): lo que echa con el turbo, lo de detrás, lo de delante y las llantas. Solo cambian el aspecto.
// Mismas medidas que drawBike (moto-escena.js): mira a la derecha y el origen está en el suelo, entre las ruedas. P: los colores de quien la lleva
const INK = '#2b1d3a', TAU = Math.PI * 2, ARCO = ['#ff5964', '#ff9f1c', '#ffe066', '#5cd65c', '#35a7ff', '#a86bea'];
const circ = (c, x, y, r, col, w = 0) => { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = col; c.fill(); if (w) { c.strokeStyle = INK; c.lineWidth = w; c.stroke(); } };
const poly = (c, p, col, w = 2) => { c.beginPath(); p.forEach(q => c.lineTo(...q)); c.closePath(); c.fillStyle = col; c.fill(); if (w) { c.strokeStyle = INK; c.lineWidth = w; c.lineJoin = 'round'; c.stroke(); } };
const line = (c, col, w, ...p) => { c.beginPath(); p.forEach(q => c.lineTo(...q)); c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.stroke(); };
const curva = (c, d, col, w = 2) => { const p = new Path2D(d); c.fillStyle = col; c.fill(p); if (w) { c.strokeStyle = INK; c.lineWidth = w; c.lineJoin = 'round'; c.stroke(p); } };
const estrella = (c, x, y, r, col, w = 0) => poly(c, Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .46 : r; return [x + Math.cos(a) * q, y + Math.sin(a) * q]; }), col, w);

// Bolitas que salen del escape y se van abriendo. f(x, y, edad de 0 a 1, número)
const chorro = (t, n, L, abre, f) => { for (let i = 0; i < n; i++) { const e = (t * 2.4 + i / n) % 1, a = Math.sin(i * 2.4 + 1); f(-e * L, a * abre * (.25 + e), e, i); } };
const ECHA = {
  fuego(c, t) { const f = 48 + 14 * Math.sin(t * 47); [['#ff5964', 1], ['#ff9f1c', .72], ['#fff3b0', .4]].forEach(([col, q]) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, -8 * q); c.quadraticCurveTo(-f * .5 * q, -9 * q, -f * q, 0); c.quadraticCurveTo(-f * .5 * q, 9 * q, 0, 8 * q); c.fill(); }); },
  barro(c, t) { chorro(t, 16, 92, 34, (x, y, e, i) => circ(c, x, y - 18 * Math.sin(e * 3), (i % 3 + 4.5) * (1.15 - e * .5), i % 2 ? '#80573a' : '#5b3a22', 1.4)); },
  burbujas(c, t) { chorro(t, 11, 96, 24, (x, y, e, i) => { const r = 3 + e * (6 + i % 4); c.globalAlpha *= 1; circ(c, x, y, r, 'rgba(160,232,255,.55)'); c.strokeStyle = '#fff'; c.lineWidth = 1.6; c.stroke(); circ(c, x - r * .35, y - r * .35, r * .22, '#fff'); }); },
  estrellas(c, t) { chorro(t, 10, 96, 24, (x, y, e, i) => { c.save(); c.translate(x, y); c.rotate(t * 4 + i); estrella(c, 0, 0, 9.5 - e * 4, i % 3 ? '#ffd23f' : '#fff', 1.4); c.restore(); }); },
  confeti(c, t) { chorro(t, 22, 100, 32, (x, y, e, i) => { c.save(); c.translate(x, y); c.rotate(t * 6 + i * 2); c.fillStyle = ARCO[i % 6]; c.fillRect(-4, -2.4, 8, 4.8); c.restore(); }); },
  rayos(c, t) { const k = Math.floor(t * 18); for (let r = 0; r < 3; r++) { const p = [[0, 0]]; for (let i = 1; i < 7; i++) p.push([-i * 14, (r - 1) * i * 4 + Math.sin(k * 3.7 + i * 5.1 + r * 2) * 9]); line(c, '#2f6fe4', 6, ...p); line(c, '#8be9ff', 3.2, ...p); line(c, '#fff', 1.2, ...p); } },
  arcoiris(c, t) { for (let i = 0; i < 6; i++) { const p = []; for (let x = 0; x <= 96; x += 8) p.push([-x, (i - 2.5) * (2.2 + x * .022) + Math.sin(t * 14 - x * .07) * x * .07]); line(c, ARCO[i], 3.6 + .6, ...p); } },
};
// Con el origen en la boca del escape
export function echa(c, id, t) { c.save(); c.translate(-44, -54); c.rotate(.32); (ECHA[id] || ECHA.fuego)(c, t); c.restore(); }

export const DETRAS = {
  bandera(c, P) { line(c, INK, 4.4, [-44, -66], [-58, -128]); line(c, '#dfe5ec', 2, [-44, -66], [-58, -128]); curva(c, 'M-58-127C-70-134-80-120-94-127L-89-103C-76-97-66-110-53-104Z', P.a, 2.2); estrella(c, -73.5, -115.5, 7.5, '#fff', 1.2); },
  aleron(c, P) { [[-36, -44], [-50, -62]].forEach(([a, b]) => { line(c, INK, 5, [a, -66], [b, -94]); line(c, '#8f99a8', 2.4, [a, -66], [b, -94]); }); poly(c, [[-80, -104], [-34, -96], [-32, -89], [-78, -92]], P.c, 2.4); poly(c, [[-85, -113], [-76, -113], [-73, -84], [-82, -84]], P.a, 2.2); },
  globos(c) { [[-84, -116, '#ff5964'], [-60, -130, '#35a7ff'], [-62, -106, '#ffd23f']].forEach(([x, y, col]) => { line(c, INK, 1.4, [-48, -68], [x, y + 13]); c.beginPath(); c.ellipse(x, y, 11, 13.5, 0, 0, TAU); c.fillStyle = col; c.fill(); c.strokeStyle = INK; c.lineWidth = 2; c.stroke(); circ(c, x - 4, y - 5, 2.6, 'rgba(255,255,255,.85)'); }); },
  cola(c) { curva(c, 'M-46-62C-66-58-72-76-70-94C-69-108-84-112-92-122C-104-100-102-74-84-58C-72-48-54-48-44-54Z', '#f08a3c', 2.3); curva(c, 'M-92-122C-84-112-71-108-70-96C-78-104-90-98-99-99C-98-108-96-116-92-122Z', '#fff', 1.8); },
  alas(c) { curva(c, 'M-26-64C-36-92-62-108-98-108C-92-102-90-98-91-95C-85-94-82-90-82-87C-76-86-73-82-73-79C-62-78-52-62-32-56Z', '#fff', 2.3); line(c, '#b9cbe0', 2, [-80, -97], [-52, -82], [-38, -64]); line(c, '#b9cbe0', 2, [-72, -87], [-54, -77]); },
};
export const DELANTE = {
  faros(c) { line(c, INK, 5, [24, -76], [44, -80]); [[33, -81], [47, -77]].forEach(([x, y]) => { circ(c, x, y, 8, '#dfe5ec', 2.2); circ(c, x + 1, y, 5, '#ffe58a'); circ(c, x - .6, y - 2, 1.5, '#fff'); }); },
  ojos(c, P) { [[31, -83], [46, -79]].forEach(([x, y]) => { circ(c, x, y, 9.6, '#fff', 2.2); circ(c, x + 3, y + 1, 4.8, INK); circ(c, x + 1.6, y - 1.2, 1.6, '#fff'); }); line(c, INK, 6, [22, -96], [38, -93]); line(c, P.a, 3, [22, -96], [38, -93]); },
  dientes(c) { curva(c, 'M28-55C40-52 54-48 64-41C60-30 42-32 30-41Z', '#7a1f3d', 2.3); poly(c, [[31, -54], [35, -45], [39, -51.5], [43, -42.5], [47, -49], [51, -40], [55, -46], [59, -38.5], [62.5, -42]], '#fff', 1.4); poly(c, [[33, -40], [38, -44], [42, -36], [46, -41], [51, -34.5]], '#fff', 1.2); },
  cristal(c, P) { curva(c, 'M26-74C30-96 40-106 50-110C52-94 50-78 42-66Z', 'rgba(150,225,255,.72)', 2.4); line(c, '#fff', 3, [37, -93], [34, -78]); line(c, P.a, 4, [27, -73], [42, -66]); },
  cuernos(c) { curva(c, 'M30-72C44-72 52-82 50-102C64-88 60-62 36-60Z', '#fff3d6', 2.3); curva(c, 'M24-73C34-76 38-86 34-102C48-92 48-70 30-64Z', '#fffaf0', 2.3); [[46, -76], [51, -84]].forEach(([x, y]) => line(c, '#d9b98a', 2, [x, y], [x + 6, y + 3])); },
};
// Lo de dentro de la rueda; r, hasta dónde llega
export const LLANTA = {
  disco(c, P, r) { circ(c, 0, 0, r, P.c, 1.4); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; circ(c, Math.cos(a) * r * .62, Math.sin(a) * r * .62, r * .19, INK); } },
  estrella(c, P, r) { circ(c, 0, 0, r, P.d); estrella(c, 0, 0, r * 1.02, '#ffd23f', 1.3); },
  flor(c, P, r) { circ(c, 0, 0, r, '#3c8f4f'); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; circ(c, Math.cos(a) * r * .58, Math.sin(a) * r * .58, r * .37, i % 2 ? '#ff8fc7' : '#ffc4e1', 1); } circ(c, 0, 0, r * .36, '#ffd23f', 1); },
  neon(c, P, r) { circ(c, 0, 0, r, '#150f2a'); ARCO.forEach((col, i) => { c.beginPath(); c.arc(0, 0, r * .82, i / 6 * TAU, (i + .8) / 6 * TAU); c.strokeStyle = col; c.lineWidth = 3.4; c.stroke(); const a = (i + .4) / 6 * TAU; line(c, col, 1.8, [Math.cos(a) * r * .3, Math.sin(a) * r * .3], [Math.cos(a) * r * .68, Math.sin(a) * r * .68]); }); },
};
// Las dos motos nuevas
export const NUEVAS = {
  canguro(c, P) {                                        // cola larga, cabeza con orejas y una cría en la bolsa
    curva(c, 'M-34-64C-56-70-70-54-92-60C-98-62-100-54-94-51C-72-42-54-52-30-50Z', P.c, 2.3);
    [[30, -.35], [39, .05]].forEach(([x, g]) => { c.save(); c.translate(x, -78); c.rotate(g); curva(c, 'M-5 2C-11-16-6-30 0-36C7-28 9-14 5 2Z', P.c, 2.2); curva(c, 'M-2 0C-6-14-3-24 0-28C4-22 5-12 2 0Z', '#ffc9b0', 0); c.restore(); });
    curva(c, 'M12-64C20-84 42-88 52-74C60-71 71-66 71-59C70-50 50-48 40-50C32-46 20-46 14-50Z', P.c, 2.4); curva(c, 'M50-63C58-66 70-63 70-58C68-52 54-51 46-53Z', '#fff3e0', 0); circ(c, 69, -61.5, 4, INK); circ(c, 45, -70, 4.6, '#fff', 1.4); circ(c, 46.6, -69.6, 2.4, INK);
    circ(c, 9, -62, 8, P.c, 2); [[3, -69], [14, -70]].forEach(([x, y]) => circ(c, x, y, 3.4, P.c, 1.6)); circ(c, 11, -62, 1.5, INK); curva(c, 'M-4-58C4-54 14-54 21-58C23-46 14-41 7-42C0-42-5-47-4-58Z', '#ffe0c2', 2);
  },
  bufalo(c, P) {                                         // melena, cuernos grandes y anilla
    curva(c, 'M-44-66C-36-80-26-72-20-80C-14-72-6-78 0-70L2-60L-36-58Z', '#5a3520', 2.2);
    curva(c, 'M10-66C12-86 34-92 48-82C58-76 68-62 66-48C64-38 48-36 40-42C26-38 12-46 10-66Z', P.c, 2.5); curva(c, 'M12-72C14-92 36-98 48-84C44-78 42-84 38-76C34-84 30-76 27-72C24-80 18-72 12-72Z', '#5a3520', 2.2);
    curva(c, 'M24-78C10-86 10-104 24-112C22-102 26-96 36-88Z', '#fff3d6', 2.2); curva(c, 'M44-84C58-86 64-98 58-112C74-102 74-82 54-74Z', '#fff3d6', 2.2);
    curva(c, 'M48-58C58-62 68-56 67-48C65-38 50-37 45-44Z', '#e9c9a8', 2); circ(c, 60, -52, 1.9, INK); c.beginPath(); c.arc(62, -43, 5, 0, TAU); c.strokeStyle = INK; c.lineWidth = 4; c.stroke(); c.strokeStyle = '#ffd23f'; c.lineWidth = 2; c.stroke();
    circ(c, 43, -67, 4.6, '#fff', 1.4); circ(c, 44.6, -66.4, 2.5, INK); line(c, INK, 2.6, [37, -74], [48, -71]);
  },
};
