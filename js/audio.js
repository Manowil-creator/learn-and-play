// Efectos de sonido sintetizados con WebAudio (sin archivos) y vibración. El silencio se recuerda entre partidas.
import { ondaGoma, CARRERA } from './coches-sonido.js';
import { MOTORES, ondaMotor, ondaPublico, ondaTambor, ACORDES, MELODIA, hz } from './moto-sonido.js';
let ctx = null;
const KEY = 'learn-and-play-mute';
export const isMuted = () => { try { return localStorage.getItem(KEY) === '1'; } catch { return false; } };
export function setMuted(m) { try { localStorage.setItem(KEY, m ? '1' : '0'); if (!m) localStorage.removeItem(ATASCO); } catch {} }
// En algunos aparatos con Windows, si el sonido del sistema no contesta, abrir el audio deja la página parada (v4.65.1). Se apunta antes de abrirlo y se borra al acabar:
// si tardó mucho, o hubo que cerrar la app, se sigue sin sonido una semana en vez de volver a pararse. Volver a poner el sonido desde un juego lo intenta otra vez.
const ATASCO = 'lp-audio-atasco', LENTO = 1500, SEMANA = 604800000;
export const audioAtascado = () => { try { return Date.now() - (+localStorage.getItem(ATASCO) || 0) < SEMANA; } catch { return false; } };
function abreAudio() {
  if (audioAtascado()) return null;
  const t = Date.now(); try { localStorage.setItem(ATASCO, String(t)); } catch {}
  try { const a = new (window.AudioContext || window.webkitAudioContext)(); if (a.state === 'suspended') a.resume(); return a; }
  finally { if (Date.now() - t < LENTO) try { localStorage.removeItem(ATASCO); } catch {} }
}
// Crea/reanuda el contexto; debe llamarse dentro de un gesto del usuario (clic) la primera vez, sobre todo en iOS
export function unlock() { try { ctx = ctx || abreAudio(); if (ctx && ctx.state === 'suspended') ctx.resume(); return ctx; } catch { return null; } }
function tone(f, t0, dur, type = 'sine', vol = .12, slide = 0) {
  const a = unlock(); if (!a) return;
  const o = a.createOscillator(), g = a.createGain(), t = a.currentTime + t0;
  o.type = type; o.frequency.setValueAtTime(f, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, f + slide), t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
  o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + dur + .02);
}
const SFX = {
  pop: () => tone(520, 0, .09, 'sine', .12, 500),
  good: () => { tone(660, 0, .09, 'triangle'); tone(880, .08, .12, 'triangle'); },
  bad: () => tone(220, 0, .22, 'sawtooth', .09, -120),
  casi: () => { tone(392, 0, .12, 'sine', .08); tone(330, .11, .18, 'sine', .08); }, // un fallo en una lección: suave, no riñe
  win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .11, .2, 'triangle', .13)),
  click: () => tone(700, 0, .04, 'square', .05),
  coin: () => { tone(988, 0, .07, 'square', .07); tone(1319, .06, .14, 'square', .07); },
  turbo: () => tone(300, 0, .45, 'sawtooth', .08, 900),
  crash: () => { tone(160, 0, .35, 'sawtooth', .14, -110); tone(90, .05, .4, 'triangle', .14, -50); },
  land: () => tone(130, 0, .14, 'triangle', .13, -70),
  whoosh: () => { tone(260, 0, .22, 'sine', .1, 320); tone(180, .04, .26, 'triangle', .07, 240); },
  splash: () => tone(700, 0, .18, 'sine', .1, -450),
  semaforo: () => tone(440, 0, .16, 'square', .07), salida: () => tone(880, 0, .5, 'square', .08),
  publico: () => suena('animo', .1), ovacion: () => suena('ovacion', .3), uy: () => suena('uy', .2), goma: () => suena('goma', .1),
};
export function sfx(name) { if (!isMuted() && SFX[name]) SFX[name](); }
// La vibración tiene su propio ajuste (independiente del sonido)
const HKEY = 'learn-and-play-nohaptic';
export const isHapticOn = () => { try { return localStorage.getItem(HKEY) !== '1'; } catch { return true; } };
export function setHaptic(on) { try { localStorage.setItem(HKEY, on ? '0' : '1'); } catch {} }
export function haptic(ms = 20) { if (isHapticOn() && navigator.vibrate) { try { navigator.vibrate(ms); } catch {} } }
// ---- Motor, público y música del Motocross (v4.41), también sin archivos: las ondas se calculan en moto-sonido.js ----
const HACE = { animo: r => ondaPublico(r, 'e', { seg: 1.1, voces: 8 }), ovacion: r => ondaPublico(r, 'e', { seg: 2.4, voces: 15, sube: .22, palmas: 60 }),
  uy: r => ondaPublico(r, 'o', { seg: 1.2, voces: 10, sube: -.14 }), bombo: r => ondaTambor(r, 'bombo'), caja: r => ondaTambor(r, 'caja'), plato: r => ondaTambor(r, 'plato'), goma: r => ondaGoma(r) };
const MOTOR = 'cross'; // cuál de MOTORES lleva el juego
const ondas = {}; let mesa = null;
for (const t of Object.keys(MOTORES)) { HACE[t + 0] = r => ondaMotor(r, t, false); HACE[t + 1] = r => ondaMotor(r, t, true); }
const onda = (a, k) => { if (!ondas[k]) { const r = 22050, d = HACE[k](r); ondas[k] = a.createBuffer(1, d.length, r); ondas[k].getChannelData(0).set(d); } return ondas[k]; };
// Todo pasa por un compresor: aunque coincidan motor, música y público, nunca satura
const salida = a => { if (!mesa) { mesa = a.createDynamicsCompressor(); mesa.threshold.value = -16; mesa.ratio.value = 5; mesa.connect(a.destination); } return mesa; };
export const preparaMoto = (tipo = MOTOR) => { const a = unlock(); if (a) Object.keys(HACE).filter(k => !/\d$/.test(k) || k.startsWith(tipo)).forEach(k => onda(a, k)); }; // al empezar, para que no dé tirones en la carrera
function suena(k, vol, t = 0, ritmo = .96 + Math.random() * .08) {
  const a = unlock(); if (!a) return; const n = a.createBufferSource(), g = a.createGain(); n.buffer = onda(a, k); n.playbackRate.value = ritmo; g.gain.value = vol; n.connect(g); g.connect(salida(a)); n.start(t || a.currentTime);
}
// Revoluciones (0 a 1) según la velocidad: cuatro marchas, y en cada una el motor vuelve a subir. En el aire, con gas, se acelera en vacío.
export function revoluciones(v, vmax, gas, aire) {
  if (aire) return gas ? 1 : .35;
  const m = Math.min(3.999, Math.max(0, Math.abs(v)) / vmax * 4), k = Math.floor(m);
  return Math.min(1, (k ? .42 : .12) + (m - k) * (k ? .5 : .75) + (gas ? .08 : 0));
}
// El motor suena mientras se llame a pon(): en pausa o al salir se apaga solo en un momento.
// Son dos grabaciones, una de ralentí y otra de revoluciones altas, que se mezclan; así el escape no cambia de tamaño al acelerar.
// Si el gas sigue igual un rato, baja: lo que cansa de un motor es la nota fija.
export function motor(tipo = MOTOR) {
  const M = MOTORES[tipo]; let n1, n2, g1, g2, f, g, a = null, desde = 0, antes = null;
  const monta = () => { a = unlock(); if (!a) return; const capa = k => { const n = a.createBufferSource(), q = a.createGain(); n.buffer = onda(a, k); n.loop = true; q.gain.value = 0; n.connect(q); q.connect(f); n.start(); return [n, q]; };
    f = a.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = .5; f.frequency.value = 700; g = a.createGain(); g.gain.value = 0; f.connect(g); g.connect(salida(a)); [n1, g1] = capa(tipo + 0); [n2, g2] = capa(tipo + 1); };
  return {
    pon(rev, gas, vol = 1) {
      if (isMuted()) { if (a) { g.gain.cancelScheduledValues(a.currentTime); g.gain.setTargetAtTime(0, a.currentTime, .03); } return; }
      if (!a) monta(); if (!a) return;
      const t = a.currentTime, [b, h] = M.graba, ch = M.ralenti + rev * (M.tope - M.ralenti), va = (x, v, k = .07) => x.setTargetAtTime(v, t, k); // ch: explosiones por segundo
      const m = Math.min(1, Math.max(0, (ch - b * 1.2) / (h * .8 - b * 1.2))); if (gas !== antes) { antes = gas; desde = t; } vol *= 1 - .45 * Math.min(1, Math.max(0, t - desde - 1) / 2);
      va(n1.playbackRate, ch / b); va(n2.playbackRate, ch / h); va(g1.gain, Math.cos(m * Math.PI / 2)); va(g2.gain, Math.sin(m * Math.PI / 2));
      va(f.frequency, gas ? 2200 + rev * 2400 : 800 + rev * 700, .08);
      g.gain.cancelScheduledValues(t); va(g.gain, (gas ? .17 : .1) * vol * (M.vol || 1), .06); g.gain.setTargetAtTime(0, t + .2, .06);
    },
    para() { if (!a) return; try { n1.stop(); n2.stop(); g.disconnect(); } catch {} a = null; },
  };
}
const MKEY = 'learn-and-play-nomusica';
export const hayMusica = () => { try { return localStorage.getItem(MKEY) !== '1'; } catch { return true; } };
export function setMusica(on) { try { localStorage.setItem(MKEY, on ? '0' : '1'); } catch {} }
// Canción de moto-sonido.js: bajo, acordes a contratiempo, una marimba que lleva la melodía y batería suave.
// Se programa un poco por delante desde el bucle del juego.
export { CARRERA };
export function musica(bpm = 132, { ACORDES: AC, MELODIA: ME, bajo8 } = { ACORDES, MELODIA }) {
  let sig = 0, paso = 0, bus = null, c = 30 / bpm;
  const nota = (a, n, t, d, vol, tipo, brillo = 0) => { const g = a.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + d); g.connect(bus);
    for (const [k, v] of brillo ? [[1, 1], [4, brillo]] : [[1, 1]]) { const o = a.createOscillator(), q = a.createGain(); o.type = tipo; o.frequency.value = hz(n) * k; q.gain.setValueAtTime(v, t); if (k > 1) q.gain.exponentialRampToValueAtTime(.001, t + .07); o.connect(q); q.connect(g); o.start(t); o.stop(t + d + .02); } };
  return { sigue() {
    if (isMuted() || !hayMusica()) { sig = 0; return; } const a = unlock(); if (!a) return;
    if (!bus) { bus = a.createBiquadFilter(); bus.type = 'lowpass'; bus.frequency.value = 5200; bus.connect(salida(a)); }
    if (sig < a.currentTime) sig = a.currentTime + .05;      // tras una pausa sigue por donde iba
    for (; sig < a.currentTime + .3; sig += c, paso = (paso + 1) % (AC.length * 8)) {
      const k = paso >> 3, i = paso % 8, [bajo, ...ac] = AC[k], m = ME[k][i];
      if (bajo8 || i === 0 || i === 3 || i === 4 || i === 6) nota(a, bajo + (bajo8 ? i % 2 * 12 : i === 6 ? 7 : 0), sig, c * 1.5, .1, 'triangle');
      if (i % 4 === 2) ac.forEach(n => nota(a, n, sig, .16, .018, 'triangle'));
      if (m) nota(a, m, sig, .42, .062, 'sine', .22);
      if (i % 4 === 0) suena('bombo', .16, sig, 1); if (i % 4 === 2) suena('caja', .055, sig, 1); if (i % 2) suena('plato', .02, sig, 1);
    }
  }, ritmo(k = 1) { c = 30 / bpm / k; }, reset() { sig = 0; paso = 0; c = 30 / bpm; } };
}
