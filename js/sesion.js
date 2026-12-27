// La sesión de hoy (v4.30): unos 15 minutos con un solo botón. Primero la misión de inglés (js/session.js); después, la parte de Mates, que se elige aquí
// ejercicio a ejercicio: lo que toca repasar de cualquier materia, los temas de Mates y alguno de Inglés. Sin pantalla.
// De cada ejercicio se calcula la probabilidad de que lo acierte a la primera y sale el que más se acerca a lo que conviene en ese momento.
import { localDay } from './progress.js';
import { estadoTema, comprobado, repasoDeHoy } from './dominio.js';
import { medidas } from './ritmo.js';

export const OBJETIVO = .8;                                        // ni muy fácil ni para desanimarse: que acierte ocho de cada diez
export const MINUTOS = 15;
export const MIN = 8, maximo = curso => curso <= 2 ? 14 : 20;      // ejercicios de la segunda parte
export const MIN_LENGUA = 7;                                       // el día de Lectura, tras los vistazos y el texto
const REPASOS = 5, REPETIDO = 6, INGLES = .25;                     // como mucho: repasos, veces que sale un tema e Inglés en esta parte
const POR_PREGUNTA = [0, 50, 45, 40, 40, 40, 40];                  // segundos por ejercicio, con su explicación, hasta que se sepan los suyos

const logit = x => Math.log(x / (1 - x)), prob = z => 1 / (1 + Math.exp(-z));

// ---- El tiempo: segundos de la sesión de hoy en este dispositivo ----
// Se suma lo que pasa entre una pregunta y la siguiente. Un hueco largo es que lo ha dejado: cuenta como mucho minuto y medio
const HUECO = 90, clave = () => 'lp-sesion-t' + (localStorage.getItem('learn-and-play-profile') ? '-' + localStorage.getItem('learn-and-play-profile') : '');
let ultimo = 0;
export function segundosHoy() { try { const o = JSON.parse(localStorage.getItem(clave())); return o && o.dia === localDay() && o.s > 0 ? Math.min(7200, o.s) : 0; } catch { return 0; } }
export function late(ahora = Date.now()) {
  const s = segundosHoy() + (ultimo ? Math.max(0, Math.min(HUECO, (ahora - ultimo) / 1000)) : 0); ultimo = ahora;
  try { localStorage.setItem(clave(), JSON.stringify({ dia: localDay(), s: Math.round(s * 10) / 10 })); } catch {}
}
export const paraReloj = () => { ultimo = 0; };

// ---- Lo guardado: p.sesiones = { día: { n: ejercicios, b: a la primera, s: segundos de la segunda parte, t: segundos en total } }, 14 días ----
const nat = (x, max) => Number.isFinite(x) && x > 0 ? Math.min(max, Math.round(x)) : 0, DIAS = 14;
export function sesiones(p) {
  const o = p.sesiones && typeof p.sesiones === 'object' && !Array.isArray(p.sesiones) ? p.sesiones : {};
  return Object.fromEntries(Object.keys(o).filter(d => /^\d{4}-\d{2}-\d{2}$/.test(d) && o[d] && typeof o[d] === 'object' && nat(o[d].n, 99)).sort().slice(-DIAS).map(d => { const n = nat(o[d].n, 99); return [d, { n, b: Math.min(n, nat(o[d].b, 99)), s: nat(o[d].s, 7200), t: nat(o[d].t, 7200) }]; }));
}
// Cambia p; quien llama lo guarda
export function anotaSesion(p, x) { const S = sesiones(p); S[localDay()] = x; p.sesiones = S; p.sesiones = sesiones(p); }

// Cuántos ejercicios caben en lo que queda de los 15 minutos, según lo que ha tardado las últimas veces
export function cuantos(p, curso, usados = segundosHoy(), mat = 'maths') {
  const l = Object.values(sesiones(p)).filter(x => x.s && x.n >= MIN).slice(-3), n = l.reduce((s, x) => s + x.n, 0);
  const cada = n ? Math.max(12, Math.min(110, l.reduce((s, x) => s + x.s, 0) / n)) : POR_PREGUNTA[curso];
  const cabe = Math.round((MINUTOS * 60 - usados) / cada);
  return mat === 'maths' ? Math.max(MIN, Math.min(maximo(curso), cabe)) : Math.max(MIN_LENGUA, Math.min(MIN + 2, cabe));
}

// ---- La probabilidad de acertar a la primera ----
// Lo que acierta en cada materia en sus últimas respuestas, partiendo de tres de cada cuatro
export function bases(p) { const M = medidas(p); return Object.fromEntries(Object.entries(M).map(([m, l]) => [m, logit((l.filter(x => x[1]).length + 6.01) / (l.length + 8.02))])); }
// e: lo que se sabe del tema (js/dominio.js); base: lo suyo en la materia. En logits
export function facilidad(e, base, hoy = localDay()) {
  if (e.n) { const tarde = e.dia && e.dia < hoy ? Math.min(20, (Date.parse(hoy) - Date.parse(e.dia)) / 864e5) : 0; return base + (comprobado(e) && !e.p ? .4 + .25 * e.n : 0) - .04 * tarde; }
  if (!e.r.length) return base - .4;
  let w = 1, bien = 0, peso = 0; for (const y of [...e.r].reverse()) { bien += w * y[0]; peso += w; w *= .85; } // las últimas pesan más
  return logit((bien + 3 * prob(base)) / (peso + 3));
}
const FALLADA = q => -.6 + .5 * (q.n || 0); // lo que falló otro día cuesta más; menos si ya lo ha recordado

// ---- El guion ----
// Lo que cambia durante la sesión: m y t, lo que se corrige en cada materia y tema según responde hoy; usados: veces que ha salido cada tema; racha: aciertos o fallos seguidos
// mat: la materia de esta parte, Mates o Lengua (el día de Lectura, que es más corta y lleva menos repasos)
export const guionNuevo = (L, nuevas, mat = 'maths') => ({ mat, m: {}, t: {}, usados: {}, racha: 0, repasos: repasoDeHoy(L, mat === 'maths' ? REPASOS : 2), nuevas: [...nuevas], cola: [], ingles: 0, ultimo: '' });
const deTema = (m, id) => m + ':' + id;
export const probabilidad = (G, z, m, id) => prob(z + (G.m[m] || 0) + (G.t[deTema(m, id)] || 0));

// Tras cada respuesta: si acierta lo que parecía difícil, sube mucho; si acierta lo fácil, casi nada. Y al revés
export function aprendeDe(G, m, id, p, ok) {
  const d = (ok ? 1 : 0) - p, k = deTema(m, id);
  G.m[m] = (G.m[m] || 0) + .35 * d; G.t[k] = (G.t[k] || 0) + .9 * d;
  G.racha = ok ? Math.max(1, G.racha + 1) : Math.min(-1, G.racha - 1);
}
// Lo que conviene ahora: algo fácil para empezar, para acabar y tras dos fallos seguidos; algo más difícil si lleva cuatro seguidas
export const meta = (G, i, total) => i === 0 || i >= total - 1 || G.racha <= -2 ? .92 : G.racha >= 4 ? .68 : OBJETIVO;

// El ejercicio siguiente: { tipo, mat, id, nivel, p } o, si es algo que falló, { tipo: 'repaso', mat, q, p }. p: la probabilidad de que lo acierte
// temas: [{ mat, x, clase }], con clase 'marcha' (se están aprendiendo), 'orto' (lo mismo, de ortografía: sale más) o 'sabido' (para mantenerlos). faciles: los del nivel anterior, por si hoy no le sale nada
export function siguiente(G, { L, base, temas, faciles = [], i, total, azar = Math.random }) {
  const hecho = c => { if (c.mat === 'ingles' && c.tipo === 'tema') G.ingles++; const k = deTema(c.mat, c.id || (c.q && c.q.guia) || ''); G.usados[k] = (G.usados[k] || 0) + 1; G.ultimo = k; return c; };
  if (G.cola.length) return hecho(G.cola.shift());
  const mat = G.mat || 'maths', queda = total - i, busca = meta(G, i, total);
  // Un tema nuevo: su ejemplo, uno a medio hacer y dos preguntas. El primero, tras calentar; el segundo, más adelante y solo si no se le está dando mal
  if (G.nuevas.length && queda >= 4 + G.repasos.length && G.racha > -2 && (G.ensenada === undefined ? i >= 1 || !(temas.some(t => t.mat === mat) || G.repasos.length) : i >= G.ensenada + 6)) {
    const { id, nivel, medio } = G.nuevas.shift(), x = { tipo: 'tema', mat, id, nivel, p: .7 }; G.ensenada = i;
    G.cola = [...(medio ? [{ tipo: 'medio', mat, id }] : [{ ...x }]), { ...x }, { ...x }]; G.vistas = [...(G.vistas || []), id];
    return hecho(G.cola.shift());
  }
  const lista = G.repasos.map(r => { const id = r.id || r.q.guia || '', z = r.tipo === 'repaso' ? base[r.mat] + FALLADA(r.q) : facilidad(L.dom[r.mat][`${r.nivel}:${r.id}`] || { n: 1, dia: '', r: [] }, base[r.mat]); return { ...r, r, id, p: probabilidad(G, z, r.mat, id), repasa: true }; });
  for (const { mat, x, clase } of temas) lista.push({ tipo: 'tema', mat, id: x.id, nivel: x.nivel, clase, p: probabilidad(G, facilidad(estadoTema(L.dom, mat, x), base[mat]), mat, x.id) });
  // Se ha atascado y todo lo que hay le va a costar: antes que insistir, algo del nivel anterior, que la app le explica si hace falta
  if (G.racha <= -2 && !lista.some(c => !c.repasa && c.p >= .55)) for (const { mat, x } of faciles) lista.push({ tipo: 'tema', mat, id: x.id, nivel: x.nivel, p: probabilidad(G, facilidad(estadoTema(L.dom, mat, x), base[mat]) + .8, mat, x.id) });
  // Los repasos se reparten por la sesión, pero no se queda ninguno fuera
  const tocaRepaso = G.repasos.length && (queda <= G.repasos.length || i % 3 === 0), suyos = lista.filter(c => !!c.repasa === !!tocaRepaso && (c.repasa || c.mat !== 'ingles' || (i > 0 && G.ingles < Math.floor(total * INGLES)))), l = suyos.length ? suyos : lista;
  const nota = c => { const k = deTema(c.mat, c.id), n = G.usados[k] || 0; return Math.abs(c.p - busca) + (c.repasa ? 0 : .07 * n + (n >= REPETIDO ? 1 : 0) + (c.clase === 'sabido' ? .12 : c.clase === 'orto' ? -.12 : 0)) + (k === G.ultimo ? .25 : 0) + azar() * .04; };
  const c = l.map(c => [nota(c), c]).sort((a, b) => a[0] - b[0])[0]; if (!c) return null;
  const { r, repasa, clase, ...paso } = c[1];
  if (repasa) { G.repasos.splice(G.repasos.indexOf(r), 1); if (paso.tipo === 'repaso') delete paso.id; }
  return hecho(paso);
}
// Con opciones a la vista es más fácil: si puede costarle, casi siempre salen; si lo domina, casi siempre lo resuelve solo
export const aMano = p => p < .6 ? .35 : p > .85 ? .95 : .7;

// ---- Las palabras de la misión: el tipo de ejercicio, según lo que sabe de cada una ----
const CUESTA = { picture: 0, truefalse: .1, listen: .3, translate: .6, sentence: .9, spelling: 1.2 };
const pide = nivel => nivel === undefined ? 0 : [.2, .4, .7, .95, 1.2, 1.2][nivel] ?? 1.2;
// niveles: el dominio de cada palabra, de 0 a 5, o nada si es nueva. Se varía: no sale dos veces seguidas el mismo tipo ni uno solo toda la misión
export function tiposDePalabras(niveles, tipos, azar = Math.random) {
  const otros = tipos.filter(t => t !== 'speaking'), tope = Math.ceil(niveles.length / otros.length) + 1, n = {}, l = [];
  const habla = tipos.includes('speaking') ? Math.floor(niveles.length / 2) : -1; // decir una en voz alta, siempre
  niveles.forEach((v, i) => {
    if (i === habla) return l.push('speaking');
    const t = otros.filter(t => (n[t] || 0) < tope && t !== l[i - 1]).map(t => [Math.abs(CUESTA[t] - pide(v)) + (n[t] || 0) * .15 + azar() * .1, t]).sort((a, b) => a[0] - b[0])[0][1];
    n[t] = (n[t] || 0) + 1; l.push(t);
  });
  return l;
}
// Durante la misión: tras dos fallos seguidos, la siguiente palabra sale con dibujos; con cuatro aciertos seguidos, un poco más difícil
export function ajustaTipo(tipo, racha, tipos) {
  if (tipo === 'speaking') return tipo;
  if (racha <= -2) return 'picture';
  const mas = tipos.filter(t => CUESTA[t] > CUESTA[tipo]).sort((a, b) => CUESTA[a] - CUESTA[b])[0];
  return racha >= 4 && mas ? mas : tipo;
}
