// Lo que suena en «Música y flauta»: una flauta dulce, un tambor y un metrónomo hechos al momento, sin archivos. Y el oído: escucha la flauta de verdad por el micrófono.
import { unlock, isMuted } from './audio.js';
import { calla, sesion } from './speech.js';
import { NOTAS, frecuencia, oidoFlauta } from './musica.js';

let mesa = null, turno = 0;
// Corta todo lo que esté sonando o por sonar
export function callaMusica() { turno++; if (mesa) { try { mesa.disconnect(); } catch {} mesa = null; } }
const salida = a => { if (!mesa) { mesa = a.createGain(); mesa.gain.value = .8; mesa.connect(a.destination); } return mesa; };
export const ahora = () => { const a = unlock(); return a ? a.currentTime : performance.now() / 1000; };
let soplo = null;
const aire = a => { if (!soplo) { soplo = a.createBuffer(1, a.sampleRate, a.sampleRate); const d = soplo.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } return soplo; };
// Una nota de flauta: casi una onda pura, con un poco de aire y un temblor suave si es larga
export function sopla(k, seg = .5, t = 0, vol = 1) {
  const a = !isMuted() && unlock(); if (!a) return; const hz = NOTAS[k].hz, en = t || a.currentTime + .02, fin = en + Math.max(.09, seg), g = a.createGain(), v = .2 * vol;
  g.gain.setValueAtTime(.0001, en); g.gain.linearRampToValueAtTime(v, en + .035); g.gain.setValueAtTime(v, Math.max(en + .036, fin - .05)); g.gain.linearRampToValueAtTime(.0001, fin); g.connect(salida(a));
  for (const [n, x] of [[1, 1], [2, .1], [3, .12], [4, .02]]) { const o = a.createOscillator(), q = a.createGain(); o.frequency.value = hz * n; q.gain.value = x; if (seg > .8) { const l = a.createOscillator(), p = a.createGain(); l.frequency.value = 5; p.gain.setValueAtTime(0, en + .3); p.gain.linearRampToValueAtTime(hz * n * .004, en + .7); l.connect(p); p.connect(o.frequency); l.start(en); l.stop(fin + .05); } o.connect(q); q.connect(g); o.start(en); o.stop(fin + .05); }
  const s = a.createBufferSource(), f = a.createBiquadFilter(), q = a.createGain(); s.buffer = aire(a); s.loop = true; f.type = 'bandpass'; f.frequency.value = hz * 1.5; f.Q.value = 1; q.gain.value = .05; s.connect(f); f.connect(q); q.connect(g); s.start(en); s.stop(fin + .05);
}
const golpe = (de, a_, seg, vol, tipo) => (t = 0) => {
  const a = !isMuted() && unlock(); if (!a) return; const en = t || a.currentTime, o = a.createOscillator(), g = a.createGain(); o.type = tipo; o.frequency.setValueAtTime(de, en); o.frequency.exponentialRampToValueAtTime(a_, en + seg);
  g.gain.setValueAtTime(vol, en); g.gain.exponentialRampToValueAtTime(.0001, en + seg); o.connect(g); g.connect(salida(a)); o.start(en); o.stop(en + seg + .02);
};
export const tambor = golpe(210, 70, .22, .6, 'sine'), clic = golpe(1500, 1100, .05, .16, 'triangle');
// Toca una lista [[nota o null, pulsos, volumen], …]. en(i): al empezar cada una (i = longitud, al acabar). Devuelve una promesa: true si ha llegado al final
// con: qué suena en vez de la flauta; clics: marca cada pulso, y cuenta esos pulsos antes de empezar
export function toca(l, bpm, en = () => {}, { con = null, cuenta = 0, marca = false, inicio = () => {} } = {}) {
  callaMusica(); const mio = turno, p = 60 / bpm; let t = ahora() + .12; const total = l.reduce((s, x) => s + x[1], 0), avisos = [];
  for (let i = 0; i < cuenta + (marca ? Math.ceil(total) : 0); i++) clic(t + i * p);
  t += cuenta * p; inicio(t); l.forEach(([k, n, vol = 1], i) => { if (k) con ? con(t) : sopla(k, n * p * .92, t, vol); avisos.push([t, i]); t += n * p; }); avisos.push([t, l.length]);
  return new Promise(fin => {
    let j = 0; const mira = () => { if (mio !== turno) return fin(false); const y = ahora(); while (j < avisos.length && y >= avisos[j][0]) en(avisos[j++][1]); if (j < avisos.length) setTimeout(mira, 25); else fin(true); }; mira();
  });
}

// ---------- El micrófono ----------
// Solo mira qué nota suena: no graba, no guarda y no envía nada. No descarga nada y va sin internet.
const LLAVE = 'lp-flauta';
export const puedeOir = () => typeof navigator !== 'undefined' && !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
export const permitido = () => localStorage.getItem(LLAVE) === '1' || localStorage.getItem('lp-micro') === '1';
export async function pidePermiso() {
  if (permitido()) return true;
  if (!await window.LPPadres.pedir('Vas a activar el micrófono para que la app oiga la flauta. Solo mira qué nota suena, dentro del dispositivo: no graba, no guarda y no envía nada.')) return false;
  localStorage.setItem(LLAVE, '1'); return true;
}
let cierra = null;
export const dejaDeOir = () => { if (cierra) cierra(); };
// lista: notas que puede haber. alOir({ k } | { alta }): una nota nueva; alMedir(fuerza, frecuencia): cada poco, para el dibujo del volumen
export async function oye(lista, alOir, alMedir = () => {}) {
  dejaDeOir(); calla(); callaMusica(); sesion('play-and-record'); let vivo = true, flujo = null; const ctx = new (window.AudioContext || window.webkitAudioContext)(); ctx.resume().catch(() => {});
  const fin = () => { if (!vivo) return; vivo = false; if (cierra === fin) cierra = null; document.removeEventListener('visibilitychange', oculto); if (flujo) flujo.getTracks().forEach(x => x.stop()); ctx.close().catch(() => {}); sesion('auto'); }, oculto = () => { if (document.hidden) { fin(); alOir({ corta: true }); } };
  cierra = fin;
  try {
    flujo = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }); // los filtros para la voz se comen la flauta
    if (!vivo) { flujo.getTracks().forEach(x => x.stop()); return; }
    const m = ctx.createAnalyser(), x = new Float32Array(m.fftSize = 1024), sigue = oidoFlauta(lista); ctx.createMediaStreamSource(flujo).connect(m); document.addEventListener('visibilitychange', oculto);
    const mira = () => {
      if (!vivo) return; m.getFloatTimeDomainData(x); let s = 0; for (const v of x) s += v * v; const fuerza = Math.sqrt(s / x.length), f = fuerza > .006 ? frecuencia(x, ctx.sampleRate) : 0;
      alMedir(fuerza, f); const r = sigue(f, fuerza, performance.now()); if (r && vivo) alOir(r); setTimeout(mira, 16);
    }; mira();
  } catch (e) { fin(); throw e; }
}
