// Motocross: física y circuito puros (sin DOM), como trayectoria.js en Penaltis.
// Coordenadas del mundo: x avanza hacia la derecha, y es la altura. Un mismo groundH(x) sirve
// para la física y para el dibujo, así que ruedas, rampas y obstáculos comparten siempre el suelo.
//
// El circuito es una cadena de tramos: llano con ondulaciones → rampa → obstáculos → aterrizaje.
// Solo se salta con las rampas, y los obstáculos solo aparecen detrás de una.
export const HB = 40;            // media distancia entre ejes
export const PIT = 95;           // profundidad de un foso
export const KMH = .15;          // unidades/s → km/h del marcador
export const MAX_CAIDAS = 3;
const G = 900, VMAX = 580, VTURBO = 820;

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const wrapPi = a => { a = (a + Math.PI) % (Math.PI * 2); return (a < 0 ? a + Math.PI * 2 : a) - Math.PI; };
const smooth = t => t * t * (3 - 2 * t);
// Generación determinista: el recorrido no se acaba y es el mismo para todos.
export const hash = n => { let h = Math.imul(n + 0x9e3779b9, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); h ^= h >>> 16; return (h >>> 0) / 4294967296; };

// Rampas: L largo, H alto, top meseta final, exp curva del perfil (1 = recta), giro inicial en el aire.
export const RAMPAS = {
  madera: { L: 220, H: 100, top: 0, exp: 1, giro: 0 },
  tierra: { L: 240, H: 100, top: 0, exp: 1.6, giro: .2 },
  plataforma: { L: 210, H: 92, top: 240, exp: 0, giro: 0 },
  doble: { L: 240, H: 112, top: 0, exp: 1.5, giro: .1 },
  gigante: { L: 300, H: 160, top: 0, exp: 1.8, giro: .7 },
};
// Obstáculos: w ancho y h alto de cada pieza; los fosos son un hueco de verdad en el suelo.
export const OBSTACULOS = {
  piedras: { w: 78, h: 50 }, troncos: { w: 108, h: 62 }, barrera: { w: 66, h: 56 }, neumaticos: { w: 84, h: 60 },
  barriles: { w: 92, h: 62 }, paja: { w: 96, h: 56 }, coche: { w: 170, h: 68 },
  agua: { foso: true }, barro: { foso: true },
};
const INICIO = [['madera', 'piedras'], ['tierra', 'troncos'], ['plataforma', 'barrera'], ['doble', 'agua'], ['gigante', 'neumaticos'], ['madera', 'barro'], ['tierra', 'coche']];

function launchVy(tipo, v) {
  const r = RAMPAS[tipo];
  if (tipo === 'plataforma') return 130;
  return Math.min(tipo === 'gigante' ? 590 : 480, v * (r.exp * r.H / r.L) * 1.1 + 40);
}
// Hasta dónde llega la rueda trasera (medido desde el borde de la rampa) saltando a velocidad v.
export function alcance(tipo, v, yL = 0) {
  const vy = launchVy(tipo, v), y0 = RAMPAS[tipo].H * (tipo === 'plataforma' ? 1 : .85);
  return v * .97 * (vy + Math.sqrt(vy * vy + 2 * G * (y0 - yL))) / G - 2 * HB;
}

const tramos = [];
export function tramo(i) {
  while (tramos.length <= i) construir(tramos.length);
  return tramos[i];
}
function construir(i) {
  const p = tramos[i - 1], h = k => hash(i * 131 + k);
  let tipo, obst;
  if (i < INICIO.length) [tipo, obst] = INICIO[i];
  else {
    const T = Object.keys(RAMPAS).filter(t => t !== p.tipo), O = Object.keys(OBSTACULOS).filter(o => o !== p.obst);
    tipo = T[Math.floor(h(1) * T.length)]; obst = O[Math.floor(h(2) * O.length)];
  }
  if (tipo === 'plataforma' && obst === 'coche') obst = 'paja';
  const R = RAMPAS[tipo];
  const turbo = i >= 7 && i % 4 === 3 && tipo !== 'plataforma';
  // Velocidad mínima para pasar: sube poco a poco; los saltos de turbo piden más de la punta normal.
  const vReq = turbo ? 650 : 320 + Math.min(130, i * 14) + h(3) * 25;
  const from = p ? p.end : 260, level0 = p ? p.level : 0;
  const r = from + 720 + h(4) * 320 + (p && p.tipo === 'gigante' ? 350 : 0);
  const lip = r + R.L + R.top, level = (h(5) - .5) * 110;
  const landH = tipo === 'doble' ? 55 : 0;
  const zoneEnd = lip + Math.max(110, alcance(tipo, vReq, landH) - 12);
  const s = { i, tipo, obst, r, L: R.L, H: R.H, top: R.top, lip, level, level0, from, zoneEnd, vReq, turbo, landH,
    a1: 14 + h(6) * 24, a2: (h(7) - .5) * 26, whoops: i > 1 && h(8) < .35, items: [], pit: null };
  s.end = zoneEnd + (landH ? 300 : 40);
  const O = OBSTACULOS[obst];
  if (O.foso) s.pit = { a: lip + 22, b: zoneEnd, tipo: obst };
  else {
    const a = lip + 45, b = Math.max(a + O.w, zoneEnd - 52), n = clamp(Math.floor((b - a) / (O.w + 6)), 1, 6), step = n > 1 ? O.w + 6 : 0;
    for (let k = 0; k < n; k++) s.items.push({ id: `o${i}_${k}`, tipo: obst, x: b - O.w / 2 - k * step, w: O.w, h: O.h, k });
  }
  // Recogibles: arco de monedas sobre el salto, fila en el llano, rayo y bidón de gasolina.
  s.pick = [];
  const v = vReq * 1.06, vy = launchVy(tipo, v), T = (zoneEnd - lip + 2 * HB) / v;
  for (let k = 0; k < 5; k++) { const t = T * (k + .6) / 5.4;
    s.pick.push({ id: `c${i}_${k}`, type: 'moneda', x: lip - HB + v * t, y: level + R.H * .85 + vy * t - G / 2 * t * t + 45 }); }
  const mid = from + (r - from) * .14;
  for (let k = 0; k < 3; k++) s.pick.push({ id: `m${i}_${k}`, type: 'moneda', x: mid + k * 62, dy: 58 });
  if (turbo || i % 2 === 1) s.pick.push({ id: 't' + i, type: 'turbo', x: from + (r - from) * .37, dy: 62 });
  if (i % 3 === 2) s.pick.push({ id: 'g' + i, type: 'bidon', x: from + (r - from) * .52, dy: 56 });
  tramos.push(s);
  for (const q of s.pick) if (q.dy) q.y = groundH(q.x) + q.dy;
}
// Tramo al que pertenece x: desde el final del anterior hasta el final de este.
export function tramoEn(x) {
  let hi = 1; while (tramo(hi).end <= x) hi *= 2;
  let lo = 0; while (lo < hi) { const m = (lo + hi) >> 1; if (tramos[m].end > x) hi = m; else lo = m + 1; }
  return tramos[lo];
}
export function tramosEntre(a, b) { const out = []; let i = tramoEn(a).i; do out.push(tramo(i)); while (tramo(i++).end < b); return out; }

// Nivel del terreno sin rampas ni fosos (el arcén donde se colocan público y árboles).
export function arcen(x, s = tramoEn(x)) {
  if (x >= s.r) return s.level;
  if (x <= s.from) return s.level0;
  const len = s.r - s.from, t = (x - s.from) / len, win = Math.sin(Math.PI * t) ** 2;
  let y = s.level0 + (s.level - s.level0) * smooth(t);
  y += win * (s.a1 * Math.sin(t * Math.PI * 4) + s.a2 * Math.sin(t * Math.PI * 7));
  return y;
}
const perfil = (s, u) => s.tipo === 'plataforma' ? smooth(u) : Math.pow(u, RAMPAS[s.tipo].exp);
export function groundH(x, s = tramoEn(x)) {
  const b = arcen(x, s);
  if (x < s.r) {
    if (!s.whoops || x < s.from) return b;
    const t = (x - s.from) / (s.r - s.from);           // baches de motocross
    return b + (t > .38 && t < .82 ? 8 * (1 - Math.cos((t - .38) / .44 * Math.PI * 2 * 4)) / 2 : 0);
  }
  if (x < s.lip) return b + s.H * (x < s.r + s.L ? perfil(s, (x - s.r) / s.L) : 1);
  if (s.pit && x > s.pit.a && x < s.pit.b) return b - PIT;
  if (s.landH && x >= s.zoneEnd) {                      // montículo de recepción de los dobles
    const u = x - s.zoneEnd;
    return b + s.landH * (u < 30 ? smooth(.4 + .6 * u / 30) : 1 - smooth(clamp((u - 30) / 270, 0, 1)));
  }
  return b;
}
// Ángulo de la moto apoyada: la recta entre las dos ruedas, para que ambas toquen el suelo.
// La distancia entre ejes es fija, así que en cuesta la delantera cae un poco más cerca: se ajusta en 4 pasadas.
export function slopeAngle(x) {
  const rx = x - HB, ry = groundH(rx); let a = 0;
  for (let i = 0; i < 4; i++) { const f = 2 * HB * Math.cos(a); a = Math.atan2(groundH(rx + f) - ry, f); }
  return a;
}
export const rideY = x => groundH(x - HB) + HB * Math.sin(slopeAngle(x));

export function newMoto() {
  return {
    x: 0, v: 0, y: rideY(0), vy: 0, air: false, airT: 0, airFrom: 0, sec: null, rot: 0,
    pitch: slopeAngle(0), pitchV: 0, rel: 0, relV: 0, wheelie: 0, // rel: rueda delantera levantada
    fuel: 100, turbo: 40, turboOn: false, coins: 0, score: 0, dist: 0, hits: 0, saltos: 0,
    crash: null, inv: 0, minX: -120, squash: 0, over: false, reason: '', done: {}, shake: 0, seco: 0,
  };
}

// Aterrizaje según el ángulo de la moto frente al suelo: limpio, brusco o caída.
export function landingKind(pitch, ang) {
  const diff = Math.abs(wrapPi(pitch - ang));
  return diff < .5 ? 'limpio' : diff < 1.05 ? 'brusco' : 'caida';
}
// Puntos de apoyo de las ruedas {rx, ry, fx, fy}. En el caballito la trasera sigue en el suelo.
export function ruedas(s) {
  const c = Math.cos(s.pitch) * HB, n = Math.sin(s.pitch) * HB;
  if (s.air || s.crash) return { rx: s.x - c, ry: s.y - n, fx: s.x + c, fy: s.y + n };
  const rx = s.x - HB, ry = groundH(rx);
  return { rx, ry, fx: rx + 2 * c, fy: ry + 2 * n };
}

const MOTIVO = { piedras: '¡Contra las piedras!', troncos: '¡Contra los troncos!', barrera: '¡Contra la barrera!', neumaticos: '¡Contra los neumáticos!',
  barriles: '¡Contra los barriles!', paja: '¡Contra la paja!', coche: '¡Contra el coche!', agua: '¡Al agua!', barro: '¡Al barro!',
  aterrizaje: '¡Mal aterrizaje!', caballito: '¡Te pasaste de caballito!' };
// Caída: moto y piloto salen por separado y ruedan; luego se vuelve a la pista pasado el obstáculo.
function caer(s, tipo, ev) {
  const foso = tipo === 'agua' || tipo === 'barro', v = Math.max(120, s.v);
  const cb = tipo === 'caballito';
  s.crash = { t: 0, tipo, foso,
    moto: { x: s.x, y: s.y + 22, vx: foso ? v * .35 : cb ? v * .6 : tipo === 'aterrizaje' ? v * .5 : -90, vy: foso ? -60 : cb ? 90 : 250, rot: s.pitch, vr: foso ? -2 : cb ? 3 : 4.5, r: 36, b: 0 },
    piloto: { x: s.x - 4, y: s.y + 80, vx: foso ? v * .4 : cb ? v * .15 : v * .55, vy: foso ? 170 : cb ? 150 : 390, rot: s.pitch, vr: cb ? 5 : -8, r: 20, b: 0 } };
  s.hits++; s.shake = .6; s.v = 0; s.vy = 0; s.air = false; s.turboOn = false; s.wheelie = 0; s.rel = 0; s.relV = 0;
  s.reason = MOTIVO[tipo]; ev.push('caida', 'choque-' + tipo);
}
function rodar(b, dt, sec, ev, solido) {
  b.vy -= G * dt; b.y += b.vy * dt; b.rot += b.vr * dt;
  let nx = b.x + b.vx * dt;
  if (solido) for (const o of sec.items) if (Math.abs(nx - o.x) < o.w / 2 + 26 && b.y < sec.level + o.h && b.x < o.x) { nx = b.x; b.vx = -Math.abs(b.vx) * .3; }
  if (sec.pit && b.y < sec.level - 5 && b.x > sec.pit.a && b.x < sec.pit.b) { nx = clamp(nx, sec.pit.a + 40, sec.pit.b - 40); b.vx *= .97; }
  b.x = nx;
  let suelo = groundH(b.x) + b.r;
  if (!solido) for (const o of sec.items) if (Math.abs(b.x - o.x) < o.w / 2) suelo = sec.level + o.h + b.r; // el piloto rebota por encima
  if (b.y < suelo) {
    if (b.vy < -160) { ev.push(solido ? 'bote-moto' : 'bote-piloto'); }
    b.y = suelo; b.vy = b.vy < -120 ? -b.vy * .38 : 0; b.vx *= .72; b.vr *= .6; b.b++;
    if (!b.vy) { b.vx *= Math.max(0, 1 - 5 * dt); const q = solido ? 2 * Math.round((b.rot / Math.PI - 1) / 2) + 1 : Math.round(b.rot / Math.PI - .5) + .5; b.vr = 0; b.rot += (q * Math.PI - b.rot) * Math.min(1, 9 * dt); } // la moto acaba ruedas arriba; el piloto, tumbado
  }
}
function stepCaida(s, dt, ev) {
  const c = s.crash, sec = tramoEn(s.x); c.t += dt;
  rodar(c.moto, dt, sec, ev, true); rodar(c.piloto, dt, sec, ev, false);
  s.shake = Math.max(0, s.shake - dt);
  if (c.t < 2.1) return;
  if (s.hits >= MAX_CAIDAS) { s.over = true; return; }
  // Vuelta a la pista: si estaba cerca de la rampa o en ella, después del obstáculo.
  const x = s.x > sec.r - 700 ? sec.end + HB + 15 : Math.max(s.x, s.minX);
  s.crash = null; s.x = x; s.y = rideY(x); s.pitch = slopeAngle(x); s.pitchV = 0; s.v = 260; s.inv = 1.8;
  s.minX = Math.max(s.minX, x); s.fuel = Math.max(35, s.fuel); s.reason = ''; ev.push('vuelve');
}

// Un paso de física. input: {gas, brake, lean, turbo}. Devuelve eventos para efectos/sonido.
export function stepMoto(s, input, dt) {
  const ev = [];
  if (s.over) return ev;
  dt = Math.min(dt, .04);
  if (s.crash) { stepCaida(s, dt, ev); return ev; }
  // Pasos cortos: a velocidad de turbo no se atraviesa ningún obstáculo.
  const n = Math.ceil(dt / .012);
  for (let k = 0; k < n && !s.crash && !s.over; k++) paso(s, input, dt / n, ev);
  return ev;
}
function paso(s, input, dt, ev) {
  s.inv = Math.max(0, s.inv - dt); s.shake = Math.max(0, s.shake - dt);
  s.squash += (0 - s.squash) * Math.min(1, 7 * dt);
  s.turboOn = !!(input.turbo && s.turbo > 0 && s.fuel > 0);
  if (s.turboOn) { s.turbo = Math.max(0, s.turbo - 30 * dt); if (s.turbo === 0) ev.push('turbo-fin'); }

  if (!s.air) {
    const ang = slopeAngle(s.x), slope = Math.tan(ang);
    if (s.turboOn) s.v += 760 * dt;
    else if (input.gas && s.fuel > 0 && s.v < VMAX) s.v += 350 * dt;
    if (input.brake) s.v -= 520 * dt * Math.sign(s.v || 1);
    s.v -= s.v * .30 * dt + slope * 260 * dt;           // rozamiento y pendiente
    if (s.v > VMAX && !s.turboOn) s.v -= (s.v - VMAX) * 1.6 * dt;
    s.v = clamp(s.v, -140, VTURBO);
    if (!input.gas && Math.abs(s.v) < 30 && Math.abs(slope) < .3) s.v *= Math.max(0, 1 - 6 * dt);
    // El gasto sube con cada tramo: hasta la mejor carrera acaba, y los bidones cuentan.
    if (input.gas) s.fuel = Math.max(0, s.fuel - (2.6 + Math.abs(s.v) / VMAX * 2.6) * (1 + tramoEn(s.x).i * .11) * dt);
    s.x += s.v * dt;
    if (s.x < s.minX) { s.x = s.minX; s.v = Math.max(0, s.v); }

    // Caballito: RUEDA levanta la rueda delantera; el freno la baja.
    if (input.lean && s.v > 130) s.relV += 2.7 * dt;
    else if (input.brake) s.relV -= 5.2 * dt;
    else s.relV -= (s.rel > .12 ? 2.6 : 7) * dt;
    s.relV *= Math.max(0, 1 - 3.2 * dt);
    s.rel += s.relV * dt;
    if (s.rel <= 0) { s.rel = 0; s.relV = Math.max(0, s.relV); }
    if (s.rel > .34 && s.v > 130) {
      s.wheelie += dt; s.score += 26 * dt; s.turbo = Math.min(100, s.turbo + 7 * dt);
      if (s.wheelie > .6 && !s._wMsg) { s._wMsg = true; ev.push('caballito'); }
      if (s.rel > .95) ev.push('peligro');
    } else { if (s.wheelie > 1.2) ev.push('caballito-fin'); s.wheelie = 0; s._wMsg = false; }
    if (s.rel > 1.45) { caer(s, 'caballito', ev); return; }

    const sec = tramoEn(s.x);
    if (s.x + HB >= sec.lip && s.x < sec.lip) {
      // Despegue: al llegar la rueda delantera al borde de la rampa, y solo ahí.
      s.x = sec.lip - HB; s.y = (groundH(s.x - HB) + groundH(sec.lip - .5)) / 2;
      s.pitch = Math.atan2(groundH(sec.lip - .5) - groundH(s.x - HB), 2 * HB) + s.rel;
      s.v = Math.max(150, s.v); s.vy = launchVy(sec.tipo, s.v);
      s.pitchV = RAMPAS[sec.tipo].giro; s.air = true; s.airT = 0; s.airFrom = s.x; s.sec = sec; s.rot = 0; s.rel = 0; s.relV = 0; s.wheelie = 0;
      ev.push('rampa');
    } else {
      s.y = rideY(s.x); s.pitch = slopeAngle(s.x) + s.rel;
      if (choca(s, sec, ev)) return;
    }
  } else {
    const sec = s.sec;
    s.airT += dt; s.vy -= G * dt; s.v -= s.v * .03 * dt;
    if (s.turboOn) s.v = Math.min(VTURBO, s.v + 160 * dt);
    s.x += s.v * dt; s.y += s.vy * dt;
    // RUEDA gira hacia atrás y FRENO hacia delante; sin tocar nada la moto busca el suelo.
    const spin = (input.lean ? 5.4 : 0) - (input.brake ? 5.4 : 0);
    if (spin) s.pitchV += (spin - s.pitchV) * Math.min(1, 7 * dt);
    else {
      const want = clamp(wrapPi(slopeAngle(Math.max(s.x + 90, sec.zoneEnd + 90)) - s.pitch) * 2.8, -2.6, 2.6);
      s.pitchV += (want - s.pitchV) * Math.min(1, 4.5 * dt);
    }
    s.pitch += s.pitchV * dt; s.rot += s.pitchV * dt;
    if (choca(s, sec, ev)) return;
    aterriza(s, sec, ev); if (s.crash) return;
  }
  s.dist = Math.max(s.dist, s.x);
  s.score += Math.max(0, s.v) * dt * .012;              // puntos por avanzar

  for (const sec of tramosEntre(s.x - 80, s.x + 80)) for (const p of sec.pick) {
    if (s.done[p.id] || Math.hypot(p.x - s.x, p.y - (s.y + 48)) > 72) continue;
    s.done[p.id] = 1;
    if (p.type === 'moneda') { s.coins++; s.score += 10; s.fuel = Math.min(100, s.fuel + 1.5); ev.push('moneda'); }
    else if (p.type === 'turbo') { s.turbo = Math.min(100, s.turbo + 55); ev.push('turbo-carga'); }
    else { s.fuel = Math.min(100, s.fuel + 40); ev.push('bidon'); }
  }
  s.seco = s.fuel <= 0 ? s.seco + dt : 0;
  if (s.fuel <= 0 && !s.air && (Math.abs(s.v) < 24 || s.seco > 5)) { s.over = true; s.reason = 'Sin gasolina'; ev.push('sin-gasolina'); }
}
function choca(s, sec, ev) {
  const w = ruedas(s);
  for (const [x, y] of [[w.fx, w.fy], [w.rx, w.ry]]) {
    for (const o of sec.items) if (Math.abs(x - o.x) < o.w / 2 && y < sec.level + o.h * .8) { caer(s, o.tipo, ev); return true; }
    if (sec.pit && x > sec.pit.a && x < sec.pit.b && y < sec.level - 16) { caer(s, sec.pit.tipo, ev); return true; }
  }
  return false;
}
function aterriza(s, sec, ev) {
  const w = ruedas(s), toca = (x, y) => x > sec.lip && !(sec.pit && x > sec.pit.a && x < sec.pit.b) && y <= groundH(x);
  const bx = s.x - Math.sin(s.pitch) * 85, by = s.y + Math.cos(s.pitch) * 85;
  if (toca(bx, by)) { caer(s, 'aterrizaje', ev); return; }  // de cabeza
  if (!toca(w.fx, w.fy) && !toca(w.rx, w.ry)) return;
  if (sec.pit && s.x - HB < sec.pit.b && s.x + HB > sec.pit.a) {
    if (sec.pit.b - (s.x - HB) > 46) { caer(s, sec.pit.tipo, ev); return; }
    s.x = sec.pit.b + HB + 1;                               // por los pelos: la rueda trasera sube al borde
  }
  const ang = slopeAngle(s.x), kind = landingKind(s.pitch, ang), largo = s.x - s.airFrom;
  if (kind === 'caida') { caer(s, 'aterrizaje', ev); return; }
  s.air = false; s.y = rideY(s.x); s.squash = Math.min(1, -s.vy / 520); s.vy = 0;
  ev.push('toma');
  if (s.x - HB >= sec.zoneEnd - 2) {
    s.minX = Math.max(s.minX, sec.zoneEnd + HB + 2);
    if (!s.done['s' + sec.i]) { s.done['s' + sec.i] = 1; s.saltos++; s.score += 25; ev.push('superado-' + sec.obst); }
  }
  if (Math.abs(s.rot) > 5) { s.score += 120; s.turbo = Math.min(100, s.turbo + 30); ev.push('voltereta'); }
  else if (kind === 'brusco') { s.v *= .6; s.shake = .4; ev.push('brusco'); }
  else if (largo > 900) { s.score += 60; ev.push('salto-largo'); }
  else if (Math.abs(wrapPi(s.pitch - ang)) < .16) { s.score += 30; ev.push('aterrizaje'); }
  s.rel = clamp(wrapPi(s.pitch - ang), 0, .6); s.relV = 0; s.pitch = ang + s.rel; s.pitchV = 0;
}
