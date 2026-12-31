// Carreras de coches (v4.62), la pantalla: portada, carrera, escuela, resultado, garaje y mapa.
// Conducción en coches.js, rivales en coches-rivales.js, dibujo en coches-escena.js. Sustituye a «Esquiva el tráfico».
import { shell, text, fxMake, addStars, copaHook, enExperto, letrero, drawStarShape } from './fun.js?v=4.63.0';
import { sfx, haptic, motor, musica, preparaMoto, isMuted, CARRERA } from './audio.js';
import { icon, artPath } from './art.js';
import { rivalSVG } from './rivales.js';
import { retos } from './retos.js';
import { avisa, JUSTO } from './voz.js';
import { TOTAL, KMH, CIRCUITOS, mundoDe, pista, mundo, nivelCarga, NIVEL_CARGA, marcha } from './coches.js';
import { CORREDORES, nuevaCarrera, pasoCarrera, conduce, puesto, clasificacion, medallas, tiempoMedalla } from './coches-rivales.js';
import * as PRENDAS from './coches-prendas.js';
import { escena3d, retrato, cierraRetratos } from './coches-escena.js';
import { nuevaEscuela, guia, DICE, FIN } from './coches-escuela.js';
import { garaje, MONEDA } from './moto-garaje.js';
import { mapa, MERCADOS, AMBIENTE, totalMedallas, ESTRELLA } from './moto-mapa.js';

export const TITULO = 'Carreras de coches';
const KEY = 'learn-and-play-coches', clave = () => { const p = localStorage.getItem('learn-and-play-profile'); return KEY + (p ? '-' + p : ''); };
const { lee, aspecto, saldo, PREMIO, POR_TRUCO, FUEGOS } = PRENDAS, guardado = () => { try { return lee(JSON.parse(localStorage.getItem(clave()) || '{}')); } catch { return lee({}); } };
const seg = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`, dec = t => t.toFixed(1).replace('.', ',') + ' s';
const AMBIENTES = [MERCADOS[1], AMBIENTE[1], AMBIENTE[2], AMBIENTE[3]]; // playa, nieve, desierto y noche
const COL_PUESTO = ['#ffd23f', '#e8edf3', '#ffb27a', '#ffffff', '#ffffff'], COL_CARGA = ['#ffffff', '#4fc3ff', '#ff9f1c', '#ff5ce0'];
const CARRILES = [-5, 0, 5];

// Lo que el garaje necesita para vender coches en vez de motos
function pintaCosa(cv, piel, solo, giro) {
  if (solo !== 'fuego') return retrato(cv, piel, solo, giro || .6);
  const d = Math.min(2, devicePixelRatio || 1), w = cv.width = Math.round(cv.clientWidth * d), h = cv.height = Math.round(cv.clientHeight * d), c = cv.getContext('2d'), n = piel.fuego.length;
  piel.fuego.forEach((q, i) => { const k = 1 - i / n * .75, x = w * .86, y = h / 2, a = h * .36 * k, l = w * .74 * k; c.fillStyle = q; c.beginPath(); c.moveTo(x, y - a); c.quadraticCurveTo(x - l * .6, y - a, x - l, y); c.quadraticCurveTo(x - l * .6, y + a, x, y + a); c.quadraticCurveTo(x + a * .9, y, x, y - a); c.fill(); if (!i) { c.lineWidth = 3 * d; c.strokeStyle = '#1d1440'; c.stroke(); } });
}
const KIT = { ...PRENDAS, fichas: [['modelo', 'Coches'], ['color', 'Colores'], ['casco', 'Cascos'], ['fuego', 'Turbo']], pinta: pintaCosa, solo: k => k === 'casco' || k === 'fuego' ? k : '', ellas: [], que: 'Tu coche', paso: .02 };

export function carreras(app, back) {
  const g = guardado(), guarda = () => { try { localStorage.setItem(clave(), JSON.stringify(g)); } catch {} }, copa = !!copaHook.fn;
  const { cv, ctx, hud, start } = shell(app, TITULO, icon('car'), back), box = cv.parentElement, d = () => devicePixelRatio, fx = fxMake(), R = retos(box);
  const lienzo = document.createElement('canvas'); lienzo.className = 'coches-3d'; lienzo.setAttribute('aria-hidden', 'true'); box.insertBefore(lienzo, cv); cv.style.position = 'relative'; box.classList.add('con-coches');
  const E3 = escena3d(lienzo); if (!E3) { hud.textContent = 'Este dispositivo no puede dibujar las carreras en 3D.'; start.style.display = 'none'; return; }
  let final = false, nivel = copa ? Math.min(g.max, copaHook.coches || 3) : g.max, fallos = 0, piel = aspecto(g.puesto), C, pieles, modo = 'portada', cuenta = 0, aviso = '', avisoT = 0, ultimo = 0, res = null, last = performance.now(), chirrido = 0, escala = 1, lento = 0, medidos = 0, salidaT = -9, vueltaT = 0, E = null, espera = false, luz = '';
  const son = musica(156, CARRERA), ruge = motor('dos'), I = { izquierda: false, derecha: false, derrapa: false, turbo: false, truco: false }, DEMO = { linea: 0, fallo: 0, visto: -1, pinta: 1 };
  const di = (t, s = 1.4) => { aviso = t; avisoT = s; }, quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const novato = () => !copa && !g.esc && g.max === 1 && !g.med[1];

  function nueva(o = {}) { C = nuevaCarrera(nivel, { facil: copa, fallos, ...o }); pieles = [piel, ...C.rivales.map(r => aspecto(r))]; ultimo = puesto(C); vueltaT = 0; arco = null; prox = 7; final = false; gotas = []; E3.reset(); }
  // ---- Nivel experto: un arco con tres respuestas a lo ancho de la pista ----
  let arco = null, prox = 7;
  function reto(dt) {
    if (!enExperto() || C.yo.llega || C.yo.agua) return;
    if (!arco) { prox -= dt; if (prox <= 0 && C.total - C.yo.s > 330) { const s = C.yo.s + (R.curso <= 2 ? 215 : 170); if (C.T.fosos.every(f => { const x = s % C.T.L; return x < f.a - 45 || x > f.b + 12; })) arco = { s, ops: R.nueva().ops }; else prox = .6; } return; }
    if (C.yo.s < arco.s) return; const i = CARRILES.reduce((m, x, k) => Math.abs(x - C.yo.d) < Math.abs(CARRILES[m] - C.yo.d) ? k : m, 0), ok = arco.ops[i].ok, [x, y] = E3.donde(C, C.yo) || [cv.width / 2, cv.height / 2]; R.responde(ok); arco = null; prox = 9;
    if (ok) { C.yo.turbo = 100; C.yo.empuje = Math.max(C.yo.empuje, 1.3); sfx('turbo'); fx.pop(x, y, '¡Bien! Turbo lleno', '#4ee06b'); } else { sfx('casi'); fx.pop(x, y, 'No era ese', '#ff9f1c'); }
  }
  function letreros() { // sobre su carril; de lejos o de lado se separan para que se lean los tres
    if (!arco) return; const e = arco.s - C.yo.s; if (e > 150) return;
    const P = CARRILES.map(x => E3.punto(C.T, arco.s, x, 3.4)); if (P.some(p => !p)) return;
    const paso = (P[2][0] - P[0][0]) / 2, u = Math.max(.6 * d(), Math.min(3.2 * d(), Math.abs(paso) / 98)), hueco = Math.max(Math.abs(paso), 98 * u);
    const m = hueco + 52 * u, x = hueco > Math.abs(paso) ? Math.max(m, Math.min(cv.width - m, P[1][0])) : P[1][0];
    P.forEach((p, i) => letrero(ctx, arco.ops[i], x + (i - 1) * hueco, p[1], 92 * u, 56 * u, u));
  }

  // ---- Marcadores ----
  const nombres = Object.fromEntries(CORREDORES.map(r => [r.id, r.corto])), caras = Object.fromEntries(CORREDORES.map(q => { const im = new Image(); im.src = 'data:image/svg+xml,' + encodeURIComponent(rivalSVG(q.id, 120, 'feliz')); return [q.id, im]; })), yoCara = document.createElement('canvas'); yoCara.width = yoCara.height = 160;
  const cara = (id, x, y, z) => { if (id === 'yo') ctx.drawImage(yoCara, x - z / 2, y - z / 2, z, z); else if (caras[id].complete && caras[id].naturalWidth) ctx.drawImage(caras[id], x - z / 2, y - z / 2, z, z); };
  function plano(x, y, z) { // el circuito en pequeño, con todos encima
    const T = C.T, X = T.pts.map(p => p[0]), Z = T.pts.map(p => p[1]), a = Math.min(...X), b = Math.max(...X), c = Math.min(...Z), e = Math.max(...Z), k = z / Math.max(b - a, e - c), P = (u, v) => [x + (u - (a + b) / 2) * k, y + (v - (c + e) / 2) * k];
    if (!T.camino) { T.camino = new Path2D(); T.pts.forEach((p, i) => T.camino[i ? 'lineTo' : 'moveTo'](p[0], p[1])); T.camino.closePath(); }
    ctx.save(); ctx.translate(...P(0, 0)); ctx.scale(k, k); ctx.lineJoin = 'round'; ctx.lineWidth = 9 * d() / k; ctx.strokeStyle = 'rgba(29,20,64,.8)'; ctx.stroke(T.camino); ctx.lineWidth = 4.5 * d() / k; ctx.strokeStyle = '#fff'; ctx.stroke(T.camino); ctx.restore();
    [...C.rivales.map(r => [r.c, aspecto(r).c, 4.6]), [C.yo, piel.c, 7]].forEach(([q, col, r]) => { const m = mundo(T, q.s, q.d), [u, v] = P(m.x, m.z); ctx.beginPath(); ctx.arc(u, v, r * d(), 0, 7); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = (r > 6 ? 3 : 1.8) * d(); ctx.strokeStyle = r > 6 ? '#fff' : '#1d1440'; ctx.stroke(); });
  }
  // Velocímetro: aguja, marcha y km/h
  let aguja = 0; function reloj(x, y, z, now) {
    const v = C.yo.v, D = d(), [m] = marcha(v, C.T.vel), k = Math.min(1, v / (C.T.vel * 1.36)), A0 = Math.PI * .8, A1 = Math.PI * 1.4, arco = (de, a, l, c) => { ctx.strokeStyle = c; ctx.lineWidth = l; ctx.beginPath(); ctx.arc(x, y, z - 8 * D, A0 + A1 * de, A0 + A1 * a); ctx.stroke(); }; aguja += (k - aguja) * .2; ctx.lineCap = 'butt';
    ctx.fillStyle = 'rgba(29,20,64,.82)'; ctx.beginPath(); ctx.arc(x, y, z, 0, 7); ctx.fill(); ctx.lineWidth = 3 * D; ctx.strokeStyle = '#fff'; ctx.stroke(); arco(0, 1, 7 * D, 'rgba(255,255,255,.22)'); if (aguja > .01) arco(0, aguja, 7 * D, aguja > .76 ? '#ff5964' : aguja > .5 ? '#ff9f1c' : '#4ee06b');
    const a = A0 + A1 * aguja + (aguja > .76 && !quieto ? Math.sin(now / 24) * .03 : 0); ctx.lineCap = 'round'; ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 4 * D; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * z * .42, y + Math.sin(a) * z * .42); ctx.lineTo(x + Math.cos(a) * z * .76, y + Math.sin(a) * z * .76); ctx.stroke();
    text(ctx, String(Math.round(v * KMH)), x, y - 1 * D, 23 * D); text(ctx, 'km/h', x, y + 16 * D, 11 * D, '#9fe8ff'); text(ctx, m + '.ª', x, y + 33 * D, 14 * D, '#ffd23f');
  }
  // Salpicaduras en el cristal: caen y se secan
  let gotas = []; const moja = n => { if (!quieto) for (let i = 0; i < n; i++) gotas.push({ x: Math.random(), y: Math.random() * .8, r: 5 + Math.random() * 15, t: 0, v: .7 + Math.random() * .7 }); if (gotas.length > 40) gotas = gotas.slice(-40); };
  function pintaGotas(dt) { gotas = gotas.filter(q => (q.t += dt) < q.v); for (const q of gotas) { const k = 1 - q.t / q.v, x = q.x * cv.width, y = (q.y + q.t * q.t * .12) * cv.height, z = q.r * d(); ctx.globalAlpha = k * .55; ctx.fillStyle = '#bfe9ff'; ctx.beginPath(); ctx.ellipse(x, y, z * .8, z * (1 + q.t * .5), 0, 0, 7); ctx.fill(); ctx.globalAlpha = k * .8; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x - z * .25, y - z * .35, z * .22, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; }
  // Los botones se llenan como un vaso: TURBO con el depósito y DERRAPE con la carga
  let nivelT = -1, nivelD = ''; const vaso = (b, p, c, f) => { b.style.background = `conic-gradient(${c} ${p}%, ${f} ${p}%)`; };
  function botones() {
    const p = Math.round(C.yo.turbo / 2) * 2; if (p !== nivelT) { nivelT = p; vaso(BOT.turbo, p, 'rgba(255,159,28,.97)', 'rgba(255,236,205,.72)'); BOT.turbo.classList.toggle('turbo-lleno', p >= 100); }
    if (truco) { nivelD = ''; return; } const n = C.yo.der ? nivelCarga(C.yo) : 0, q = C.yo.der ? Math.round(Math.min(1, C.yo.carga / NIVEL_CARGA[2]) * 25) * 4 : 0, k = n + ':' + q; if (k !== nivelD) { nivelD = k; vaso(BOT.derrapa, q, n ? COL_CARGA[n] : '#fff', 'rgba(255,209,102,.94)'); }
  }
  function marcadores(now) {
    const w = cv.width, h = cv.height, D = d(), alto = h > w, yo = C.yo;
    // Con el turbo, los bordes se estiran hacia fuera
    if (E3.prisa > .3 && !quieto && escala > .6) for (const z of [1.035, 1.075]) { ctx.globalAlpha = Math.min(.26, .28 * E3.prisa); ctx.drawImage(lienzo, w / 2 - w * z / 2, h * .47 - h * .47 * z, w * z, h * z); } ctx.globalAlpha = 1;
    if (E3.prisa > .25 && !quieto) { ctx.strokeStyle = `rgba(255,255,255,${.5 * E3.prisa})`; ctx.lineWidth = 2.5 * D; ctx.beginPath(); for (let i = 0; i < 22; i++) { const a = i / 22 * 6.283 + (i * 7.3 + Math.floor(now / 45) * 1.7) % 1 * .28, r = Math.hypot(w, h) / 2, k = .72 + (i * 13.7 + Math.floor(now / 45) * 3.1) % 1 * .2; ctx.moveTo(w / 2 + Math.cos(a) * r * k, h / 2 + Math.sin(a) * r * k); ctx.lineTo(w / 2 + Math.cos(a) * r, h / 2 + Math.sin(a) * r); } ctx.stroke(); }
    letreros();
    for (const r of C.rivales) { const e = r.c.s - yo.s; if (r.c.agua || e < 3 || e > 60) continue; const p = E3.donde(C, r.c, 2.7); if (p) text(ctx, nombres[r.id], p[0], p[1], Math.max(11, 19 - e * .13) * D); }
    botones(); if (E) return;
    const p = puesto(C), conReto = box.classList.contains('con-reto'); text(ctx, p + '.º', (alto ? 48 : conReto ? 196 : 118) * D, (alto ? 116 : conReto ? 92 : 56) * D, 42 * D, COL_PUESTO[p - 1]); const v = Math.min(C.T.vueltas, Math.max(1, Math.floor(yo.s / C.T.L) + 1));
    text(ctx, v === C.T.vueltas ? '¡Última vuelta!' : `Vuelta ${v} de ${C.T.vueltas}`, w / 2, 76 * D, 16 * D, v === C.T.vueltas ? '#ffd23f' : '#fff');
    plano((alto ? 56 : 64) * D, (alto ? 178 : 128) * D, 84 * D);
    // Depósito del turbo, con su nombre: lleno, parpadea
    const lleno = yo.turbo >= 100, bw = Math.min(w * (alto ? .42 : .3), 230 * D), bx = w / 2 - bw / 2, by = 86 * D, bh = 22 * D; ctx.fillStyle = 'rgba(29,20,64,.82)'; ctx.strokeStyle = lleno ? '#ffe28a' : '#fff'; ctx.lineWidth = 2.5 * D; ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, bh / 2); ctx.fill(); ctx.stroke();
    if (yo.turbo > 4) { const y = ctx.createLinearGradient(bx, 0, bx + bw, 0); y.addColorStop(0, '#ff5964'); y.addColorStop(.6, '#ff9f1c'); y.addColorStop(1, '#ffe066'); ctx.fillStyle = lleno && Math.floor(now / 140) % 2 ? '#fff3b0' : y; ctx.beginPath(); ctx.roundRect(bx + 4 * D, by + 4 * D, Math.max(bh - 8 * D, (bw - 8 * D) * yo.turbo / 100), bh - 8 * D, bh / 2 - 4 * D); ctx.fill(); }
    text(ctx, lleno ? '¡TURBO LLENO!' : `TURBO ${Math.round(yo.turbo)} %`, w / 2, by + bh / 2 + 5 * D, 14 * D);
    reloj(w - (alto ? 58 : 66) * D, (alto ? 178 : 132) * D, 46 * D, now);
    // Mientras se derrapa, tres casillas sobre el coche: cada una llena da un turbo más largo
    if (yo.der) { const q = E3.donde(C, yo, 2.7); if (q) { const n = nivelCarga(yo), a = 38 * D, x0 = q[0] - a * 1.5 - 4 * D, y = q[1] - 6 * D; for (let k = 0; k < 3; k++) { const de = k ? NIVEL_CARGA[k - 1] : 0, f = Math.max(0, Math.min(1, (yo.carga - de) / (NIVEL_CARGA[k] - de))), x = x0 + k * (a + 4 * D); ctx.fillStyle = 'rgba(29,20,64,.85)'; ctx.beginPath(); ctx.roundRect(x, y, a, 15 * D, 6 * D); ctx.fill(); if (f > .08) { ctx.fillStyle = f === 1 ? COL_CARGA[k + 1] : '#fff'; ctx.beginPath(); ctx.roundRect(x + 3 * D, y + 3 * D, (a - 6 * D) * f, 9 * D, 4 * D); ctx.fill(); } }
      if (n) text(ctx, n === 3 ? '¡SUELTA!' : `Turbo x${n}`, q[0], y - 13 * D, (n === 3 && Math.floor(now / 120) % 2 ? 23 : 18) * D, COL_CARGA[n]); } }
    if (cuenta > 0) { const n = Math.ceil(cuenta / .8), k = 1 + .35 * (cuenta / .8 % 1); text(ctx, String(n), w / 2, h * .42, 88 * D * k, ['#4ee06b', '#ffd23f', '#ff4d5e'][n - 1]); text(ctx, 'Pulsa TURBO justo en ¡YA!', w / 2, h * .42 + 44 * D, 19 * D); }
    else if (C.t < .8) text(ctx, '¡YA!', w / 2, h * .52, 80 * D, '#4ee06b'); else if (avisoT > 0) text(ctx, aviso, w / 2, h * .34, 27 * D, '#9fe8ff');
    if (yo.agua > 0 || yo.trompo > .3) text(ctx, yo.agua > 0 ? C.T.mundo.foso === 'canon' ? '¡Al fondo del cañón!' : '¡Al agua!' : '¡Trompo!', w / 2, h * .44, 40 * D, '#ffd23f'); else if (yo.fuera && yo.v < C.T.vel * .7 && avisoT <= 0) text(ctx, '¡Vuelve a la pista!', w / 2, h * .33, 26 * D, '#ff9f1c');
  }
  // ---- Lo que pasa en la carrera ----
  function suceso({ c, r, e }) {
    if (!r || Math.abs(c.s - C.yo.s) < 90) E3.suceso(e, C.T, c); if (r) { if (e === 'foso' && Math.abs(c.s - C.yo.s) < 80) di(`¡${r.corto} al ${C.T.mundo.foso === 'canon' ? 'cañón' : 'agua'}!`); return; }
    const q = E3.donde(C, c) || [cv.width / 2, cv.height / 2], [x, y] = [q[0], Math.max(cv.height * .42, q[1] - 10 * d())], pop = (t, col) => fx.pop(x, y, t, col);
    if (e === 'moneda') { sfx('coin'); fx.burst(x, y + 60 * d(), '#ffd23f', 5, 220); } else if (e === 'derrapa') haptic(12); else if (e === 'bache') { sfx('land'); haptic(45); if (avisoT <= 0) pop('¡Bache!', '#ffb27a'); } else if (e === 'charco') { sfx('splash'); haptic(25); moja(9); } else if (e === 'baden') { sfx('pop'); haptic(20); } else if (e === 'pelos') { sfx('coin'); haptic(12); pop('¡Por los pelos!', '#9fe8ff'); } else if (e.startsWith('chispa-')) { sfx('pop'); haptic(15); }
    else if (e.startsWith('mini-')) { const n = +e.slice(5); sfx('turbo'); haptic(25); pop(['¡Derrape!', '¡Gran derrape!', '¡Súper derrape!'][n - 1], COL_CARGA[n]); }
    else if (e === 'acelera') { sfx('turbo'); haptic(20); } else if (e === 'rebufo') { sfx('turbo'); pop('¡Rebufo!', '#9fe8ff'); } else if (e === 'salta') { sfx('publico'); haptic(20); }
    else if (e === 'truco') sfx('whoosh'); else if (e === 'truco-hecho') { sfx('pop'); haptic(15); } else if (e === 'toma') { sfx('land'); haptic(20); }
    else if (e.startsWith('trucos-')) { const n = +e.slice(7); sfx('ovacion'); haptic(35); pop((n > 1 ? `¡${n} trucos!` : '¡Truco!') + ` +${n * POR_TRUCO} monedas`, '#ff8fc7'); }
    else if (e === 'mal') { sfx('bad'); pop('¡Truco sin acabar!', '#ff9f1c'); } else if (e === 'foso') { sfx('splash'); sfx('uy'); haptic(80); E3.sacude(.3); moja(C.T.mundo.foso === 'canon' ? 0 : 24); } else if (e === 'vuelve') pop('¡Arriba, tú puedes!', '#4ee06b');
    else if (e.startsWith('choque-')) { sfx('crash'); haptic(80); E3.sacude(.5); } else if (e.startsWith('roce-')) { sfx('pop'); haptic(20); } else if (e === 'valla') { sfx('crash'); haptic(40); E3.sacude(.3); } else if (e === 'toque') { sfx('land'); haptic(20); }
  }
  function corre(dt) {
    const yo = C.yo; if (cuenta > 0) { const n = Math.ceil(cuenta / .8); cuenta -= dt; if (cuenta <= 0) { sfx('salida'); const a = performance.now() - salidaT; if (a < 420) { yo.empuje = 1.1; sfx('turbo'); di('¡Salida perfecta!'); } } else if (Math.ceil(cuenta / .8) < n) sfx('semaforo'); return; }
    // La salida perfecta también vale si se pulsa un pelín tarde
    if (C.t < .3 && !yo.empuje && I.turbo && performance.now() - salidaT < 300) { yo.empuje = 1.1; di('¡Salida perfecta!'); }
    if (E) { const ev = []; espera = guia(E, C.T, yo, I, dt, ev); if (ev.length) decir(DICE[E.paso][1]); ilumina(); if (E.fin) { acabaEscuela(true); return; } if (espera) return; }
    for (const q of pasoCarrera(C, I, dt)) suceso(q); reto(dt); avisoT = Math.max(0, avisoT - dt);
    if (yo.der && !yo.aire && (chirrido -= dt) <= 0) { chirrido = .24; sfx('goma'); }
    if (E) return; const p = puesto(C); if (p !== ultimo && C.t > 2.5 && !yo.llega) { const o = clasificacion(C)[p < ultimo ? p : p - 2]; if (o && o.id !== 'yo') di(p < ultimo ? `¡Adelantas a ${o.n}!` : `¡Te pasa ${o.n}!`); } ultimo = p; if (!final && yo.s > C.total - C.T.L) { final = true; son.ritmo(1.13); sfx('semaforo'); di('¡Última vuelta!', 2); }
    if (yo.llega) { if (!vueltaT) { sfx('win'); sfx('ovacion'); haptic(60); fx.fiesta(cv.width); R.quita(); arco = null; } vueltaT += dt; if (vueltaT > 2.2) fin(); }
  }
  function fin() {
    const lugar = puesto(C), m = medallas(C), n = m.filter(Boolean).length, jugada = nivel, antes = saldo(g), t = C.yo.llega, marca = Math.round(t * 10), rec = !g.tpo[nivel] || marca < g.tpo[nivel];
    if (n) g.med[nivel] = Math.max(g.med[nivel] || 0, n); if (rec) g.tpo[nivel] = marca; const abre = m[0] && nivel === g.max && nivel < TOTAL; if (m[0]) g.max = Math.max(g.max, Math.min(TOTAL, nivel + 1)); fallos = m[0] ? 0 : fallos + 1;
    const premio = PREMIO[lugar - 1], cogidas = C.yo.monedas + C.yo.trucos * POR_TRUCO; g.gan += premio + cogidas; guarda();
    const estrellas = Math.max(1, 6 - lugar) + (lugar === 1 && m[2] ? 1 : 0); modo = 'fin'; res = { lugar, m, t, orden: clasificacion(C), premio, cogidas, nuevas: saldo(g) - antes - premio - cogidas, abre, rec, jugada, obj: tiempoMedalla(C.T) };
    retrato(yoCara, piel, 'casco', .4); addStars(estrellas); hud.textContent = `+${estrellas} ${estrellas === 1 ? 'estrella' : 'estrellas'}`; if (m[0] && !copa && nivel < TOTAL) nivel++;
    start.textContent = nivel > jugada ? '▶ ' + CIRCUITOS[nivel - 1].n : '▶ Otra vez'; start.style.display = 'block'; mandos();
  }
  function resultado() {
    const w = cv.width, h = cv.height, D = d(), alto = h > w, k = alto ? Math.min(1.15, w / (400 * D)) : Math.min(1.15, w / (900 * D), h / (400 * D)), u = D * k; ctx.fillStyle = 'rgba(29,20,64,.55)'; ctx.fillRect(0, 0, w, h);
    text(ctx, ['¡HAS GANADO!', '¡Segundo puesto!', '¡Tercer puesto!', '¡Casi! Cuarto puesto', '¡Buen intento!'][res.lugar - 1], w / 2, h * (alto ? .23 : .25), (alto ? 32 : 38) * u, '#ffd23f');
    const px = alto ? w / 2 : w * .29, py = alto ? h * .45 : h * .65; // podio: 2.º, 1.º y 3.º
    [[1, -78, 44, '#dfe5ec'], [0, 0, 66, '#ffd23f'], [2, 78, 30, '#ffb27a']].forEach(([i, dx, a, col]) => { const q = res.orden[i], x = px + dx * u; ctx.beginPath(); ctx.roundRect(x - 37 * u, py - a * u, 74 * u, a * u, [8 * u, 8 * u, 0, 0]); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 3 * u; ctx.strokeStyle = '#1d1440'; ctx.stroke(); ctx.font = `${20 * u}px 'Lilita One',system-ui`; ctx.textAlign = 'center'; ctx.fillStyle = '#1d1440'; ctx.fillText(i + 1 + '.º', x, py - a * u + 22 * u); cara(q.id, x, py - a * u - 30 * u, 66 * u); text(ctx, q.n, x, py + 18 * u, 15 * u, q.id === 'yo' ? '#4ee06b' : '#fff'); });
    const mx = alto ? w / 2 : w * .71, my = alto ? h * .545 : h * .43; [['Subir al podio', ''], ['Ganar', ''], [`En ${seg(res.obj)}`, `Tú: ${seg(res.t)}`]].forEach(([a, b], i) => { const x = mx + (i - 1) * 122 * u; ctx.fillStyle = 'rgba(29,20,64,.8)'; ctx.beginPath(); ctx.roundRect(x - 58 * u, my - 28 * u, 116 * u, 92 * u, 14 * u); ctx.fill(); ctx.globalAlpha = res.m[i] ? 1 : .28; drawStarShape(ctx, x, my, 21 * u, res.m[i] ? '#ffd23f' : '#adb5bd'); ctx.globalAlpha = 1; text(ctx, a, x, my + 39 * u, 13.5 * u); if (b) text(ctx, b, x, my + 56 * u, 13 * u, '#90e0ef'); });
    const l = ['recogidas ' + res.cogidas, 'puesto ' + res.premio, res.nuevas && 'medallas ' + res.nuevas].filter(Boolean); text(ctx, `+${res.cogidas + res.premio + res.nuevas} monedas`, mx, my + 90 * u, 23 * u, '#ffd23f'); text(ctx, l.join(' · '), mx, my + 110 * u, 14 * u);
    text(ctx, res.abre ? '¡Circuito nuevo abierto!' : res.lugar > 3 && !copa ? 'Sube al podio para abrir el siguiente' : res.rec ? '¡Tu mejor tiempo!' : '', w / 2, h * (alto ? .23 : .25) + 26 * u, 17 * u, '#9fe8ff');
  }
  function portada() {
    const w = cv.width, h = cv.height, D = d(), alto = h > w, y = ctx.createLinearGradient(0, 0, 0, h * .42); y.addColorStop(0, 'rgba(29,20,64,.6)'); y.addColorStop(1, 'rgba(29,20,64,0)'); ctx.fillStyle = y; ctx.fillRect(0, 0, w, h * .42);
    ctx.save(); ctx.translate(w / 2, h * (alto ? .215 : .155)); ctx.rotate(-.035); text(ctx, 'CARRERAS', 0, 0, (alto ? 52 : 58) * D, '#ffd23f'); ctx.restore();
    text(ctx, `${nivel}. ${CIRCUITOS[nivel - 1].n}`, w / 2, h * (alto ? .285 : .27), (alto ? 23 : 25) * D); text(ctx, mundoDe(nivel).n + (g.tpo[nivel] ? ` · tu mejor tiempo: ${dec(g.tpo[nivel] / 10)}` : ''), w / 2, h * (alto ? .285 : .27) + 24 * D, 16 * D, '#9fe8ff'); if (alto) text(ctx, 'Gira el móvil para verlo mejor', w / 2, h * .285 + 48 * D, 16 * D, '#ffe28a');
  }

  // ---- La escuela ----
  const cartel = document.createElement('div'); cartel.className = 'moto-di'; cartel.hidden = true; cartel.setAttribute('aria-live', 'polite'); const dedo = document.createElement('img'); dedo.className = 'moto-dedo'; dedo.src = artPath('index-pointing-up'); dedo.alt = ''; dedo.hidden = true; box.append(cartel, dedo);
  const decir = t => { cartel.textContent = t; cartel.hidden = !t; if (t) avisa([t], JUSTO); };
  function escuela() { nivel = 1; nueva({ solo: true }); E = nuevaEscuela(); empieza(); cuenta = 0; decir(DICE.solo[1]); }
  function acabaEscuela(bien) { E = null; espera = false; ilumina(); decir(''); g.esc = 1; guarda(); aPortada(); if (bien) { sfx('win'); fx.fiesta(cv.width); decir(FIN); setTimeout(() => { if (modo === 'portada' && cartel.textContent === FIN) decir(''); }, 4200); } }
  function ilumina() {
    const q = E ? E.luz : '', suelta = q.startsWith('no-'), id = !q ? '' : q === 'gira' || q === 'derrapa' && !(E.lado > 0 ? I.derecha : I.izquierda) ? (E.lado > 0 ? 'derecha' : 'izquierda') : suelta ? q.slice(3) : q === 'truco' ? 'derrapa' : q, k = id + suelta + espera; if (k === luz) return; luz = k;
    for (const [n, b] of Object.entries(BOT)) { b.classList.toggle('moto-pide', n === id && !suelta); b.classList.toggle('moto-suelta', n === id && suelta); b.classList.toggle('moto-apaga', espera && n !== id && !(q === 'derrapa' && n === (E.lado > 0 ? 'derecha' : 'izquierda'))); }
    dedo.hidden = !id || suelta; if (id) { const b = BOT[id], r = b.getBoundingClientRect(), o = box.getBoundingClientRect(); dedo.style.left = r.left - o.left + r.width / 2 + 'px'; dedo.style.top = r.top - o.top - r.height * .06 + 'px'; }
  }

  // ---- Mandos: el volante a la izquierda; DERRAPE (TRUCO en el aire) y TURBO a la derecha ----
  const DIB = { izquierda: '<path d="M15 4L7 12l8 8"/>', derecha: '<path d="M9 4l8 8-8 8"/>', derrapa: '<path d="M3 20c7 0 6-9 11-9s3 5 7 5"/><path d="M8 5h8M12 1.5L16 5l-4 3.5"/>', turbo: '<path d="M13 2L5 13h6l-1 9 9-12h-7z" fill="#fff"/>', truco: '<path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.7 5.8 21.1l1.4-7L2 9.3l7-.8z" fill="#fff"/>' }, BOT = {};
  const dib = (k, t) => `<svg viewBox="0 0 24 24" aria-hidden="true" style="display:block;width:${t ? 44 : 62}%;margin:0 auto 1px" fill="none" stroke="#1d1440" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">${DIB[k]}</svg>${t}`;
  const mk = (k, t, css, col, z) => { const b = document.createElement('button'); b.className = 'moto-mando m-' + k; b.innerHTML = dib(k, t); if (!t) b.setAttribute('aria-label', k === 'izquierda' ? 'Girar a la izquierda' : 'Girar a la derecha'); b.style.cssText = `position:absolute;${css};z-index:6;width:min(${z}px,22vw);height:min(${z}px,22vw);border-radius:50%;background:${col};border:4px solid #fff;font-family:'Lilita One',system-ui;font-size:min(1rem,3.4vw);line-height:1;color:#1d1440;touch-action:none;user-select:none;-webkit-user-select:none;padding:0`; b.oncontextmenu = e => e.preventDefault(); box.appendChild(b); return BOT[k] = b; };
  const Iz = n => `left:calc(min(${n}px,${n / 4.2}vw) + env(safe-area-inset-left))`, De = n => `right:calc(min(${n}px,${n / 4.2}vw) + env(safe-area-inset-right))`, Ab = n => `bottom:calc(${n}px + env(safe-area-inset-bottom))`;
  // En vertical, el turbo sube encima del derrape: abajo no caben los cuatro (css, .con-coches)
  mk('izquierda', '', Iz(12) + ';' + Ab(16), 'rgba(144,224,239,.92)', 100); mk('derecha', '', Iz(118) + ';' + Ab(16), 'rgba(144,224,239,.92)', 100); mk('derrapa', 'DERRAPE', De(12) + ';' + Ab(16), 'rgba(255,209,102,.94)', 108); mk('turbo', 'TURBO', De(130) + ';' + Ab(16), 'rgba(255,159,28,.94)', 84);
  // El pulgar puede resbalar de una flecha a la otra sin levantarse
  const flechas = new Map(), gira = () => { const l = [...flechas.values()]; I.izquierda = l.includes('izquierda'); I.derecha = l.includes('derecha'); for (const k of ['izquierda', 'derecha']) BOT[k].style.transform = I[k] ? 'scale(.93)' : ''; };
  const lado = e => { const a = BOT.izquierda.getBoundingClientRect(), b = BOT.derecha.getBoundingClientRect(); return e.clientX < (a.right + b.left) / 2 ? 'izquierda' : 'derecha'; };
  for (const k of ['izquierda', 'derecha']) { const b = BOT[k]; b.onpointerdown = e => { e.preventDefault(); try { b.setPointerCapture(e.pointerId); } catch {} flechas.set(e.pointerId, k); gira(); }; b.onpointermove = e => { if (flechas.has(e.pointerId)) { flechas.set(e.pointerId, lado(e)); gira(); } }; b.onpointerup = b.onpointercancel = b.onlostpointercapture = e => { flechas.delete(e.pointerId); gira(); }; }
  const enAire = () => modo === 'carrera' && C.yo.aire && !C.yo.saltito && !C.yo.agua, pisa = () => { if (enAire()) I.truco = true; else I.derrapa = true; }, suelta = () => { I.derrapa = I.truco = false; }, turbo = () => { if (!I.turbo) salidaT = performance.now(); I.turbo = true; };
  const pulsa = (k, on, off) => { const b = BOT[k]; b.onpointerdown = e => { e.preventDefault(); on(); b.style.transform = 'scale(.93)'; }; b.onpointerup = b.onpointerleave = b.onpointercancel = () => { off(); b.style.transform = ''; }; }; pulsa('derrapa', pisa, suelta); pulsa('turbo', turbo, () => { I.turbo = false; });
  let truco = false; const ponTruco = v => { if (v === truco) return; truco = v; BOT.derrapa.innerHTML = dib(v ? 'truco' : 'derrapa', v ? 'TRUCO' : 'DERRAPE'); BOT.derrapa.style.background = v ? 'rgba(255,143,199,.96)' : 'rgba(255,209,102,.94)'; nivelD = ''; };
  const TEC = { ArrowLeft: 'izquierda', a: 'izquierda', ArrowRight: 'derecha', d: 'derecha', ' ': 'derrapa', ArrowDown: 'derrapa', ArrowUp: 'turbo', w: 'turbo', Shift: 'turbo' };
  const kd = e => { const k = TEC[e.key]; if (!k || modo !== 'carrera') return; e.preventDefault(); if (e.repeat) return; if (k === 'derrapa') pisa(); else if (k === 'turbo') turbo(); else I[k] = true; }, ku = e => { const k = TEC[e.key]; if (k === 'derrapa') suelta(); else if (k) I[k] = false; };
  addEventListener('keydown', kd); addEventListener('keyup', ku);

  // ---- Menú de la portada ----
  const menu = document.createElement('div'); menu.className = 'moto-menu'; menu.innerHTML = `<button><span>Garaje</span><b></b>${MONEDA}</button><button><span>Mapa</span><b></b>${ESTRELLA}</button><button class="m-esc"><span>Escuela</span></button>`; box.appendChild(menu); menu.onclick = e => e.stopPropagation();
  const [taller, plan, aula] = menu.children; taller.onclick = () => { sfx('click'); garaje(box, g, () => { guarda(); piel = aspecto(g.puesto); pieles[0] = piel; }, mandos, KIT); };
  plan.onclick = () => { sfx('click'); mapa(box, g, nivel, n => { nivel = n; fallos = 0; aPortada(); }, { yo: c => retrato(c, piel, 'casco', .5), total: TOTAL, ambiente: AMBIENTES, titulo: 'Circuitos' }); }; aula.onclick = () => { sfx('click'); escuela(); };
  const salta = document.createElement('button'); salta.className = 'lp-dos moto-dos'; box.appendChild(salta); salta.onclick = e => { e.stopPropagation(); sfx('click'); if (E) acabaEscuela(false); else { g.esc = 1; guarda(); start.click(); } };
  const elige = [-1, 1].map(q => { const b = document.createElement('button'); b.textContent = '▶'; b.setAttribute('aria-label', q < 0 ? 'Circuito anterior' : 'Circuito siguiente'); b.style.cssText = `position:absolute;left:calc(50% + ${q}*min(170px,36vw));top:27%;transform:translate(-50%,-70%)${q < 0 ? ' scaleX(-1)' : ''};z-index:5;width:54px;height:54px;padding:0;border-radius:50%;border:3px solid #fff;background:rgba(29,20,64,.8);color:#ffd23f;font-size:1.3rem;touch-action:manipulation`; b.onclick = e => { e.stopPropagation(); sfx('click'); nivel = Math.max(1, Math.min(g.max, nivel + q)); fallos = 0; aPortada(); }; box.appendChild(b); return b; });
  const alto = () => cv.width < cv.height;
  function mandos() {
    const p = modo === 'portada'; menu.style.display = modo === 'carrera' || copa ? 'none' : ''; aula.style.display = p ? '' : 'none'; taller.querySelector('b').textContent = saldo(g); plan.querySelector('b').textContent = totalMedallas(g);
    box.classList.toggle('en-portada', p); box.classList.toggle('en-escuela', !!E); box.classList.toggle('coches-corre', modo === 'carrera'); salta.hidden = !(E || p && novato()); salta.textContent = E ? 'Saltar' : 'Ya sé: a correr';
    if (p) start.textContent = novato() ? '▶ Aprender a conducir' : '▶ Correr'; start.style.top = p ? alto() ? '72%' : '84%' : alto() ? '77%' : '84%'; elige.forEach((b, i) => { b.style.display = p && !copa && (i ? nivel < g.max : nivel > 1) ? 'block' : 'none'; });
  }
  function aPortada() { modo = 'portada'; hud.textContent = ''; start.style.display = 'block'; nueva(); C.yo.s = 0; for (let k = 0; k < 150; k++) pasoCarrera(C, conduce(C, C.yo, DEMO), 1 / 60); mandos(); }
  function empieza() { modo = 'carrera'; cuenta = 2.4; salidaT = -9; flechas.clear(); Object.keys(I).forEach(k => { I[k] = false; }); fx.clear(); preparaMoto('dos'); son.reset(); start.style.display = 'none'; mandos(); }
  start.onclick = () => { if (modo === 'portada' && novato()) { escuela(); return; } decir(''); nueva(); empieza(); sfx('semaforo'); };
  cv.addEventListener('lp-resize', mandos);

  // ---- El bucle ----
  function loop(now) {
    if (!cv.isConnected) { removeEventListener('keydown', kd); removeEventListener('keyup', ku); ruge.para(); E3.cierra(); cierraRetratos(); return; }
    requestAnimationFrame(loop); const real = (now - last) / 1000, dt = Math.min(.04, Math.max(0, real)); last = now;
    // Si el móvil no llega, se dibuja con menos puntos
    if (real < .2) { lento += (real - lento) * .04; if (++medidos > 70 && lento > .026 && escala > .5) { escala *= .82; medidos = 0; } }
    const k = Math.min(1, 2 / d()) * escala, w = Math.round(cv.width * k), h = Math.round(cv.height * k); if (w && h && (lienzo.width !== w || lienzo.height !== h)) { lienzo.width = w; lienzo.height = h; }
    if (box.querySelector('.garaje,.mapa-moto')) return; // el garaje y el mapa tapan la pista
    let paso = dt; if (modo === 'carrera') { corre(dt); if (cuenta > 0 || espera) paso = 0; } else if (modo === 'portada') { if (!quieto) { pasoCarrera(C, conduce(C, C.yo, DEMO), dt); if (C.yo.llega) aPortada(); } else paso = 0; } else pasoCarrera(C, {}, dt);
    ponTruco(enAire()); E3.draw(C, pieles, paso, { modo: modo === 'carrera' ? 'carrera' : modo === 'portada' ? 'portada' : 'meta', calma: quieto });
    // enPantalla da puntos del lienzo 3D: el de encima puede tener más
    ctx.clearRect(0, 0, cv.width, cv.height);
    if (modo === 'carrera') { marcadores(now); son.sigue(); hud.textContent = E ? '' : seg(C.yo.llega || C.t); const gas = !C.yo.agua && !C.yo.llega; ruge.pon(cuenta > 0 ? I.turbo ? .8 : .12 : C.yo.aire ? 1 : Math.min(1, marcha(C.yo.v, C.T.vel)[1] + (C.yo.empuje > 0 || C.yo.turboOn ? .12 : 0)), gas, isMuted() ? 0 : .7); } else if (modo === 'portada') portada(); else resultado();
    if (modo === 'carrera') pintaGotas(dt); fx.draw(ctx, dt);
  }
  const { donde, punto } = E3, pasa = p => p && [p[0] * cv.width / lienzo.width, p[1] * cv.height / lienzo.height]; E3.donde = (...a) => pasa(donde(...a)); E3.punto = (...a) => pasa(punto(...a));
  pista(nivel); aPortada(); requestAnimationFrame(loop);
}
