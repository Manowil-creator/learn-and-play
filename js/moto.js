// Moto de colinas: física pura (sin DOM), como trayectoria.js en Penaltis.
// Coordenadas del mundo: x avanza hacia la derecha, y es la altura sobre la base.
// El terreno es una suma de senos: h(x) altura y h'(x) pendiente (subida positiva).
export const groundH = x => Math.sin(x / 460) * 150 + Math.sin(x / 195) * 58 + Math.sin(x / 1000) * 80;
export const groundSlope = x => Math.cos(x / 460) * 150 / 460 + Math.cos(x / 195) * 58 / 195 + Math.cos(x / 1000) * 80 / 1000;
export const slopeAngle = x => Math.atan(groundSlope(x));

// Generación determinista por tramos: el recorrido no se acaba y es el mismo para todos.
const hash = n => { let h = Math.imul(n + 0x9e3779b9, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); h ^= h >>> 16; return (h >>> 0) / 4294967296; };
// Obstáculos: roca (frena mucho; muy rápido, caída), tronco (frena) y charco (frena un poco y salpica).
export function obstacleAt(i) {
  if (i < 1) return null;
  const x = i * 1650 + 500 + hash(i) * 700;
  const type = ['roca', 'tronco', 'charco'][Math.floor(hash(i * 7919 + 13) * 3)];
  return { id: 'o' + i, x, type };
}
export function obstaclesNear(x) {
  const i = Math.floor((x - 500) / 1650), out = [];
  for (let k = Math.max(1, i - 1); k <= i + 2; k++) { const o = obstacleAt(k); if (o) out.push(o); }
  return out;
}
// Monedas en arco (se recogen pasando cerca, también saltando) y rayos de turbo.
export function pickupsNear(x) {
  const out = [], i = Math.floor(x / 620);
  for (let k = Math.max(1, i - 1); k <= i + 2; k++) {
    const cx = k * 620 + Math.sin(k * 7) * 180;
    for (let j = -1; j <= 1; j++) out.push({ id: `c${k}_${j}`, x: cx + j * 64, h: 74 + (1 - Math.abs(j)) * 46, type: 'moneda' });
  }
  const t = Math.floor(x / 2700);
  for (let k = Math.max(1, t - 1); k <= t + 1; k++)
    out.push({ id: 't' + k, x: k * 2700 + 1400 + hash(k * 5) * 500, h: 96, type: 'turbo' });
  return out;
}

export function newMoto() {
  return {
    x: 0, v: 0, y: groundH(0), vy: 0, air: false, airT: 0, airFrom: 0, rot: 0,
    pitch: slopeAngle(0), pitchV: 0, wheelie: 0, // segundos seguidos de caballito
    fuel: 100, turbo: 35, turboOn: false, coins: 0, score: 0, dist: 0,
    over: false, reason: '', done: {}, shake: 0,
  };
}

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const wrapPi = a => ((a + Math.PI * 3) % (Math.PI * 2)) - Math.PI;

// Aterrizaje según el ángulo de la moto frente a la pendiente: limpio, brusco o caída.
export function landingKind(pitch, x) {
  const diff = Math.abs(wrapPi(pitch - slopeAngle(x)));
  return diff < .65 ? 'limpio' : diff < 1.25 ? 'brusco' : 'caida';
}

// Un paso de física. input: {gas, brake, lean, turbo}. Devuelve eventos para efectos/sonido.
export function stepMoto(s, input, dt) {
  const ev = [];
  if (s.over) return ev;
  dt = Math.min(dt, .04);
  const slope = groundSlope(s.x), ang = Math.atan(slope);

  // Turbo: carga limitada; con turbo la moto acelera fuerte y corre más.
  s.turboOn = !!(input.turbo && s.turbo > 0 && s.fuel > 0);
  if (s.turboOn) { s.turbo = Math.max(0, s.turbo - 30 * dt); if (s.turbo === 0) ev.push('turbo-fin'); }

  // Aceleración y desaceleración con inercia: gas empuja, freno frena, la pendiente manda.
  const vmax = s.turboOn ? 840 : 580;
  if (input.gas && s.fuel > 0) s.v += (s.turboOn ? 760 : 330) * dt;
  else if (s.turboOn) s.v += 520 * dt;
  if (input.brake) s.v -= 460 * dt;
  s.v -= s.v * (s.air ? .05 : .30) * dt;              // rozamiento
  if (!s.air) s.v -= slope * 300 * dt;                  // cuesta arriba frena, cuesta abajo empuja
  s.v = clamp(s.v, input.brake ? -70 : -110, vmax);
  if (!s.air && !input.gas && Math.abs(s.v) < 34 && Math.abs(slope) < .34) s.v *= Math.max(0, 1 - 6 * dt);
  if (input.gas && s.fuel > 0 && !s.air) s.fuel = Math.max(0, s.fuel - (4 + Math.abs(s.v) / 580 * 4.5) * dt);

  if (!s.air) {
    const prevSlope = slope;
    s.x += s.v * dt;
    s.y = groundH(s.x);
    // Salto: al coronar una colina rápido, la moto sale despedida siguiendo la subida.
    if (s.x > 500 && s.v > 300 && prevSlope > .12 && groundSlope(s.x + 70) < prevSlope - .07) {
      s.air = true; s.airT = 0; s.airFrom = s.x; s.rot = 0;
      s.vy = s.v * prevSlope * 1.5 + 175;
      ev.push('salto');
    }
    // Inclinación en el suelo: RUEDA levanta la rueda delantera (caballito).
    const rel = wrapPi(s.pitch - ang);                  // cuánto va levantada frente a la pendiente
    if (input.lean && s.v > 130) s.pitchV += 2.7 * dt;
    else if (input.brake) s.pitchV -= 5.2 * dt;         // el freno baja la rueda: es el salvavidas
    else s.pitchV -= (rel > .12 ? 2.6 : 7) * dt;        // sin pulsar, la rueda tiende a bajar
    s.pitchV *= Math.max(0, 1 - 3.2 * dt);
    s.pitch += s.pitchV * dt;
    const relNow = wrapPi(s.pitch - ang);
    if (relNow < 0) { s.pitch = ang; s.pitchV = Math.max(0, s.pitchV); }
    if (relNow > .34 && s.v > 130) {                    // caballito de verdad: puntos y carga de turbo
      s.wheelie += dt; s.score += 26 * dt; s.turbo = Math.min(100, s.turbo + 7 * dt);
      if (s.wheelie > .6 && !s._wMsg) { s._wMsg = true; ev.push('caballito'); }
      if (relNow > .95) ev.push('peligro');            // aviso: te estás pasando
    } else { if (s.wheelie > 1.2) ev.push('caballito-fin'); s.wheelie = 0; s._wMsg = false; }
    if (relNow > 1.45) {                                // te pasaste: caída hacia atrás
      s.over = true; s.reason = '¡Te pasaste de caballito!'; ev.push('caida'); return ev;
    }
  } else {
    // En el aire: gas inclina hacia atrás, freno/RUEDA giran la moto (habilidad y volteretas).
    s.airT += dt;
    s.vy -= 880 * dt;
    s.x += s.v * dt; s.y += s.vy * dt;
    const spin = (input.lean ? 3.7 : 0) - (input.brake ? 3.7 : 0); // el gas en el aire no gira: girar es con RUEDA/FRENO
    if (spin) s.pitchV += (spin - s.pitchV) * Math.min(1, 6 * dt);
    else { const want = clamp(wrapPi(slopeAngle(s.x + 120) - s.pitch) * 2.6, -2.4, 2.4);
      s.pitchV += (want - s.pitchV) * Math.min(1, 4 * dt); }
    s.pitch += s.pitchV * dt; s.rot += s.pitchV * dt;
    if (s.y <= groundH(s.x)) {
      s.y = groundH(s.x); s.air = false;
      const kind = landingKind(s.pitch, s.x), largo = s.x - s.airFrom;
      if (kind === 'caida') { s.over = true; s.reason = '¡Aterrizaste de cabeza!'; ev.push('caida'); return ev; }
      if (Math.abs(s.rot) > 5.0) { s.score += 120; s.turbo = Math.min(100, s.turbo + 30); ev.push('voltereta'); }
      else if (largo > 560) { s.score += 60; ev.push('salto-largo'); }
      else if (kind === 'limpio' && largo > 260) { s.score += 30; ev.push('aterrizaje'); }
      if (kind === 'brusco') { s.v *= .55; s.shake = .5; ev.push('brusco'); }
      s.pitch = slopeAngle(s.x); s.pitchV = 0; s.vy = 0;
    }
  }
  if (s.x < -160) { s.x = -160; s.v = Math.max(0, s.v); }
  s.dist = Math.max(s.dist, s.x);
  s.score += Math.max(0, s.v) * dt * .012;              // puntos por avanzar

  // Obstáculos: si los saltas por encima no pasa nada; si chocas, frenazo (la roca muy rápido tira).
  const hAbove = s.y - groundH(s.x);
  for (const o of obstaclesNear(s.x)) {
    if (s.done[o.id] || Math.abs(o.x - s.x) > 42 || hAbove > 52) continue;
    s.done[o.id] = 1;
    if (o.type === 'roca' && s.v > 640) { s.over = true; s.reason = '¡Choque con la roca!'; ev.push('caida'); return ev; }
    s.v *= o.type === 'roca' ? .30 : o.type === 'tronco' ? .45 : .62;
    s.shake = .55; ev.push('choque-' + o.type);
  }
  // Recogibles: monedas (gasolina y puntos) y rayos (carga de turbo).
  for (const p of pickupsNear(s.x)) {
    if (s.done[p.id] || Math.abs(p.x - s.x) > 58) continue;
    if (Math.abs((groundH(p.x) + p.h) - (s.y + 46)) > 92) continue;
    s.done[p.id] = 1;
    if (p.type === 'moneda') { s.coins++; s.score += 10; s.fuel = Math.min(100, s.fuel + 2); ev.push('moneda'); }
    else { s.turbo = Math.min(100, s.turbo + 55); ev.push('turbo-carga'); }
  }
  if (s.fuel <= 0 && !s.air && Math.abs(s.v) < 24) {
    s.over = true; s.reason = 'Sin gasolina'; ev.push('sin-gasolina');
  }
  s.shake = Math.max(0, s.shake - dt);
  return ev;
}
