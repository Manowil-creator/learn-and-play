// Los gorros de la rana (v4.73): dibujos y armario. Cuáles hay y cuándo se ganan, en rana.js.
import { GORROS, suma, ganados, gorroDe, ponGorro } from './rana.js';
import { ESTRELLA } from './moto-mapa.js';
import { sfx, haptic } from './audio.js';

const K = '#1d1440';
const forma = (c, fill, f, g = 4) => { c.beginPath(); f(c); c.fillStyle = fill; c.fill(); if (g) { c.strokeStyle = K; c.lineWidth = g; c.lineJoin = c.lineCap = 'round'; c.stroke(); } };
const bola = (c, x, y, r, col, g = 3.5) => forma(c, col, q => q.arc(x, y, r, 0, 7), g);
const raya = (c, col, g, f) => { c.strokeStyle = col; c.lineWidth = g; c.lineJoin = c.lineCap = 'round'; c.beginPath(); f(c); c.stroke(); };
const estrella = (c, x, y, r, col) => forma(c, col, q => { for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, d = i % 2 ? r * .45 : r; q.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d); } q.closePath(); }, 0);
// Origen: el centro de la cabeza, entre los ojos (que llegan a y = -18). Hacia arriba, negativo
const DIBUJO = {
  flor(c, t) { c.translate(34, -16); c.rotate(.2 + Math.sin(t * 2) * .06); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; bola(c, Math.cos(a) * 14, Math.sin(a) * 14, 10, i % 2 ? '#ff9ecb' : '#ff6fae'); } bola(c, 0, 0, 9, '#ffd23f'); },
  gorra(c) { forma(c, '#e8483f', q => { q.moveTo(-36, -8); q.bezierCurveTo(-36, -56, 36, -56, 36, -8); q.closePath(); }); forma(c, '#2f7bd6', q => { q.moveTo(-4, -10); q.quadraticCurveTo(44, -24, 72, -4); q.quadraticCurveTo(40, 4, -4, -2); q.closePath(); }); bola(c, 0, -45, 5, '#2f7bd6'); estrella(c, -12, -24, 10, '#ffd23f'); },
  lana(c, t) { forma(c, '#8a5cf6', q => { q.moveTo(-36, -12); q.bezierCurveTo(-34, -66, 34, -66, 36, -12); q.closePath(); }); raya(c, '#ffd23f', 6, q => { q.moveTo(-31, -30); for (let i = 1; i <= 8; i++) q.lineTo(-31 + i * 7.75, -30 - (i % 2) * 9); }); forma(c, '#fff', q => q.roundRect(-43, -18, 86, 17, 8)); bola(c, Math.sin(t * 3) * 2, -60, 12, '#ff6fae'); },
  fiesta(c, t) { forma(c, '#ff6fae', q => { q.moveTo(-28, -8); q.lineTo(2, -84); q.lineTo(30, -8); q.quadraticCurveTo(0, 2, -28, -8); }); c.save(); c.beginPath(); c.moveTo(-28, -8); c.lineTo(2, -84); c.lineTo(30, -8); c.clip(); [[-26, -26, '#ffd23f'], [-16, -48, '#5fd6ff'], [-28, -8, '#5fd6ff']].forEach(([a, b, col]) => raya(c, col, 7, q => { q.moveTo(a, b + 12); q.lineTo(-a + 4, b - 6); })); c.restore(); bola(c, 2, -84, 9 + Math.sin(t * 5), '#ffd23f'); },
  chef(c) { [[-26, -48, 20], [26, -48, 20], [0, -60, 24]].forEach(([x, y, r]) => bola(c, x, y, r, '#fff')); forma(c, '#fff', q => { q.moveTo(-32, -44); q.lineTo(-28, -6); q.quadraticCurveTo(0, 2, 28, -6); q.lineTo(32, -44); }); raya(c, '#c9d3e0', 4, q => { [-12, 0, 12].forEach(x => { q.moveTo(x, -34); q.lineTo(x, -18); }); }); },
  vaquero(c) { forma(c, '#b9783f', q => { q.moveTo(-32, -12); q.bezierCurveTo(-32, -70, -10, -62, 0, -52); q.bezierCurveTo(10, -62, 32, -70, 32, -12); q.closePath(); }); forma(c, '#b9783f', q => { q.moveTo(-72, -28); q.quadraticCurveTo(-50, -6, 0, -10); q.quadraticCurveTo(50, -6, 72, -28); q.quadraticCurveTo(56, 8, 0, 6); q.quadraticCurveTo(-56, 8, -72, -28); }); raya(c, '#7a3f1d', 8, q => { q.moveTo(-30, -18); q.quadraticCurveTo(0, -12, 30, -18); }); estrella(c, 0, -28, 10, '#ffd23f'); },
  pirata(c) { forma(c, '#3a3358', q => { q.moveTo(-64, -4); q.quadraticCurveTo(-50, -34, -26, -42); q.quadraticCurveTo(0, -74, 26, -42); q.quadraticCurveTo(50, -34, 64, -4); q.quadraticCurveTo(0, -22, -64, -4); }); raya(c, '#ffd23f', 5, q => { q.moveTo(-56, -11); q.quadraticCurveTo(0, -28, 56, -11); }); bola(c, 0, -42, 10, '#fff', 0); c.fillStyle = '#fff'; c.fillRect(-5, -36, 10, 8); [-1, 1].forEach(k => bola(c, k * 4, -43, 2.7, '#3a3358', 0)); },
  mago(c, t) { forma(c, '#3f4fc4', q => { q.moveTo(-32, -8); q.quadraticCurveTo(-14, -50, 12, -92); q.quadraticCurveTo(14, -50, 32, -8); q.closePath(); }); forma(c, '#3f4fc4', q => q.ellipse(0, -7, 58, 11, 0, 0, 7)); raya(c, '#ffd23f', 6, q => { q.moveTo(-28, -15); q.quadraticCurveTo(0, -9, 28, -15); }); [[-8, -34, 8], [10, -52, 6], [12, -28, 5]].forEach(([x, y, r], i) => estrella(c, x, y, r * (1 + Math.sin(t * 4 + i * 2) * .18), '#ffd23f')); estrella(c, 12, -94, 11, '#fff3b0'); },
  espacio(c, t) { c.lineCap = 'round'; raya(c, K, 9, q => { q.moveTo(0, -46); q.lineTo(0, -66); }); raya(c, '#dfe8f2', 4, q => { q.moveTo(0, -46); q.lineTo(0, -66); }); bola(c, 0, -70, 8, Math.sin(t * 6) > 0 ? '#ff5d5d' : '#ffd23f'); c.fillStyle = 'rgba(190,235,255,.28)'; c.beginPath(); c.ellipse(0, 28, 84, 76, 0, 0, 7); c.fill(); c.strokeStyle = K; c.lineWidth = 9; c.stroke(); c.strokeStyle = '#f2f7fb'; c.lineWidth = 4.5; c.stroke(); raya(c, 'rgba(255,255,255,.85)', 7, q => q.arc(0, 28, 64, Math.PI * 1.08, Math.PI * 1.28)); },
  corona(c, t) { forma(c, '#ffc21a', q => { q.moveTo(-38, -4); q.lineTo(-44, -48); q.lineTo(-20, -28); q.lineTo(0, -60); q.lineTo(20, -28); q.lineTo(44, -48); q.lineTo(38, -4); q.quadraticCurveTo(0, 6, -38, -4); }); [[-44, -48, '#ff5d8f'], [0, -60, '#5fd6ff'], [44, -48, '#ff5d8f']].forEach(([x, y, col]) => bola(c, x, y, 7, col)); [[-20, '#5fd6ff'], [0, '#ff5d8f'], [20, '#63d471']].forEach(([x, col]) => bola(c, x, -13, 5.5, col, 2.5)); const k = (t * .5) % 1; c.globalAlpha = Math.sin(k * Math.PI); estrella(c, -24 + k * 48, -30, 9, '#fff'); c.globalAlpha = 1; },
  unicornio(c, t) { ['#ff5d8f', '#ffa53d', '#ffd23f', '#63d471', '#5fb8ff', '#a875ff'].forEach((col, i) => bola(c, (i - 2.5) * 15, -14 - Math.sin((i + .5) * Math.PI / 6) * 12 + Math.sin(t * 3 + i) * 1.5, 12, col)); forma(c, '#fff3d6', q => { q.moveTo(-13, -26); q.lineTo(0, -96); q.lineTo(13, -26); q.quadraticCurveTo(0, -18, -13, -26); }); raya(c, '#ffb347', 4, q => { [[-9, -40, 11, -46], [-6, -56, 8, -61], [-3, -72, 5, -76]].forEach(([a, b, x, y]) => { q.moveTo(a, b); q.lineTo(x, y); }); }); estrella(c, 0, -98, 9 + Math.sin(t * 5) * 2, '#fff'); },
};
// Se llama dentro de drawFrogShape. arriba: la lengua está fuera, y el gorro salta para dejarla ver
export function pintaGorro(c, id, t = 0, arriba = false) {
  const f = DIBUJO[id]; if (!f) return;
  c.save(); const suelto = id === 'espacio' || id === 'flor'; c.translate(0, suelto ? -60 : -79); if (arriba && !suelto) { c.translate(0, -12); c.rotate(-.16); } f(c, t); c.restore();
  if (arriba) { raya(c, '#ff6b9d', 13, q => { q.moveTo(0, -2); q.quadraticCurveTo(6, -40, 0, -66); }); bola(c, 0, -70, 13, '#ff8fab', 0); }
}

// El armario: se prueba tocando. Los que faltan se pueden ver puestos y dicen cuántas medallas piden
export function armario(box, lee, guarda, rana, alCambiar) {
  const P = document.createElement('div'); P.className = 'garaje gorros'; let prueba = gorroDe(lee());
  P.innerHTML = `<div class="g-cab"><button class="g-sale">◀ Volver</button><h3>Gorros</h3><b class="g-saldo">${suma(lee())} ${ESTRELLA}</b></div>
  <div class="g-moto"><canvas role="img" aria-label="Tu rana"></canvas><p class="g-falta" role="status"></p></div><div class="g-lado"><div class="g-cosas"></div></div>`;
  box.appendChild(P); const q = s => P.querySelector(s), cv = q('.g-moto canvas'), l = q('.g-cosas');
  const lienzo = (c, id, t, y, z) => { const d = Math.min(2, devicePixelRatio || 1), w = Math.round(c.clientWidth * d), h = Math.round(c.clientHeight * d); if (!w || !h) return; if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } const x = c.getContext('2d'); x.clearRect(0, 0, w, h); const k = Math.min(w / 200, h / z); rana(x, w / 2, h * y, k, 'idle', t, id); };
  function todo() {
    const p = lee(), m = suma(p), suyos = ganados(p).map(g => g.id), lleva = gorroDe(p);
    l.innerHTML = [{ id: '', n: 'Sin gorro', m: 0 }, ...GORROS].map(g => { const si = !g.id || suyos.includes(g.id); return `<button data-id="${g.id}" class="${lleva === g.id ? 'lleva' : ''}" aria-pressed="${prueba === g.id}"><canvas></canvas><span>${g.n}</span><small>${lleva === g.id ? 'Puesto' : !g.id ? '&nbsp;' : si ? 'Es tuyo' : `${g.m} ${ESTRELLA}`}</small></button>`; }).join('');
    l.querySelectorAll('button').forEach(b => { const id = b.dataset.id; lienzo(b.querySelector('canvas'), id, 0, .77, 240);
      b.onclick = () => { prueba = id; const x = lee(); if (ponGorro(x, id)) { guarda(x); alCambiar(id); sfx('pop'); haptic(12); } else sfx('click'); const y = l.scrollTop; todo(); l.scrollTop = y; }; });
    const g = GORROS.find(x => x.id === prueba), falta = g ? g.m - m : 0; q('.g-falta').textContent = falta > 0 ? `Te ${falta === 1 ? 'falta 1 medalla' : `faltan ${falta} medallas`}` : g ? g.n : 'Sin gorro';
  }
  const t0 = performance.now(), anima = () => { if (!P.isConnected) return; lienzo(cv, prueba, (performance.now() - t0) / 1000, .76, 245); requestAnimationFrame(anima); };
  q('.g-sale').onclick = () => { sfx('click'); P.remove(); }; P.onclick = e => e.stopPropagation(); todo(); l.querySelector('.lleva')?.scrollIntoView({ block: 'nearest' }); anima();
}
