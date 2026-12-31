// La voz de la app. Suena la grabación de cada frase (voces/, hechas con tools/voces) y, si falta alguna, la mejor voz del dispositivo.
// decir(['Casi.', ['head', 'en-GB'], 'es cabeza.'], 'vera'): lo suelto es español, con la voz que se pida.
import { partir, huellaVoz, dosIdiomas } from './habla.js';
import { unlock } from './audio.js';

// Quién lee cada cosa. Vera: lecciones, menús, Escudo en la red y Música; Hugo: Tuerca, la tienda, los inventos y los enigmas; Emma: todo el inglés
export const VOCES = { vera: 'es', hugo: 'es', emma: 'en' };

// ---- Grabaciones: cada archivo de voces/ lleva muchas seguidas y el índice dice dónde empieza cada una ----
const CAJA = 'lp-voces', base = new URL('../voces/', import.meta.url);
let indice = null, mapa = new Map();
const enteros = new Map(), pedidos = new Map(), listas = new Map(); // archivos en memoria, los que se están bajando y los sonidos ya abiertos
const guarda = (m, k, v, max) => { m.delete(k); m.set(k, v); while (m.size > max) m.delete(m.keys().next().value); return v; };
export function leeIndice(j) {
  const m = new Map();
  for (const [archivo, l] of j.archivos) { let en = 0; const x = l.split(' '); for (let i = 0; i < x.length; i += 2) { const n = parseInt(x[i + 1], 36); if (x[i] !== '-') m.set(x[i], [archivo, en, n]); en += n; } }
  return m;
}
const cargaIndice = () => indice = indice || fetch(new URL('indice.json', base)).then(r => { if (!r.ok) throw 0; return r.json(); }).then(async j => {
  mapa = leeIndice(j);
  try { const c = await caches.open(CAJA), hay = new Set(j.archivos.map(x => x[0])); for (const r of await c.keys()) if (!hay.has(r.url.split('/').pop())) c.delete(r); } catch {}
}).catch(() => { indice = null; });
async function guardaEntero(archivo, b) {
  guarda(enteros, archivo, b, 3);
  try { await (await caches.open(CAJA)).put(new URL(archivo, base), new Response(b, { headers: { 'content-type': 'application/octet-stream' } })); } catch {}
}
// Baja el archivo entero y lo guarda: así lo que se está usando también suena sin conexión
function bajaEntero(archivo) {
  if (!pedidos.has(archivo)) pedidos.set(archivo, fetch(new URL(archivo, base)).then(async r => {
    if (r.status !== 200) throw 0;
    const b = await r.arrayBuffer(); await guardaEntero(archivo, b); return b;
  }).finally(() => pedidos.delete(archivo)));
  return pedidos.get(archivo);
}
async function bytes([archivo, en, n]) {
  let b = enteros.get(archivo);
  if (!b) { try { const r = await (await caches.open(CAJA)).match(new URL(archivo, base)); if (r) b = guarda(enteros, archivo, await r.arrayBuffer(), 3); } catch {} }
  if (b) return b.slice(en, en + n);
  const r = await fetch(new URL(archivo, base), { headers: { Range: `bytes=${en}-${en + n - 1}` } }); // solo este trozo, para no esperar
  if (!r.ok) throw 0;
  const x = await r.arrayBuffer();
  if (r.status !== 206) { guardaEntero(archivo, x); return x.slice(en, en + n); } // este servidor lo manda entero: ya lo tenemos
  if (!(navigator.connection && navigator.connection.saveData)) setTimeout(() => { if (!enteros.has(archivo)) bajaEntero(archivo).catch(() => {}); }, 1200);
  return x;
}
// Las grabaciones van en Opus, que para voz ocupa la tercera parte que un mp3. Las abre vendor/opus-decoder.min.js, igual en todos los
// navegadores. Se llaman .ogg para que cualquier servidor las sirva, pero cada una es una fila de paquetes con su tamaño delante: un byte si es menor de 252 y dos si no
const HZ = 24000; let deco = null;
const decodificador = () => deco = deco || new Promise((si, no) => {
  const s = document.createElement('script'); s.src = new URL('../vendor/opus-decoder.min.js', import.meta.url); s.onload = si; s.onerror = no; document.head.append(s);
}).then(async () => { const d = new window['opus-decoder'].OpusDecoder({ channels: 1, sampleRate: HZ }); await d.ready; return d; }).catch(e => { deco = null; throw e; });
export function paquetes(b) {
  const l = []; for (let i = 0; i < b.length;) { let n = b[i++]; if (n >= 252) n += b[i++] * 4; l.push(b.subarray(i, i += n)); } return l;
}
export function abre(d, b) {
  const x = d.decodeFrames(paquetes(b)).channelData[0]; let n = x.length; // el último paquete acaba en silencio: fuera
  while (n && Math.abs(x[n - 1]) < .004) n--;
  return x.subarray(0, Math.min(x.length, n + HZ * .04));
}
async function sonido(ctx, h) {
  if (listas.has(h)) return guarda(listas, h, listas.get(h), 80);
  const [b, d] = await Promise.all([bytes(mapa.get(h)), decodificador()]), x = abre(d, new Uint8Array(b)), s = ctx.createBuffer(1, x.length, HZ);
  s.getChannelData(0).set(x); return guarda(listas, h, s, 80);
}

// Las grabaciones que hacen falta para una lista de partes, en orden: [huella, segundos de silencio delante]. null si falta alguna.
// Las partes que solo tienen números o huecos distintos se montan con trozos
export function grabaciones(partes, voz, hay) {
  const r = [];
  for (const [texto, lang, otra] of partes) {
    const en = lang !== 'es-ES', v = otra || (en ? 'emma' : voz);
    for (const f of partir(texto, en)) {
      const h = huellaVoz(v, f.entera), pausa = r.length ? .26 : 0;
      if (hay(h)) { r.push([h, pausa]); continue; }
      const l = f.piezas.map(p => huellaVoz(v, p.n));
      if (!l.length || !l.every(hay)) return null;
      l.forEach((x, i) => r.push([x, i ? f.piezas[i].pausa || .02 : Math.max(pausa, f.piezas[i].pausa)]));
    }
  }
  return r;
}

// ---- La voz del dispositivo, solo de reserva: la más natural que tenga ----
const conSintesis = () => typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
export function mejorVoz(voces, lang) {
  const nota = v => { const l = v.lang.replace('_', '-'); return (l === lang ? 4 : l.slice(0, 2) === lang.slice(0, 2) ? 0 : -99) + (/natural|neural|premium|enhanced|mejorada|siri/i.test(v.name) ? 3 : 0) + (/google|online/i.test(v.name) ? 1 : 0) - (/compact|espeak|eloquence/i.test(v.name + v.voiceURI) ? 3 : 0); };
  return [...voces].map(v => [nota(v), v]).filter(x => x[0] > -50).sort((a, b) => b[0] - a[0]).map(x => x[1])[0] || null;
}
function reserva(partes) {
  if (!conSintesis()) return Promise.resolve();
  return new Promise(fin => {
    const l = partes.map(([texto, lang]) => { const u = new SpeechSynthesisUtterance(texto); u.lang = lang; u.rate = .95; const v = mejorVoz(speechSynthesis.getVoices(), lang); if (v) u.voice = v; return u; });
    if (!l.length) return fin();
    l[l.length - 1].onend = l[l.length - 1].onerror = fin; l.forEach(u => speechSynthesis.speak(u));
  });
}

export const hayVoz = () => typeof window !== 'undefined' && ('speechSynthesis' in window || 'AudioContext' in window || 'webkitAudioContext' in window);
// ---- Decir ----
let turno = 0, sonando = [], acaba = null;
export const sesion = t => { try { if (navigator.audioSession) navigator.audioSession.type = t; } catch {} }; // en iPhone, que se oiga aunque esté en silencio
export function calla() {
  turno++; sonando.forEach(s => { s.onended = null; try { s.stop(); } catch {} }); if (sonando.length) sesion('auto'); sonando = []; // si se queda en «solo oír», el iPhone no deja usar el micrófono
  if (conSintesis()) try { speechSynthesis.cancel(); } catch {}
  if (acaba) { acaba(); acaba = null; }
}
const espera = (p, ms) => Promise.race([p, new Promise((_, no) => setTimeout(no, ms))]);
// Dice las partes seguidas y corta lo que estuviera sonando. La promesa se cumple al terminar o al cortarse
export function decir(partes, voz = 'vera') {
  calla();
  const l = partes.filter(Boolean).flatMap(x => !Array.isArray(x) ? [[x, 'es-ES']] : x[1] === 'es-ES' || x[2] ? [x] : dosIdiomas(x[0])).filter(x => x[0]);
  if (!l.length || typeof window === 'undefined') return Promise.resolve();
  const mio = turno, ctx = unlock(); // dentro del toque, o en iPhone no suena
  return new Promise(fin => { acaba = fin; di(l, voz, ctx, mio).catch(() => {}).then(() => { if (turno === mio) { acaba = null; fin(); } }); });
}
async function di(l, voz, ctx, mio) {
  let abiertos = null, plan = null;
  if (ctx) try {
    await espera(cargaIndice(), 4000);
    plan = grabaciones(l, voz, h => mapa.has(h));
    if (plan) abiertos = await espera(Promise.all(plan.map(([h]) => sonido(ctx, h))), 5000);
  } catch { abiertos = null; }
  window.dispatchEvent(new CustomEvent('lp-voz', { detail: { partes: l, voz, grabada: !!abiertos, trozos: plan ? plan.length : 0 } }));
  if (turno !== mio) return;
  if (!abiertos) return reserva(l);
  if (ctx.state !== 'running') { try { await espera(ctx.resume(), 400); } catch {} if (turno !== mio || ctx.state !== 'running') return; } // el navegador aún no deja sonar: mejor callar que sonar tarde
  sesion('playback');
  await new Promise(fin => {
    let t = ctx.currentTime + .03;
    sonando = abiertos.map((b, i) => { const s = ctx.createBufferSource(); s.buffer = b; s.connect(ctx.destination); t += plan[i][1]; s.start(t); t += b.duration; return s; });
    sonando[sonando.length - 1].onended = fin;
  });
  if (turno === mio) { sonando = []; sesion('auto'); }
}
export const speak = (texto, lang = 'en-GB', voz) => decir([[texto, lang]], voz);
if (typeof document !== 'undefined' && document.addEventListener) {
  // En iPhone, iPad y Safari el audio hay que abrirlo dentro de un toque, para que después suene lo que se lee solo. En los demás basta con haber tocado: se abre al hacer falta, y el primer toque nunca espera
  if (/^Apple/.test(navigator.vendor || '')) document.addEventListener('pointerdown', () => unlock(), { once: true, capture: true });
  document.addEventListener('visibilitychange', () => { if (document.hidden) calla(); });
}
// Texto de pantalla → texto para leer en voz alta: sin etiquetas y con los signos dichos con palabras
export const paraVoz = s => String(s).replace(/<[^>]*>/g, ' ').replace(/ = \?(?! *\p{L})/u, '').replace(/−/g, ' menos ').replace(/×/g, ' por ').replace(/÷/g, ' entre ').replace(/≠/g, ' no es igual a ').replace(/＞/g, ' mayor que ').replace(/＜/g, ' menor que ').replace(/(?<!\d)([1-6])\.º/g, (_, n) => ['', 'primero', 'segundo', 'tercero', 'cuarto', 'quinto', 'sexto'][n]).replace(/_+/g, ' … ').replace(/[«»|▶◀✕]/g, '').replace(/\s+/g, ' ').trim();
