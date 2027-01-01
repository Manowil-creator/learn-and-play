// Los jefes de la moto (v4.81), sin DOM: cada cinco pantallas espera uno, y así toca uno en cada mundo.
// Corren con la misma física que los demás (moto-rivales.js). Van tirando trampas a la pista, que se pasan con la rueda levantada,
// y cada truco bien hecho los marea un rato. Hay que llegar antes que ellos para abrir la pantalla siguiente.
import { HB, hash, newMoto, tramo, tramoEn, saltosDe } from './moto.js';

export const CADA = 5;
// ritmo: parte de la velocidad punta; casco: el premio por ganarle; tira: su trampa
const LLAMA = (corto, art) => art ? { corto, el: 'El ' + corto, a: 'al ' + corto, de: 'del ' + corto } : { corto, el: corto, a: 'a ' + corto, de: 'de ' + corto };
export const JEFES = [
  { id: 'jabali', n: 'Bruto el Jabalí', ...LLAMA('Bruto', 0), ritmo: .84, color: 'naranja', casco: 'jabali', modelo: 'bruto', dorsal: '1', tira: 'charco', que: 'barro', reto: '¡Te voy a embarrar!' },
  { id: 'yeti', n: 'Yeti Helado', ...LLAMA('Yeti', 1), ritmo: .86, color: 'hielo', casco: 'yeti', modelo: 'glaciar', dorsal: '0', tira: 'nieve', que: 'nieve', reto: '¡Te quedarás helado!' },
  { id: 'faraon', n: 'Faraón Tutankatún', ...LLAMA('Faraón', 1), ritmo: .88, color: 'oro', casco: 'faraon', modelo: 'escorpion', dorsal: '99', tira: 'arena', que: 'arena', reto: '¡El desierto es mío!' },
  { id: 'vampiro', n: 'Conde Colmillo', ...LLAMA('Colmillo', 0), ritmo: .9, color: 'morado', casco: 'vampiro', modelo: 'murcielago', dorsal: '13', tira: 'moco', que: 'moco', reto: '¡De noche mando yo!' },
];
export const esJefe = n => Number.isInteger(n) && n > 0 && n % CADA === 0;
export const jefeDe = n => esJefe(n) ? JEFES[(n / CADA - 1) % JEFES.length] : null;
const vuelta = n => Math.floor((n / CADA - 1) / JEFES.length);      // la segunda vez que sale viene con más ganas

// fallos: carreras perdidas contra él; cada una lo deja un poco más lento, para que nadie se quede atascado
export function nuevoJefe(n, { fallos = 0, azar = Math.random } = {}) {
  const c = jefeDe(n), s = newMoto(n); s.x = -60; s.sig += 2;
  return { ...c, jefe: true, esc: 1.34, s, pantalla: n, ritmo: Math.max(.6, Math.min(.97, c.ritmo + .03 * vuelta(n)) - .05 * fallos), fallo: .03, azar, salto: -1, malo: false, pinta: -1, caidas: 0, llega: 0, mareo: 0, trampas: [], tirada: -1 };
}

// Sitio de la trampa en cada tramo: con sitio para verla al caer del salto anterior y para coger carrerilla después
const ANTES = 540, VUELO = .7;
export function sitioTrampa(k, n) {
  if (!k.i || k.turbo || k.i >= saltosDe(n) || k.seguido || k.zona?.tipo === 'hielo' || k.r - ANTES - (k.zona ? k.f2 : k.from + 220) < 200) return 0;
  return vuelta(n) || hash(n * 31 + k.i) < .75 ? k.r - ANTES : 0;
}
// Un truco bien hecho lo marea; más trucos juntos, más rato
export function marea(r, trucos) { if (r.llega) return false; r.mareo = Math.min(4, r.mareo + 1.3 + .5 * trucos); return true; }

// Lo que hace el jefe además de correr. s: la moto del jugador. Devuelve 'tira', 'avisa' (ya en el suelo: en el aire, ATRÁS volcaría la moto), 'trampa-bien' y 'trampa-mal'
export const PAGA_TRAMPA = 2;
export function pasoJefe(r, s, dt) {
  const ev = [], b = r.s, k = tramoEn(s.x);
  if (r.mareo > 0) { r.mareo = Math.max(0, r.mareo - dt); const q = tramoEn(b.x); if (!b.air && !b.crash && b.v > 230 && q.r - b.x > 520) b.v -= b.v * 1.5 * dt; }
  if (!s.meta && !r.llega && !r.mareo && !b.crash) for (const q of [k, tramo(k.i + 1)]) {
    const x = sitioTrampa(q, r.pantalla); if (!x || q.i <= r.tirada || s.x < x - 1050 || s.x > x - 560) continue;
    r.tirada = q.i; r.trampas.push({ x, i: q.i, t: 0, ox: Math.max(s.x - 300, Math.min(s.x + 1000, b.x)), oy: b.y + 130, h: 0 }); ev.push('tira');
  }
  for (const p of r.trampas) {
    p.t += dt; if (!p.h && !p.dicho && !s.air && !s.crash && p.t > VUELO - .25 && p.x - s.x < 560) { p.dicho = true; ev.push('avisa'); }
    const f = s.x + HB - p.x; if (p.h || p.t < VUELO || f < -34) continue;
    if (s.air || s.crash || s.inv > 0 || f > 70) { p.h = 3; continue; }
    if (s.rel > .1) { p.h = 1; s.coins += PAGA_TRAMPA; s.score += 40; s.turbo = Math.min(100, s.turbo + 20); s.v = Math.min(s.vmax, s.v + 70); ev.push('trampa-bien'); }
    else { const q = tramo(p.i); p.h = 2; s.v = Math.min(s.v, Math.max(s.v * .45, q.vReq - 150)); // frena, pero siempre queda carrerilla para el salto
      s.shake = .35; s.squash = .7; ev.push('trampa-mal'); }
  }
  if (r.trampas.length && r.trampas[0].x < s.x - 1500) r.trampas.shift();
  return ev;
}
// Dónde está una trampa: en el aire mientras la tira y después en el suelo. suelo: altura de la pista en su sitio
export function dondeTrampa(p, suelo) { const q = Math.min(1, p.t / VUELO); return { x: p.ox + (p.x - p.ox) * q, y: p.oy + (suelo - p.oy) * q + 260 * q * (1 - q), vuela: q < 1, q }; }
