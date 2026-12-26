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
};
export function sfx(name) { if (!isMuted() && SFX[name]) SFX[name](); }
// La vibración tiene su propio ajuste (independiente del sonido)
const HKEY = 'learn-and-play-nohaptic';
export const isHapticOn = () => { try { return localStorage.getItem(HKEY) !== '1'; } catch { return true; } };
export function setHaptic(on) { try { localStorage.setItem(HKEY, on ? '0' : '1'); } catch {} }
export function haptic(ms = 20) { if (isHapticOn() && navigator.vibrate) { try { navigator.vibrate(ms); } catch {} } }
