// Burbujas (v4.75): las pantallas del mapa, la contrarreloj con récord y qué hace cada burbuja. Aquí no hay pantalla: el juego se dibuja en bubbles, en fun.js.
// Las medidas van en unidades (1 = un píxel de un móvil tumbado de 390 de alto), para que cueste lo mismo en cualquier pantalla.
export const MUNDOS = [{ n: 'Arrecife' }, { n: 'Mar de hielo' }, { n: 'Naufragio' }, { n: 'Abismo' }], POR_MUNDO = 5;
export const mundoDe = n => Math.floor((n - 1) / POR_MUNDO);
export const SEG = 30;           // la partida clásica, la de los campeonatos, y lo que se tiene al empezar la contrarreloj
export const MAS = 4;            // segundos que da un reloj
export const RAYO = 150;         // hasta dónde llega el rayo
export const TOQUE = 14;         // margen del dedo
// Qué puede llevar una burbuja. La especial se presenta en la pantalla que se dice; r: su tamaño
export const ESPECIALES = { grande: 3, pez: 5, hielo: 6, reloj: 7, rayo: 11, cambia: 16 };
const TALLA = { grande: 66, pez: 46, hielo: 42, rayo: 42, reloj: 38, cambia: 44 };
// m: lo que hay que hacer (una burbuja, puntos, o seguidas sin fallar); s: segundos; b: cuántas son bombas
export const PANTALLAS = [
  { m: { estrella: 12 }, s: 40, b: 0 }, { m: { estrella: 18 }, s: 45, b: .12 }, { m: { grande: 4 }, s: 45, b: .1 }, { m: { seguidas: 10 }, s: 45, b: .12 }, { m: { pez: 6 }, s: 45, b: .14 },
  { m: { hielo: 6 }, s: 45, b: .12 }, { m: { puntos: 40 }, s: 45, b: .16 }, { m: { seguidas: 13 }, s: 50, b: .16 }, { m: { pez: 5, hielo: 5 }, s: 55, b: .16 }, { m: { dorada: 7 }, s: 50, b: .18 },
  { m: { rayo: 5 }, s: 45, b: .14 }, { m: { grande: 6 }, s: 50, b: .18 }, { m: { seguidas: 16 }, s: 55, b: .18 }, { m: { puntos: 70 }, s: 50, b: .2 }, { m: { rayo: 4, pez: 6 }, s: 60, b: .2 },
  { m: { cambia: 7 }, s: 50, b: .14 }, { m: { hielo: 10 }, s: 55, b: .2 }, { m: { seguidas: 20 }, s: 60, b: .18 }, { m: { cambia: 6, pez: 6 }, s: 65, b: .2 }, { m: { puntos: 110 }, s: 60, b: .22 },
];
const NOMBRE = { estrella: ['estrella', 'estrellas'], dorada: ['estrella dorada', 'estrellas doradas'], grande: ['burbuja gigante', 'burbujas gigantes'], pez: ['pez', 'peces'], hielo: ['burbuja helada', 'burbujas heladas'], rayo: ['rayo', 'rayos'], cambia: ['estrella que cambia', 'estrellas que cambian'], puntos: ['punto', 'puntos'], seguidas: ['seguida', 'seguidas'] };
const CORTO = { dorada: 'doradas', grande: 'gigantes', hielo: 'heladas', cambia: 'que cambian' };
const VERBO = { puntos: 'Haz', pez: 'Libera', hielo: 'Rompe', grande: 'Explota', rayo: 'Lanza', cambia: 'Caza' };
export const titulo = m => { const l = Object.entries(m); return l.map(([k, n], i) => k === 'seguidas' ? `Explota ${n} seguidas sin fallar` : `${i && VERBO[k] === VERBO[l[0][0]] ? '' : (i ? (VERBO[k] || 'Toca').toLowerCase() : VERBO[k] || 'Toca') + ' '}${n} ${NOMBRE[k][n > 1 ? 1 : 0]}`).join(' y '); };
export const marcador = (m, h) => Object.entries(m).map(([k, n]) => `${Math.min(n, h[k] || 0)}/${n} ${CORTO[k] || NOMBRE[k][1]}`).join(' · ');
export const cumplida = (m, h) => Object.entries(m).every(([k, n]) => (h[k] || 0) >= n);
// Lo que se explica la primera vez que sale cada una
export const AYUDA = { 2: 'Las bombas quitan un corazón', 3: 'La gigante suelta cuatro estrellas', 4: 'Si tocas el agua, vuelves a empezar la cuenta', 5: 'Toca la burbuja para soltar al pez', 6: 'La helada necesita dos toques', 7: `El reloj te da ${MAS} segundos`, 11: 'El rayo explota todo lo que tiene cerca', 16: 'Tócala cuando sea estrella, no cuando sea bomba' };

const uno = (azar, l) => l[Math.floor(azar() * l.length)];
// modo: 'mapa' (pantalla n), 'reloj' (contrarreloj) o 'clasica' (campeonatos: 30 segundos, solo estrellas y bombas, como siempre)
// fallos: veces seguidas que no se ha pasado; cada dos, más tiempo y menos bombas
export function crea(modo, n = 1, fallos = 0) {
  const P = modo === 'mapa' ? PANTALLAS[n - 1] : null, ayuda = Math.min(3, Math.floor(fallos / 2));
  return { modo, n, P, t: 0, queda: P ? P.s + ayuda * 8 : SEG, total: P ? P.s + ayuda * 8 : SEG, bombas: P ? P.b * (1 - ayuda * .25) : .25, vidas: 3, puntos: 0, racha: 0, hecho: {}, items: [], sale: P ? .4 : 0, esp: 2.2, reloj: 7, fin: null };
}
const mete = (s, e, W, H, azar, o = {}) => { const r = o.r || TALLA[e] || 31 + azar() * 19, it = { e, r, x: W * (.09 + azar() * .82), y: H + r, v: 110, ph: azar() * 6, vx: 0, t: 0, ...o }; it.x = Math.max(r * .8, Math.min(W - r * .8, it.x)); s.items.push(it); return it; };
const dificultad = s => s.modo === 'mapa' ? (s.n - 1) / 19 * .75 + Math.min(.25, s.t / s.total * .25) : Math.min(1, s.t / 70);
// Saca las burbujas que tocan
function saca(s, W, H, azar) {
  if (s.modo === 'clasica') { const l = Math.min(1, s.t / SEG), oro = azar() < .07, e = oro ? 'dorada' : azar() < .75 ? 'estrella' : 'bomba'; s.sale = .6 - .3 * l; mete(s, e, W, H, azar, { r: 30 + azar() * 20, v: 110 + azar() * 110 + l * 100 }); return; }
  const d = dificultad(s), alto = Math.sqrt(H / 390), v = (e = 1) => (92 + azar() * 60 + d * 75) * e * alto; // de pie hay más camino: suben algo más deprisa
  if (s.esp <= 0) { // la especial: casi siempre la que se pide
    const metas = s.P ? Object.keys(s.P.m).filter(k => TALLA[k] || k === 'dorada') : [], conoce = Object.keys(ESPECIALES).filter(k => k !== 'reloj' && (!s.P || ESPECIALES[k] <= s.n));
    const falta = metas.filter(k => (s.hecho[k] || 0) < s.P.m[k]), e = falta.length && azar() < .8 ? uno(azar, falta) : conoce.length ? uno(azar, conoce) : 'dorada';
    s.esp = (falta.length ? 2.1 + azar() * .9 : 3.4 + azar() * 1.6) - d * .5; s.sale = .55; mete(s, e, W, H, azar, { v: v(e === 'grande' ? .62 : .8) }); return;
  }
  if (s.reloj <= 0 && (!s.P || s.n >= ESPECIALES.reloj)) { s.reloj = s.P ? 13 : 6 + s.t / 12; s.sale = .5; mete(s, 'reloj', W, H, azar, { v: v(1.15) }); return; }
  s.sale = .68 - d * .24; const bomba = azar() < s.bombas * (s.P ? 1 : .55 + d * .6) && s.t > 2;
  mete(s, bomba ? 'bomba' : azar() < .06 ? 'dorada' : 'estrella', W, H, azar, { v: v() });
}
// La que cambia es estrella un rato y bomba otro; justo antes de cambiar, parpadea
const CICLO = 2.3, ESTRELLA_S = 1.4;
export const esBomba = it => it.e === 'bomba' || it.e === 'cambia' && it.t % CICLO > ESTRELLA_S;
export const avisa = it => it.e === 'cambia' && (q => q > ESTRELLA_S - .35 && q < ESTRELLA_S)(it.t % CICLO);
export function avanza(s, dt, W, H, azar = Math.random) {
  if (s.fin) return; s.t += dt; s.queda -= dt; s.sale -= dt; s.esp -= dt; s.reloj -= dt;
  if (s.sale <= 0) saca(s, W, H, azar);
  s.items = s.items.filter(it => { it.t += dt; it.y -= it.v * dt; it.ph += dt * 3; it.vx *= Math.exp(-3 * dt); it.x = Math.max(it.r * .6, Math.min(W - it.r * .6, it.x + (Math.sin(it.ph) * 34 + it.vx) * dt)); return it.y > -it.r * 1.3; });
  if (s.queda <= 0) s.fin = 'tiempo';
}
const VALE = { estrella: 1, dorada: 3, grande: 2, pez: 2, hielo: 2, rayo: 1, reloj: 0, cambia: 3 };
function suma(s, it, racha) { const pts = (VALE[it.e] || 0) + (racha && s.racha >= 3 ? 1 : 0); s.puntos += pts; s.hecho[it.e] = (s.hecho[it.e] || 0) + 1; if (it.e === 'dorada') s.hecho.estrella = (s.hecho.estrella || 0) + 1; return pts; }
function suelta(s, it, W, azar) { for (let i = 0; i < 4; i++) mete(s, 'estrella', W, 0, azar, { r: 29, x: it.x + (i - 1.5) * 26, y: it.y + (i % 2 ? 16 : -14), vx: (i - 1.5) * 170, v: 70 + i % 2 * 35, libre: .18 }); }
// Un toque en (x, y). Devuelve null si solo ha tocado agua, o { it, que, pts, otras }. que: 'bien', 'bomba' o 'grieta' (la helada, al primer toque)
export function toca(s, x, y, W, azar = Math.random, margen = TOQUE) {
  if (s.fin) return null; let i = s.items.length - 1; while (i >= 0 && !(Math.hypot(s.items[i].x - x, s.items[i].y - y) < s.items[i].r + margen && !(s.items[i].t < s.items[i].libre))) i--; // la de delante primero
  if (i < 0) { s.racha = 0; return null; }
  const it = s.items[i]; if (it.op) { s.items.splice(i, 1); return { it, que: 'op' }; } // las respuestas del nivel experto las cuenta fun.js
  if (it.e === 'hielo' && !it.rota) { it.rota = true; it.v *= .55; return { it, que: 'grieta', pts: 0, otras: [] }; }
  s.items.splice(i, 1);
  if (esBomba(it)) { s.racha = 0; s.puntos = Math.max(0, s.puntos - 3); if (s.modo === 'mapa' && --s.vidas <= 0) s.fin = 'vidas'; return { it, que: 'bomba', pts: -3, otras: [] }; }
  s.racha++; s.hecho.seguidas = Math.max(s.hecho.seguidas || 0, s.racha); let pts = suma(s, it, true); const otras = [];
  if (it.e === 'reloj') s.queda = Math.min(s.total, s.queda + MAS); else if (it.e === 'grande') suelta(s, it, W, azar);
  else if (it.e === 'rayo') { s.items = s.items.filter(o => { if (o.op || Math.hypot(o.x - it.x, o.y - it.y) > RAYO + o.r) return true; otras.push(o); return false; }); for (const o of otras) if (!esBomba(o)) { pts += suma(s, o, false); if (o.e === 'grande') suelta(s, o, W, azar); else if (o.e === 'reloj') s.queda = Math.min(s.total, s.queda + MAS); } }
  s.hecho.puntos = s.puntos; if (s.P && cumplida(s.P.m, s.hecho)) s.fin = 'gana';
  return { it, que: 'bien', pts, otras };
}

// Nivel experto: la respuesta acertada vale como tres estrellas y da un segundo; fallar resta un punto y nunca quita corazones
export function acierto(s, ok, segundo = true) {
  if (ok) { s.racha++; s.puntos += 3; s.hecho.estrella = (s.hecho.estrella || 0) + 3; s.hecho.seguidas = Math.max(s.hecho.seguidas || 0, s.racha); if (segundo) s.queda = Math.min(s.total, s.queda + 1); } else { s.racha = 0; s.puntos = Math.max(0, s.puntos - 1); }
  s.hecho.puntos = s.puntos; if (s.P && cumplida(s.P.m, s.hecho)) s.fin = 'gana';
}

// Guardado por niño: p.burbujas = { max: récord de la contrarreloj, med: medallas por pantalla }. Se valida: puede venir de un archivo importado
const nat = x => Number.isFinite(x) && x > 0 ? Math.min(1e6, Math.floor(x)) : 0, obj = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {};
export const record = p => nat(obj(p.burbujas).max);
export const medallas = p => { const o = obj(obj(p.burbujas).med), r = {}; PANTALLAS.forEach((_, i) => { const v = Math.min(3, nat(o[i + 1])); if (v) r[i + 1] = v; }); return r; };
export const abiertas = p => { const m = medallas(p); let n = 1; while (n < PANTALLAS.length && m[n]) n++; return n; };
// Cambian p; quien llama lo guarda. apuntaRecord dice si se ha batido uno anterior
export function apuntaMedallas(p, n, v) { const m = medallas(p); m[n] = Math.max(m[n] || 0, Math.min(3, nat(v))); p.burbujas = { max: record(p), med: m }; }
export function apuntaRecord(p, puntos) { const a = record(p); p.burbujas = { max: Math.max(a, nat(puntos)), med: medallas(p) }; return a > 0 && puntos > a; }
// Estrellas: una cada 5 puntos, como siempre (de ahí salen las metas de los campeonatos); fuera de ellos, diez como mucho
export const premio = (s) => Math.max(1, Math.min(s.modo === 'clasica' ? 1e3 : 10, Math.floor(s.puntos / 5)));
