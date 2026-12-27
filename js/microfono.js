// El micrófono (v4.33): graba una frase, corta solo cuando el niño se calla y la entiende dentro del móvil (oido/trabajador.js).
// No usa el reconocedor del navegador: en iPhone falla a menudo, y en otros envía la voz a un servicio de fuera. Aquí la voz no sale ni se guarda.
import { calla, sesion } from './speech.js';
import { unlock } from './audio.js';

export const HZ = 16000;
const permitido = () => localStorage.getItem('lp-micro') === '1';
export const hayMicro = () => typeof navigator !== 'undefined' && !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
let averia = ''; // por qué no se puede entender aquí: desde entonces solo se graba, para que se oiga
const puedeEntender = () => typeof Worker !== 'undefined' && typeof WebAssembly !== 'undefined' && !averia;
export const modoMicro = () => !permitido() || !hayMicro() ? '' : puedeEntender() ? 'reconoce' : 'graba';
export const queFalla = () => averia;

// ---------- Grabar ----------
// Pasa a 16.000 Hz haciendo la media de las muestras que caen en cada una
export function a16k(x, hz) {
  if (hz === HZ) return x;
  const paso = hz / HZ, n = Math.floor(x.length / paso), r = new Float32Array(n);
  for (let i = 0; i < n; i++) { const a = Math.floor(i * paso), b = Math.max(a + 1, Math.floor((i + 1) * paso)); let s = 0; for (let k = a; k < b; k++) s += x[k]; r[i] = s / (b - a); }
  return r;
}
const TROZO = .05, fuerza = (x, a, b) => { let s = 0; for (let i = a; i < b; i++) s += x[i] * x[i]; return Math.sqrt(s / Math.max(1, b - a)); };
// Dónde hay voz: { desde, hasta } en segundos, o null. El ruido de fondo es lo más flojo que se ha oído
export function voz(x, hz) {
  const n = Math.floor(hz * TROZO), l = []; for (let i = 0; i + n <= x.length; i += n) l.push(fuerza(x, i, i + n));
  if (l.length < 4) return null;
  const orden = l.filter(v => v > 0).sort((a, b) => a - b), fondo = orden[Math.floor(orden.length * .1)] || 0, umbral = Math.max(.006, Math.min(fondo * 3, .05)), si = l.map(v => v > umbral);
  const i = si.findIndex((v, k) => v && si[k + 1]), j = si.findLastIndex ? si.findLastIndex((v, k) => v && si[k - 1]) : si.map((v, k) => v && si[k - 1] ? k : -1).reduce((a, b) => Math.max(a, b), -1);
  return i < 0 || j < 0 ? null : { desde: i * TROZO, hasta: (j + 1) * TROZO };
}
// La frase sin los silencios de los lados y a un volumen parecido siempre
export function limpiaAudio(x, hz) {
  const v = voz(x, hz); if (!v) return null;
  const y = a16k(x.slice(Math.max(0, Math.floor((v.desde - .25) * hz)), Math.ceil((v.hasta + .3) * hz)), hz); let max = 0; for (const s of y) max = Math.max(max, Math.abs(s));
  return y.map(s => s * Math.min(12, .6 / max));
}
const CALLADO = 1.1, MAXIMO = 9, SIN_VOZ = 5;
let corta = null; // termina la grabación que haya en marcha
export const paraMicro = () => { if (corta) corta(); };
// Graba hasta que se calla, se toca otra vez o pasan nueve segundos. Hay que llamarla dentro de un toque. Devuelve el audio limpio, o null si no se ha oído voz
// sigue(): si aún está la pantalla que lo pidió; al salir de ella, el micrófono se apaga
export async function graba(empieza = () => {}, sigue = () => true) {
  calla(); paraMicro(); sesion('play-and-record'); // en iPhone, con la sesión de solo oír el micrófono se niega
  const ctx = new (window.AudioContext || window.webkitAudioContext)(); let flujo = null; ctx.resume().catch(() => {});
  try {
    flujo = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
    if (ctx.state !== 'running') await Promise.race([ctx.resume(), new Promise(s => setTimeout(s, 1000))]);
    const l = []; let n = 0; const hz = ctx.sampleRate, junta = () => { const r = new Float32Array(n); let i = 0; for (const x of l) { r.set(x, i); i += x.length; } return r; };
    await new Promise(fin => {
      const f = ctx.createMediaStreamSource(flujo), p = ctx.createScriptProcessor(4096, 1, 1), mudo = ctx.createGain(), t = setTimeout(() => corta && corta(), (MAXIMO + 1) * 1000); mudo.gain.value = 0;
      corta = () => { corta = null; clearTimeout(t); p.onaudioprocess = null; f.disconnect(); p.disconnect(); fin(); };
      p.onaudioprocess = e => {
        l.push(new Float32Array(e.inputBuffer.getChannelData(0))); n += 4096; const seg = n / hz, v = voz(junta(), hz);
        if (!sigue() || document.hidden || seg > MAXIMO || (v ? seg - v.hasta > CALLADO && v.hasta - v.desde > .25 : seg > SIN_VOZ)) corta && corta();
      };
      f.connect(p); p.connect(mudo); mudo.connect(ctx.destination); empieza(); // sin llegar a la salida, algunos navegadores no procesan nada
    });
    if (!n) throw new Error('el micrófono no da sonido');
    return limpiaAudio(junta(), hz);
  } finally { corta = null; if (flujo) flujo.getTracks().forEach(x => x.stop()); ctx.close().catch(() => {}); sesion('auto'); }
}
export function suena(audio) {
  calla(); const ctx = unlock(); if (!ctx) return; const b = ctx.createBuffer(1, audio.length, HZ), s = ctx.createBufferSource(); b.getChannelData(0).set(audio); s.buffer = b; s.connect(ctx.destination); s.start();
}

// ---------- Entender ----------
let obrero = null, num = 0, bajando = 0, preparado = false; const esperan = new Map(), miran = new Set();
function taller() {
  if (obrero) return obrero;
  obrero = new Worker(new URL('../oido/trabajador.js', import.meta.url));
  const cae = m => { averia = m || 'no arranca'; obrero.terminate(); obrero = null; preparado = false; esperan.forEach(x => x.no(new Error(averia))); esperan.clear(); };
  obrero.onerror = e => cae(e.message);
  obrero.onmessage = ({ data }) => {
    if (data.baja !== undefined) { bajando = data.baja; miran.forEach(f => f(bajando)); return; }
    if (data.listo) { preparado = true; miran.forEach(f => f(1)); return; }
    if (data.error) { if (!navigator.onLine || /descarga|fetch|load failed/i.test(data.error)) { const e = new Error('sin conexión'); esperan.forEach(x => x.no(e)); esperan.clear(); } else cae(data.error); return; } // sin internet no es una avería: otro día se podrá
    const x = esperan.get(data.id); if (x) { esperan.delete(data.id); x.si(data.texto); }
  };
  return obrero;
}
// Baja y prepara lo que hace falta. mira(de 0 a 1)
export function prepara(mira = () => {}) {
  if (!puedeEntender()) return Promise.reject(new Error(averia || 'sin apoyo'));
  if (preparado) { mira(1); return Promise.resolve(); }
  return new Promise((si, no) => { const k = `p${++num}`, f = x => { mira(x); if (preparado) { miran.delete(f); esperan.delete(k); si(); } }; miran.add(f); esperan.set(k, { no: e => { miran.delete(f); no(e); }, si }); taller().postMessage({}); });
}
export const entiende = audio => new Promise((si, no) => { const id = ++num; esperan.set(id, { si, no }); taller().postMessage({ id, audio }); });
// Escucha una frase en inglés. di(texto): lo que se va contando. Devuelve { l: [lo entendido] o [] si no se ha oído nada, audio }
export async function escucha(di = () => {}, sigue) {
  prepara().catch(() => {}); // mientras habla
  const audio = await graba(() => di('Te escucho… Habla ahora.'), sigue); if (!audio) return { l: [], audio: null };
  if (!preparado) { di('Preparando…'); await prepara(x => di(x > 0 && x < 1 ? `Preparando la primera vez: ${Math.round(x * 100)} %` : 'Preparando…')); }
  di('Pensando…'); const t = await entiende(audio); return { l: t ? [t] : [], audio };
}
// Qué decirle a un adulto cuando falla
export function motivo(e) {
  const n = e && e.name || '', m = String(e && e.message || e || '');
  if (n === 'NotAllowedError' || n === 'SecurityError') return 'El móvil no deja usar el micrófono. En iPhone: Ajustes > Apps > Safari > Micrófono > Permitir, y vuelve a abrir la app.';
  if (n === 'NotFoundError') return 'No se encuentra ningún micrófono.';
  if (/sin conexión/.test(m)) return 'Falta internet para prepararlo la primera vez.';
  return 'No ha funcionado.';
}
