// Carreras de motos en línea (v4.85), sin DOM. Cada móvil mueve su moto con la física de siempre y cuenta a los demás cómo va unas pocas
// veces por segundo; entre aviso y aviso, la misma física adivina lo que hace cada rival. El puesto sale del tiempo de cada uno, medido
// en su propio móvil desde el semáforo, así que una conexión lenta no quita puestos. Manda en la sala quien la crea.
import { OBSTACULOS, MAX_CAIDAS, groundH, metaX, mundoDe, newMoto, rideY, slopeAngle, stepMoto, tramo, tramoEn, usarPantalla, TRUCOS, TAMANOS, MAX_MEJORA, MEJORADO, HUECOS } from './moto.js';
import { CORREDORES, nuevosRivales, correnRivales } from './moto-rivales.js';
import { creaPelea, limpiaJugada } from './moto-trampas.js';
import { limpiaDis } from './moto-cascos.js';
import { COLORES, CASCOS, MODELOS, PIEZAS, aspecto } from './moto-prendas.js';
import { limpiaNombre } from './progress.js';
import { cliente } from './nube.js';

export const MAX = 4, CARRERAS = 3, PUNTOS = [10, 6, 4, 2], SIN_LLEGAR = 1, PREMIO_COPA = [50, 25, 10, 0];
export const DIFICULTAD = [{ n: 'Fácil', de: 1 }, { n: 'Media', de: 5 }, { n: 'Difícil', de: 13 }];
const V = 'lpm3', SALIDA = 4200, CIERRE = 25000, TOPE = 240000, DESCANSO = 12000, AUTO = 12000, PERDIDO = 12000, AUSENTE = 5000, CADA = 3000, PASO = 1 / 60, ADIVINA = 1.1;
const fin = Number.isFinite, num = (x, a, b, d = 0) => fin(x) ? Math.max(a, Math.min(b, x)) : d, red = (x, k = 100) => Math.round(x * k) / k;
const esId = x => typeof x === 'string' && /^[a-z0-9]{6,12}$/.test(x), esBot = x => typeof x === 'string' && /^bot[0-2]$/.test(x), esCodigo = x => typeof x === 'string' && /^\d{6}$/.test(x);
export const nuevoId = (azar = Math.random) => 'j' + Array.from({ length: 9 }, () => Math.floor(azar() * 36).toString(36)).join('');
export const semillero = n => { n = Math.abs(n | 0) % 2147483646 + 1; return () => (n = (n * 16807) % 2147483647) / 2147483647; };

// ───────── Lo que llega de fuera no es de fiar: se queda solo lo que se entiende ─────────
const deLista = (l, x) => l.some(q => q.id === x) ? x : l[0].id;
export const limpiaPiel = (p, conTexto = true) => { p = p && typeof p === 'object' ? p : {}; const o = { color: deLista(COLORES, p.color), casco: deLista(CASCOS, p.casco), modelo: deLista(MODELOS, p.modelo), rueda: Object.hasOwn(TAMANOS, String(p.rueda)) ? p.rueda : 'nor', ...Object.fromEntries(Object.entries(PIEZAS).map(([k, l]) => [k, deLista(l, p[k])])), dorsal: /^\d{1,2}$/.test(p.dorsal) ? String(p.dorsal) : '7' };
  if (p.casco === 'propio' && p.dis && typeof p.dis === 'object') { o.casco = 'propio'; o.dis = limpiaDis(p.dis, conTexto); }
  if (p.mej && typeof p.mej === 'object') { let q = HUECOS; o.mej = Object.fromEntries(Object.keys(MEJORADO).map(k => { const v = Math.floor(num(p.mej[k], 0, Math.min(q, MAX_MEJORA))); q -= v; return [k, v]; })); } return o; };
// La moto con la que corre cada uno. Las ruedas y el modelo cuentan siempre, porque todos tienen su pega; las mejoras, solo si en la sala se ha elegido «Cada uno la suya»
export const motoDe = (piel, mot) => ({ ...(mot ? piel?.mej : null), tam: piel?.rueda, modelo: piel?.modelo });
const quienes = l => Array.isArray(l) ? [...new Set(l.filter(x => esId(x) || esBot(x)))].slice(0, MAX) : [];
export function limpiaEstado(p) {
  if (!p || typeof p !== 'object') return null;
  const o = { rol: p.rol === 'h' ? 'h' : 'p', nm: limpiaNombre(p.nm) || 'Piloto', piel: limpiaPiel(p.piel), fin: null, ap: p.ap && typeof p.ap === 'object' ? limpiaDis(p.ap) : null };
  if (p.fin && typeof p.fin === 'object') o.fin = { k: num(p.fin.k, 0, 1e9), t: num(p.fin.t, 0, 999) };
  if (o.rol !== 'h') return o;
  Object.assign(o, { lista: quienes(p.lista).filter(esId), pub: !!p.pub, dif: Math.floor(num(p.dif, 0, DIFICULTAD.length - 1)), auto: num(p.auto, 0, 60000), mot: !!p.mot, apu: !!p.apu && !p.pub, bote: null, car: null, res: null });
  const b = p.bote; if (b && typeof b === 'object' && !o.pub && Array.isArray(b.l)) o.bote = { k: num(b.k, 1, 1e9), gana: esId(b.gana) ? b.gana : '', l: b.l.slice(0, MAX).filter(q => q && esId(q.id)).map(q => ({ id: q.id, nm: limpiaNombre(q.nm) || 'Piloto', dis: limpiaDis(q.dis) })) };
  const c = p.car; if (c && typeof c === 'object') o.car = { k: num(c.k, 1, 1e9), num: Math.floor(num(c.num, 1, CARRERAS, 1)), n: Math.floor(num(c.n, 1, 99, 1)), sem: Math.floor(num(c.sem, 1, 1e9, 1)), mot: !!c.mot, van: quienes(c.van), queda: num(c.queda, -TOPE, SALIDA) };
  const r = p.res; if (r && typeof r === 'object' && Array.isArray(r.orden)) o.res = { k: num(r.k, 1, 1e9), sig: num(r.sig, 0, 60000), orden: r.orden.slice(0, MAX).filter(q => q && (esId(q.id) || esBot(q.id))).map(q => ({ id: q.id, t: num(q.t, 0, 999), pc: Math.floor(num(q.pc, 0, 100)), p: num(q.p, 0, 10), tot: num(q.tot, 0, 99) })) };
  return o;
}

// ───────── Una moto en un mensaje ─────────
const TECLAS = ['gas', 'turbo', 'lean', 'fwd', 'truco', 'rebufo'], LT = Object.keys(TRUCOS), LC = [...Object.keys(OBSTACULOS), 'aterrizaje', 'caballito', 'truco'];
export const mascara = I => TECLAS.reduce((s, k, i) => s | (I[k] ? 1 << i : 0), 0);
const cuerpo = b => [red(b.x, 10), red(b.y, 10), red(b.vx, 10), red(b.vy, 10), red(b.rot), red(b.vr), b.b];
export function empaca(s, I, t) {
  const c = s.crash;
  return [red(t, 1000), mascara(I), red(s.x, 10), red(s.y, 10), red(s.v, 10), red(s.vy, 10), s.air ? 1 : 0, s.air && s.sec ? s.sec.i : -1, red(s.airT), red(s.pitch, 1000), red(s.pitchV, 1000), red(s.rel, 1000), red(s.relV, 1000), red(s.turbo, 10), red(s.inv), s.meta ? red(s.meta) : 0,
    s.truco ? LT.indexOf(s.truco.id) : -1, s.truco ? red(s.truco.p) : 0, s.truco?.sigue ? 1 : 0, c ? LC.indexOf(c.tipo) : -1, ...(c ? [red(c.t), ...cuerpo(c.moto), ...cuerpo(c.piloto)] : [])];
}
// Pone en s lo que dice el mensaje. Devuelve { t, I } o null si no se entiende
export function desempaca(s, a) {
  if (!Array.isArray(a) || a.length < 20 || a.length > 40 || !a.every(fin)) return null;
  const [t, m, x, y, v, vy, air, sec, airT, pitch, pitchV, rel, relV, turbo, inv, meta, tr, tp, ts, cr] = a, lim = s.metaX + 2000;
  s.x = num(x, -200, lim); s.v = num(v, -200, 900); s.vy = num(vy, -3000, 1500); s.air = !!air; s.airT = num(airT, 0, 9); s.airFrom = s.x; s.sec = s.air ? tramo(Math.floor(num(sec, 0, 40))) : null;
  s.t = num(t, 0, 999); s.pitch = num(pitch, -60, 60); s.pitchV = num(pitchV, -20, 20); s.rel = num(rel, 0, 1.5); s.relV = num(relV, -20, 20); s.turbo = num(turbo, 0, 100); s.inv = num(inv, 0, 2); s.meta = num(meta, 0, 3); s.y = s.air ? num(y, -400, 4000) : rideY(s.x);
  s.truco = s.air && LT[tr] ? { id: LT[tr], p: num(tp, 0, 1), sigue: !!ts } : null; s.pulsado = !!(m & 16); s.hechos = []; s.minX = Math.min(s.x, s.minX); s.hits = Math.min(s.hits, MAX_CAIDAS - 2); s.crash = null; s.over = false; s.ganada = s.meta > 0;
  if (LC[cr] && a.length >= 35) {
    const b = (i, r) => ({ x: num(a[i], -400, lim), y: num(a[i + 1], -400, 4000), vx: num(a[i + 2], -2000, 2000), vy: num(a[i + 3], -2000, 2000), rot: num(a[i + 4], -99, 99), vr: num(a[i + 5], -20, 20), r, b: num(a[i + 6], 0, 99) });
    s.crash = { t: num(a[20], 0, 2.1), tipo: LC[cr], foso: !!OBSTACULOS[LC[cr]]?.foso, moto: b(21, 36), piloto: b(28, 20) }; s.air = false;
  }
  return { t: num(t, 0, 999), I: Object.fromEntries(TECLAS.map((k, i) => [k, !!(m & 1 << i)])) };
}

// ───────── Un rival que corre en otro móvil ─────────
// real: lo que se sabe de él, adelantado con la física; s: lo que se dibuja, que corrige los errores poco a poco para que no dé saltos
export function nuevoRemoto(id, e, n, mot) { const real = newMoto(n, motoDe(e.piel, mot)); return { id, corto: e.nm, piel: aspecto(e.piel), remoto: true, real, s: { ...real }, I: {}, t: 0, visto: 0, llega: 0, delante: false, dx: 0, dy: 0, dp: 0, mudo: false }; }
const copia = s => ({ ...s, truco: s.truco && { ...s.truco }, hechos: [...s.hechos], done: { ...s.done } });
function adelanta(r, t, ev) {
  const hasta = Math.min(t, r.visto + ADIVINA);
  while (r.t + PASO <= hasta && !r.mudo) {
    const s = r.real, antes = s.crash ? null : copia(s), e = stepMoto(s, r.I, PASO); r.t += PASO;
    // Solo quien conduce sabe si se ha caído: si aquí parece que sí, se espera a que lo diga
    if (s.crash && antes) { r.real = antes; r.mudo = true; break; }
    if (ev) for (const q of e) ev.push({ r, e: q });
  }
}
function pinta(r, dt) {
  const k = Math.exp(-7 * dt), q = r.real; r.dx *= k; r.dy *= k; r.dp *= k; const s = Object.assign(r.s, q);
  if (s.crash) return; s.x = q.x + r.dx;
  if (s.air) { s.y = Math.max(q.y + r.dy, groundH(s.x)); s.pitch = q.pitch + r.dp; } else { s.y = rideY(s.x); s.pitch = slopeAngle(s.x) + q.rel; }
}
export function recibe(r, a, t, ev) {
  if (!Array.isArray(a) || !(a[0] > r.visto)) return false; // llegó tarde: ya hay otro más nuevo
  const caia = !!r.real.crash, x = r.s.x, y = r.s.y, p = r.s.pitch, air = r.s.air, d = desempaca(r.real, a); if (!d) return false;
  if (r.real.crash && !caia) ev.push({ r, e: 'caida' }, { r, e: 'choque-' + r.real.crash.tipo });
  r.I = d.I; r.t = r.visto = d.t; r.mudo = false; adelanta(r, t, null); const q = r.real;
  if (q.crash || caia || Math.abs(x - q.x) > 500) r.dx = r.dy = r.dp = 0; else { r.dx = x - q.x; r.dy = air && q.air ? y - q.y : 0; r.dp = air && q.air ? Math.atan2(Math.sin(p - q.pitch), Math.cos(p - q.pitch)) : 0; }
  return true;
}

// ───────── Una carrera ─────────
// car: { k, num, n, sem, van, t0 }. Los huecos los llenan pilotos de la máquina, que corren igual en todos los móviles: misma semilla y mismos pasos
export function creaCarrera({ car, dif, yo, gente, manda, ahora, juega = () => {} }) {
  const ev = [], remotos = car.van.filter(id => id !== yo && esId(id)).map(id => nuevoRemoto(id, gente(id) || { nm: 'Piloto', piel: limpiaPiel() }, car.n, car.mot));
  const bots = nuevosRivales(car.n, { liga: dif * 2 }).map((b, i) => ({ ...b, id: 'bot' + i, azar: semillero(car.sem + i * 977) })).filter(b => car.van.includes(b.id));
  const hueco = [0, 110, 110, 170, 250][Math.min(MAX, remotos.length + 1)]; // con más gente, menos avisos de cada uno: el servidor tiene un tope por segundo
  // Los troncos: la máquina solo mira los suyos, para correr igual en todos los móviles; las personas, los de todos
  const vb = {}, vp = {}; for (const b of bots) { b.s.vuelco = vb; b.s.mira = [vb]; } for (const r of remotos) { r.real.vuelco = vp; r.real.mira = [vp, vb]; }
  let tb = 0, ult = -1e9, mas = -1, pelea = null; const ultima = {}, C = {
    ...car, remotos, bots, rivales: [...remotos, ...bots], llegue: 0, reloj: () => (ahora() - C.t0) / 1000,
    // La moto de este móvil entra en la pelea (moto-trampas.js). Cada uno cuenta sus jugadas y decide lo que le pasa a su moto; lo de la máquina lo hacen todos igual
    conMoto(s) { s.vuelco = vp; s.mira = [vp, vb]; C.pelea = pelea = creaPelea(s, C.rivales, { id: yo }); return s; },
    haz() { const a = pelea?.haz(C.reloj()); if (a) juega([car.k, a]); return a; },
    golpe(id, a) { const r = remotos.find(q => q.id === id), j = limpiaJugada(a, id), t = C.reloj(); if (!r || !pelea || !j || t < 0 || t - (ultima[id] ?? -9) < 1.5) return null; ultima[id] = t; return pelea.aplica(j, t) ? { r, j } : null; },
    sufre(dt) { const t = C.reloj(), l = pelea && t > 0 ? pelea.pasa(t, dt) : []; if (l.some(q => q.e !== 'avisa')) ult = -1e9, mas = -1; return l; },
    recibe(id, a) { const r = remotos.find(q => q.id === id); if (r) { usarPantalla(car.n); recibe(r, a, Math.max(0, C.reloj()), ev); } },
    adelantaBots(t) { usarPantalla(car.n); while (tb + PASO <= t) { tb += PASO; for (const b of bots) { ev.push(...correnRivales([b], b.s.x, PASO, tb)); if (pelea) for (const e of pelea.sufre(b.s, b.id, tb)) ev.push({ r: b, e }); } } },
    avanza(dt) { const t = C.reloj(); usarPantalla(car.n); if (t > 0) { C.adelantaBots(t); for (const r of remotos) adelanta(r, t, ev); } for (const r of remotos) pinta(r, dt); return ev.splice(0); },
    // Se avisa al cambiar de mandos, al saltar, caer o chocar y, si no pasa nada, tres o cuatro veces por segundo
    cuenta(s, I) { const n = ahora(), t = C.reloj(); if (!remotos.length || t <= 0) return false; const m = mascara(I) + (s.air ? 64 : 0) + (s.crash ? 128 : 0) + (s.meta ? 256 : 0); if (n - ult < (m !== mas ? hueco : Math.max(300, hueco))) return false; if (m === mas && s.meta > 1) return false; ult = n; mas = m; manda([car.k, ...empaca(s, I, t)]); return true; },
    parte: id => { const r = C.rivales.find(q => q.id === id); return r ? Math.max(0, Math.min(99, Math.floor(100 * (r.real || r.s).x / r.s.metaX))) : 0; },
  };
  return C;
}
// Quién ha llegado antes. l: [{ id, t (0: no llegó), pc }]; antes: puntos que llevaban en la copa
export function reparte(l, antes = {}) {
  return [...l].sort((a, b) => (a.t || 1e9) - (b.t || 1e9) || b.pc - a.pc).map((q, i) => { const p = q.t ? PUNTOS[i] : SIN_LLEGAR; return { id: q.id, t: red(q.t, 1000), pc: q.pc, p, tot: (antes[q.id] || 0) + p }; });
}
export const copaDe = orden => [...orden].sort((a, b) => b.tot - a.tot || b.p - a.p); // en un empate manda la última carrera
// Tres pistas de mundos distintos dentro de la dificultad
export function pistas(dif, azar = Math.random) {
  const l = Array.from({ length: dif ? 8 : 4 }, (_, i) => DIFICULTAD[dif].de + i), out = [];
  while (out.length < CARRERAS) { const n = l[Math.floor(azar() * l.length)]; if (!out.some(q => mundoDe(q).id === mundoDe(n).id)) out.push(n); }
  return out;
}

// ───────── La sala ─────────
// canal(alRecibir, alEstado) abre el canal: { listo, manda(tipo, datos), cierra() }. alCambiar(que): 'sala', 'carrera', 'res' o 'fuera'
export function creaSala({ canal, codigo, anfitrion = false, publica = false, dif = 0, yo, ahora = () => performance.now(), azar = Math.random, alCambiar = () => {}, id = nuevoId(azar), reloj = true }) {
  const G = new Map(), mio = { rol: anfitrion ? 'h' : 'p', nm: yo.nm, piel: limpiaPiel(yo.piel, !publica && !yo.sinTexto), fin: null, ap: null, ...(anfitrion ? { lista: [id], pub: publica, dif, auto: 0, mot: false, apu: false, bote: null, car: null, res: null } : {}) };
  let muerta = false, ultimo = -1e9, cola = null, k = 0, orden = [], totales = {}, primero = 0, resT = 0, autoT = 0, todosT = 0, vistoK = 0, vistoR = 0, pend = false; const idos = new Set();
  const S = { codigo, id, anfitrion, carrera: null, get h() { return anfitrion ? mio : [...G.values()].find(q => q.rol === 'h') || null; }, get dif() { return S.h?.dif || 0; } };
  const avisa = q => { if (!muerta) alCambiar(q); };
  const foto = () => { if (anfitrion) { if (mio.car) mio.car.queda = Math.round(mio.car.t0 - ahora()); if (mio.res) mio.res.sig = resT ? Math.max(0, Math.round(resT + DESCANSO - ahora())) : 0; mio.auto = autoT ? Math.max(0, Math.round(autoT - ahora())) : 0; } const { car, ...q } = mio; return car ? { ...q, car: { ...car, t0: undefined } } : q; };
  const envia = () => { ultimo = ahora(); pend = false; C.manda('st', { id, p: foto() }); };
  const publica_ = () => { if (pend) return; if (ahora() - ultimo > 80 || !reloj) envia(); else { pend = true; cola = setTimeout(() => !muerta && pend && envia(), 80); } };
  const C = canal((tipo, m) => {
    if (muerta || !m || !esId(m.id) || m.id === id) return;
    if (tipo === 'hi') { if (ahora() - ultimo > 250) envia(); return; }
    if (tipo === 'bye') { if (G.has(m.id)) fuera(m.id, !!m.v); return; }
    if (tipo === 'x') { const g = G.get(m.id); if (g && Array.isArray(m.a) && S.carrera && m.a[0] === S.carrera.k) { const j = S.carrera.golpe(m.id, m.a[1]); if (j) S.alGolpe?.(j); } return; }
    if (tipo === 'm') { const g = G.get(m.id); if (!g || !Array.isArray(m.a)) return; g.visto = ahora(); if (S.carrera && m.a[0] === S.carrera.k) S.carrera.recibe(m.id, m.a.slice(1)); return; }
    if (tipo !== 'st') return; const e = limpiaEstado(m.p); if (!e || !G.has(m.id) && G.size >= 12) return;
    const h = S.h; if (e.rol === 'h' && (anfitrion || h && h !== G.get(m.id))) return; // solo hay uno que manda: el primero que se vio
    const nuevo = !G.has(m.id), g = Object.assign(G.get(m.id) || {}, e, { id: m.id, visto: ahora() }); G.set(m.id, g); if (nuevo && reloj) publica_();
    if (g.fin && S.carrera && g.fin.k === S.carrera.k) { const r = S.carrera.remotos.find(q => q.id === m.id); if (r && !r.llega) r.llega = g.fin.t; }
    if (g.rol === 'h') { S.mando = g.nm; delHost(g); } if (anfitrion) S.tic(); avisa('sala');
  }, e => { if (muerta) return; if (e === 'ok') { C.manda('hi', { id }); envia(); } });
  // v: se ha ido a propósito. Si hay cascos en juego, lo pierde; si se cortó la conexión, no
  function fuera(q, v) { const g = G.get(q), b = S.h?.bote; if (v && anfitrion && b && !b.gana && b.l.some(x => x.id === q)) idos.add(q);
    if (v && g.rol === 'h' && b && !b.gana && b.l.some(x => x.id === q)) { const tot = x => g.res?.orden.find(o => o.id === x)?.tot || 0, l = b.l.filter(x => x.id !== q && g.lista.includes(x.id)).sort((x, y) => tot(y.id) - tot(x.id)); if (l[0]?.id === id) S.herencia = b.l.find(x => x.id === q); } // se fue quien mandaba: su casco, para quien iba por delante
    G.delete(q); if (g.rol === 'h') { avisa('fuera'); S.sale(); return; } if (anfitrion) { if (b && !b.gana && b.l.some(x => x.id === id) && !b.l.some(x => G.has(x.id))) { solo(); return; } S.tic(); } avisa('sala'); }
  // Ya no queda nadie más en la copa de cascos: se acaba aquí. Gana quien sigue, con los cascos de los que se fueron a propósito (v4.86.1)
  function solo() { const b = mio.bote; b.l = b.l.filter(x => x.id === id || idos.has(x.id)); b.gana = id; S.carrera = null; mio.car = mio.res = null; mio.apu = false; resT = 0; idos.clear(); S.tic(); avisa('solo'); }
  function abre(car) { S.carrera = creaCarrera({ car, dif: S.dif, yo: id, gente: q => G.has(q) ? { ...G.get(q), piel: piel(q) } : null, manda: a => C.manda('m', { id, a }), juega: a => C.manda('x', { id, a }), ahora }); }
  function delHost(h) {
    if (h.car) { const t0 = ahora() + h.car.queda;
      if (h.car.k !== vistoK) { vistoK = h.car.k; S.carrera = null; if (!h.res || h.res.k !== vistoK) { if (h.car.van.includes(id)) { abre({ ...h.car, t0 }); avisa('carrera'); } } }
      else if (S.carrera && t0 < S.carrera.t0 && S.carrera.reloj() < -.5) S.carrera.t0 = t0; } // un aviso que tardó menos afina la salida
    if (h.res && h.res.k !== vistoR) { vistoR = h.res.k; if (S.carrera?.k === vistoR) { S.ultima = S.carrera; S.carrera = null; avisa('res'); } }
  }
  // ───── La copa de cascos: solo en salas con código. Cada uno pone uno de los suyos y quien gana se los lleva todos ─────
  const enBote = () => { const b = S.h?.bote; return b && !b.gana && b.l.some(q => q.id === id) ? b : null; };
  S.apuesta = () => !!S.h?.apu; S.cadaUno = () => !!S.h?.mot; S.puesto = q => q === id ? mio.ap : G.get(q)?.ap || null; S.enJuego = () => !muerta && !!enBote()?.l.some(q => G.has(q.id) && ahora() - G.get(q.id).visto < AUSENTE); // si no hay nadie más, no hay a quién darle el casco: irse no lo pierde
  S.cid = '';
  S.ponMot = v => { if (!anfitrion || publica || S.corriendo()) return; mio.mot = !!v; publica_(); avisa('sala'); };
  S.ponApu = v => { if (!anfitrion || publica || S.corriendo()) return; mio.apu = !!v; publica_(); avisa('sala'); };
  S.pon = (cid, dis) => { if (enBote()) return; S.cid = dis ? cid : ''; mio.ap = dis ? limpiaDis(dis) : null; publica_(); avisa('sala'); };
  S.faltan = () => S.apuesta() ? S.lista().filter(q => !S.puesto(q)) : [];
  S.puede = () => !S.apuesta() || !!mio.bote && !mio.bote.gana || S.lista().length > 1 && !S.faltan().length;
  // Al acabar: qué me llevo o a quién le doy el mío. Una sola vez por copa
  let cobrado = 0; S.cobra = () => { const b = S.h?.bote; if (!b?.gana || b.k === cobrado) return null; cobrado = b.k; const cid = S.cid, yo = b.l.some(q => q.id === id); S.cid = ''; mio.ap = null; publica_(); if (!yo) return null; return b.gana === id ? { gano: b.l.filter(q => q.id !== id) } : { pierdo: cid, quien: b.l.find(q => q.id === b.gana)?.nm || 'otro piloto' }; };
  S.vuelve = () => { if (!anfitrion || S.corriendo()) return; mio.car = mio.res = mio.bote = null; mio.apu = false; resT = 0; idos.clear(); publica_(); avisa('sala'); };
  const piel = q => { const p = G.get(q).piel; return p.dis && S.h?.pub ? { ...p, dis: { ...p.dis, t: '' } } : p; }; // en una sala abierta no se leen textos de nadie
  S.nombre = q => q === id ? mio.nm : esBot(q) ? CORREDORES[+q.at(-1)].corto : G.get(q)?.nm || S.ultima?.rivales.find(r => r.id === q)?.corto || 'Piloto';
  S.piel = q => q === id ? aspecto(mio.piel) : esBot(q) ? aspecto(CORREDORES[+q.at(-1)]) : G.has(q) ? aspecto(piel(q)) : S.ultima?.rivales.find(r => r.id === q)?.piel || aspecto(limpiaPiel());
  S.lista = () => S.h?.lista || []; S.dentro = () => S.lista().includes(id); S.llena = () => !S.dentro() && S.lista().length >= MAX; S.corriendo = () => !!(S.h?.car && S.h.res?.k !== S.h.car.k);
  S.res = () => S.h?.res || null; S.num = () => S.h?.car?.num || 0; S.final = () => S.num() === CARRERAS;
  S.quedan = () => anfitrion ? mio.auto : Math.max(0, (S.h?.auto || 0) - (ahora() - (S.h?.visto || 0)));
  S.sigue = () => S.final() ? 0 : anfitrion ? (resT ? Math.max(0, resT + DESCANSO - ahora()) : 0) : Math.max(0, (S.res()?.sig || 0) - (ahora() - (S.h?.visto || 0)));
  S.pide = () => C.manda('hi', { id });
  // He llegado: mi tiempo es el de mi reloj
  S.llego = t => { if (!S.carrera || S.carrera.llegue) return; S.carrera.llegue = t; mio.fin = { k: S.carrera.k, t: red(t, 1000) }; envia(); if (anfitrion) S.tic(); };
  S.miMoto = () => motoDe(mio.piel, S.carrera?.mot);
  S.ponDif = d => { if (!anfitrion || S.corriendo()) return; mio.dif = d; publica_(); avisa('sala'); };
  // Solo quien crea la sala: empezar una copa o pasar a la carrera siguiente
  S.empieza = () => {
    if (!anfitrion || muerta || S.corriendo()) return false; const sigue = mio.car && mio.car.num < CARRERAS ? mio.car.num : 0;
    if (!S.puede()) return false;
    if (!sigue) { totales = {}; orden = pistas(mio.dif, azar); idos.clear(); mio.bote = mio.apu ? { k: 1 + Math.floor(azar() * 1e9), gana: '', l: mio.lista.map(q => ({ id: q, nm: S.nombre(q), dis: S.puesto(q) })) } : null; }
    const van = mio.bote ? mio.lista.filter(q => mio.bote.l.some(x => x.id === q)) : [...mio.lista]; if (!mio.bote) for (let i = 0; van.length < MAX; i++) van.push('bot' + i); // con cascos en juego, sin la máquina
    k = Math.max(k + 1, Math.floor(azar() * 1e6) * 1000); mio.car = { k, num: sigue + 1, n: orden[sigue], sem: 1 + Math.floor(azar() * 1e9), mot: !!mio.mot, van, t0: ahora() + SALIDA }; mio.res = null; mio.fin = null; autoT = resT = primero = todosT = 0;
    abre({ ...mio.car }); envia(); avisa('carrera'); return true;
  };
  S.tic = () => {
    if (muerta) return; const t = ahora();
    for (const [q, g] of [...G]) if (t - g.visto > PERDIDO) { fuera(q); if (muerta) return; }
    if (t - ultimo > CADA) envia(); if (!anfitrion) return;
    // La lista: por orden de llegada, hasta cuatro
    const l = mio.lista.filter(q => q === id || G.has(q)); for (const q of G.keys()) if (l.length < MAX && !l.includes(q)) l.push(q);
    if (String(l) !== String(mio.lista)) { mio.lista = l; publica_(); avisa('sala'); }
    const c = S.carrera;
    if (c) {
      const van = mio.car.van.filter(q => q === id || G.has(q)), T = q => q === id ? c.llegue : G.get(q).fin?.k === c.k ? G.get(q).fin.t : 0, hechos = van.filter(T), r = c.reloj();
      if (hechos.length && !primero) primero = t;
      if (hechos.length === van.length) { todosT ||= t; if (t - todosT < 2400) return; } // un momento para ver la llegada
      else if (!(primero && t - primero > CIERRE) && r * 1000 < TOPE) return;
      c.adelantaBots(Math.max(0, r)); const l = [...van.map(q => ({ id: q, t: T(q), pc: T(q) ? 100 : q === id ? S.miParte?.() || 0 : c.parte(q) })), ...c.bots.map(b => ({ id: b.id, t: b.llega, pc: b.llega ? 100 : c.parte(b.id) }))];
      const o = reparte(l, totales); for (const q of o) totales[q.id] = q.tot; mio.res = { k: c.k, orden: o, sig: 0 }; resT = mio.car.num < CARRERAS ? t : 0; S.ultima = c; S.carrera = null;
      if (mio.bote && !resT) { const esta = q => q === id || G.has(q); mio.bote.l = mio.bote.l.filter(q => esta(q.id) || idos.has(q.id)); mio.bote.gana = copaDe(o).find(q => esta(q.id))?.id || id; mio.apu = false; }
      envia(); avisa('res'); return;
    }
    if (resT && t - resT > DESCANSO) { S.empieza(); return; }
    // En una sala pública la primera carrera sale sola, para que nadie espere de más
    if (publica && !mio.car) { if (mio.lista.length > 1 && !autoT) { autoT = t + AUTO; publica_(); } else if (mio.lista.length < 2 && autoT) { autoT = 0; publica_(); } if (autoT && t >= autoT) S.empieza(); }
  };
  S.sale = (queriendo = false) => { if (muerta) return; const bye = () => C.manda('bye', { id, v: queriendo ? 1 : 0 }); bye(); if (queriendo && reloj) { setTimeout(bye, 120); setTimeout(bye, 300); } // de irse depende un casco: se dice más de una vez
  muerta = true; clearInterval(iv); clearTimeout(cola); setTimeout(() => C.cierra(), queriendo ? 450 : 150); };
  S.muerta = () => muerta; S.listo = C.listo; const iv = reloj ? setInterval(S.tic, 250) : 0; return S;
}

// ───────── Los canales: Supabase, o pestañas del mismo navegador con #localnet (pruebas) ─────────
const ENTRA = ['x', 'st', 'hi', 'bye', 'm', 'ad', 'q'];
export async function red_(nombre) {
  nombre = V + '-' + nombre;
  if (typeof location !== 'undefined' && /localnet/.test(location.hash)) return (al, est) => { const b = new BroadcastChannel(nombre); let si = true; b.onmessage = e => al(e.data.t, e.data.m); setTimeout(() => si && est('ok'), 0); return { listo: Promise.resolve(), manda: (t, m) => si && b.postMessage({ t, m: JSON.parse(JSON.stringify(m)) }), cierra: () => { si = false; b.close(); } }; };
  const sb = await cliente();
  return (al, est) => {
    let ch, cerrado = false, caido = 0, hecho, falla; const listo = new Promise((a, b) => { hecho = a; falla = b; }); listo.catch(() => {}); const tope = setTimeout(() => falla(new Error('timeout')), 9000);
    const abre = () => { const c = ch = sb.channel(nombre, { config: { broadcast: { self: false, ack: false } } }); for (const t of ENTRA) c.on('broadcast', { event: t }, ({ payload }) => c === ch && !cerrado && al(t, payload));
      c.subscribe(s => { if (c !== ch || cerrado) return; if (s === 'SUBSCRIBED') { caido = 0; clearTimeout(tope); hecho(); est('ok'); } else if (!caido) caido = Date.now(); }); };
    abre(); // si el canal lleva un rato caído, se rehace
    const iv = setInterval(async () => { if (cerrado || !ch || ch.state === 'joined') return; if (!caido) caido = Date.now(); if (Date.now() - caido < 7000) return; const v = ch; ch = null; try { await sb.removeChannel(v); } catch { } if (!cerrado) { caido = Date.now(); abre(); } }, 2000);
    return { listo, manda: (t, m) => { if (!cerrado && ch?.state === 'joined') ch.send({ type: 'broadcast', event: t, payload: m }).catch(() => {}); }, cierra: () => { cerrado = true; clearInterval(iv); clearTimeout(tope); const c = ch; ch = null; if (c) sb.removeChannel(c).catch(() => {}); } };
  };
}
const espera = ms => new Promise(r => setTimeout(r, ms));
// Entra en una sala. Devuelve la sala, o lanza 'no-hay' o 'llena'
export async function entra(codigo, o) {
  const S = creaSala({ ...o, canal: await red_(codigo), codigo }); try { await S.listo; } catch (e) { S.sale(); throw e; }
  for (let i = 0; i < 30 && !S.h; i++) { await espera(200); if (i % 5 === 4) S.pide(); } if (!S.h) { S.sale(); throw new Error('no-hay'); }
  for (let i = 0; i < 12 && !S.dentro() && !S.llena(); i++) await espera(200); if (!S.dentro()) { S.sale(); throw new Error('llena'); }
  return S;
}
// Crea una sala con un código libre
export async function crea(o) {
  for (let i = 0; i < 4; i++) { const codigo = String(100000 + Math.floor(Math.random() * 900000)); let ocupada = false; const canal = await red_(codigo);
    const S = creaSala({ ...o, codigo, anfitrion: true, canal: (al, est) => canal((t, m) => { if (t === 'st' && m?.p?.rol === 'h') ocupada = true; al(t, m); }, est) }); try { await S.listo; } catch (e) { S.sale(); throw e; }
    S.pide(); await espera(450); if (!ocupada) return S; S.sale(); }
  throw new Error('no-hay');
}
// Las salas públicas se anuncian en un canal común. Mientras dura, cuenta las abiertas y anuncia la propia
export async function tablon({ anuncio = () => null, alVer = () => {} } = {}) {
  const L = new Map(), canal = await red_('salas'), di = () => { const a = anuncio(); if (a) C.manda('ad', a); };
  const C = canal((t, m) => { if (t === 'q') di(); else if (t === 'ad' && m && esCodigo(m.c)) { const a = { c: m.c, n: Math.floor(num(m.n, 1, 99, 99)), f: m.f === 'sala' ? 'sala' : 'carrera', t: Date.now() }; L.set(a.c, a); if (L.size > 200) L.delete(L.keys().next().value); alVer(a); } }, e => { if (e === 'ok') { C.manda('q', {}); di(); } });
  await C.listo.catch(e => { C.cierra(); throw e; }); const iv = setInterval(di, 4000);
  return { abiertas: () => [...L.values()].filter(a => a.n < MAX && Date.now() - a.t < 9000).sort((a, b) => (a.f !== 'sala') - (b.f !== 'sala') || b.n - a.n || (a.c < b.c ? -1 : 1)), di, cierra: () => { clearInterval(iv); C.cierra(); } };
}
// ¿Me cambio de sala? Solo si estoy solo esperando: a una donde ya hay gente o, si los dos están solos, a la de código menor (así no se cruzan)
export const meMudo = (a, mia, solo) => solo && a.c !== mia && a.f === 'sala' && a.n < MAX && (a.n > 1 || a.c < mia);
