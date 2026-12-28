// Efectos de sonido sintetizados con WebAudio (sin archivos) y vibración. El silencio se recuerda entre partidas.
let ctx = null;
const KEY = 'learn-and-play-mute';
export const isMuted = () => { try { return localStorage.getItem(KEY) === '1'; } catch { return false; } };
export function setMuted(m) { try { localStorage.setItem(KEY, m ? '1' : '0'); } catch {} }
// Crea/reanuda el contexto; debe llamarse dentro de un gesto del usuario (clic) la primera vez, sobre todo en iOS
export function unlock() { try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); return ctx; } catch { return null; } }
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
  splash: () => tone(700, 0, .18, 'sine', .1, -450),
  semaforo: () => tone(440, 0, .16, 'square', .07), salida: () => tone(880, 0, .5, 'square', .08),
  publico: () => ruido(.9, .07, 900, 1500), ovacion: () => { ruido(2.4, .13, 800, 1700); [0, .16, .3, .52].forEach((t, i) => tone(900 + i * 130, .15 + t, .22, 'sine', .025, 500)); }, // «¡eeeh!» y silbidos
  uy: () => ruido(.8, .1, 700, 260),
};
export function sfx(name) { if (!isMuted() && SFX[name]) SFX[name](); }
// La vibración tiene su propio ajuste (independiente del sonido)
const HKEY = 'learn-and-play-nohaptic';
export const isHapticOn = () => { try { return localStorage.getItem(HKEY) !== '1'; } catch { return true; } };
export function setHaptic(on) { try { localStorage.setItem(HKEY, on ? '0' : '1'); } catch {} }
export function haptic(ms = 20) { if (isHapticOn() && navigator.vibrate) { try { navigator.vibrate(ms); } catch {} } }
// ---- Motor, público y música del Motocross (v4.40), también sin archivos ----
let soplo = null;
function ruido(dur, vol, f0, f1) { // el murmullo del público: ruido filtrado que sube o baja de tono
  const a = unlock(); if (!a) return;
  if (!soplo) { soplo = a.createBuffer(1, a.sampleRate, a.sampleRate); const d = soplo.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const t = a.currentTime, n = a.createBufferSource(), b = a.createBiquadFilter(), g = a.createGain();
  n.buffer = soplo; n.loop = true; b.type = 'bandpass'; b.Q.value = 1.1; b.frequency.setValueAtTime(f0, t); b.frequency.linearRampToValueAtTime(f1, t + dur * .4);
  g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + dur * .25); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
  n.connect(b); b.connect(g); g.connect(a.destination); n.start(t); n.stop(t + dur + .05);
}
// Revoluciones (0 a 1) según la velocidad: cuatro marchas, y en cada una el motor vuelve a subir. En el aire, con gas, se acelera en vacío.
export function revoluciones(v, vmax, gas, aire) {
  if (aire) return gas ? 1 : .35;
  const m = Math.min(3.999, Math.max(0, Math.abs(v)) / vmax * 4), k = Math.floor(m);
  return Math.min(1, (k ? .42 : .12) + (m - k) * (k ? .5 : .75) + (gas ? .08 : 0));
}
// El motor suena mientras se llame a pon(): en pausa o al salir se apaga solo en un momento
export function motor() {
  let o1, o2, f, g, a = null;
  const monta = () => { a = unlock(); if (!a) return; o1 = a.createOscillator(); o2 = a.createOscillator(); f = a.createBiquadFilter(); g = a.createGain();
    o1.type = 'sawtooth'; o2.type = 'square'; f.type = 'lowpass'; f.Q.value = 2; g.gain.value = 0; o1.connect(f); o2.connect(f); f.connect(g); g.connect(a.destination); o1.start(); o2.start(); };
  return {
    pon(rev, gas, vol = 1) {
      if (isMuted()) { if (a) g.gain.setTargetAtTime(0, a.currentTime, .03); return; }
      if (!a) monta(); if (!a) return;
      const t = a.currentTime, hz = 46 + rev * 104; o1.frequency.setTargetAtTime(hz, t, .05); o2.frequency.setTargetAtTime(hz * .503, t, .05);
      f.frequency.setTargetAtTime(260 + rev * 900 + (gas ? 500 : 0), t, .05);
      g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime((gas ? .06 : .034) * vol, t, .04); g.gain.setTargetAtTime(0, t + .2, .06);
    },
    para() { if (!a) return; try { o1.stop(); o2.stop(); g.disconnect(); } catch {} a = null; },
  };
}
const MKEY = 'learn-and-play-nomusica';
export const hayMusica = () => { try { return localStorage.getItem(MKEY) !== '1'; } catch { return true; } };
export function setMusica(on) { try { localStorage.setItem(MKEY, on ? '0' : '1'); } catch {} }
// Melodía propia de 8 compases en do mayor (notas MIDI, 0 = silencio), a corcheas; se programa un poco por delante desde el bucle del juego
const BAJO = [48, 48, 55, 55, 57, 57, 53, 55], CANTO = [
  72, 0, 76, 79, 0, 76, 79, 0, 81, 0, 79, 76, 0, 72, 74, 0, 74, 0, 79, 83, 0, 79, 83, 0, 84, 83, 79, 0, 74, 0, 0, 0,
  76, 0, 81, 84, 0, 81, 84, 0, 83, 0, 81, 79, 0, 76, 79, 0, 77, 0, 81, 84, 0, 81, 77, 0, 79, 0, 83, 86, 84, 83, 79, 0];
export function musica(bpm = 150) {
  let sig = 0, paso = 0; const c = 30 / bpm, hz = n => 440 * 2 ** ((n - 69) / 12);
  const nota = (a, f, t, d, tipo, vol) => { const o = a.createOscillator(), g = a.createGain(); o.type = tipo; o.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + d + .02); };
  return { sigue() {
    if (isMuted() || !hayMusica()) { sig = 0; return; } const a = unlock(); if (!a) return;
    if (sig < a.currentTime) sig = a.currentTime + .05;      // tras una pausa sigue por donde iba
    for (; sig < a.currentTime + .3; sig += c, paso = (paso + 1) % 64) {
      const b = BAJO[paso >> 3]; nota(a, hz(paso % 2 ? b : b - 12), sig, c * .9, 'triangle', .07);
      if (CANTO[paso]) nota(a, hz(CANTO[paso]), sig, c * 1.3, 'square', .017);
      if (paso % 4 === 2) nota(a, 190, sig, .07, 'triangle', .06);
    }
  }, reset() { sig = 0; paso = 0; } };
}
