// Ondas del Motocross (v4.41), calculadas una vez al empezar: sin archivos y sin DOM, así que se prueban con node.
// Cada función devuelve un Float32Array entre -1 y 1 a la frecuencia de muestreo que se le pida.
const TAU = Math.PI * 2;
const azarDe = n => () => (n = Math.imul(n, 48271) % 2147483647, (n < 0 ? n += 2147483647 : n) / 2147483647);
const nivela = (o, tope) => { let m = 0; for (const v of o) m = Math.max(m, Math.abs(v)); if (m) for (let i = 0; i < o.length; i++) o[i] *= tope / m; return o; };

// Motor: una explosión tras otra, cada una un golpe seco que resuena en el escape. No hay dos iguales.
// chispas: explosiones por segundo de las dos grabaciones (ralentí y altas) y tope al que llega. tubo: resonancias del escape [Hz, fuerza, lo rápido que se apagan].
// La fuerza está entre 300 y 1.500 Hz: por debajo, el altavoz de un móvil apenas suena.
export const MOTORES = {
  cross: { graba: [24, 58], ralenti: 17, tope: 76, soplo: 1.5, rompe: 2.2, tubo: [[105, .5, 40], [235, .8, 55], [430, 1, 75], [720, .8, 100], [1180, .5, 150], [1900, .22, 220]] },
  dos: { graba: [42, 105], ralenti: 30, tope: 142, soplo: 1, rompe: 1.6, tubo: [[210, .5, 60], [520, 1, 95], [930, .85, 130], [1500, .5, 190], [2300, .2, 260]] },
  suave: { vol: 1.5, graba: [20, 44], ralenti: 14, tope: 54, soplo: .5, rompe: .9, tubo: [[130, .8, 45], [260, 1, 55], [420, .8, 70], [640, .35, 100]] },
};
export function ondaMotor(sr, tipo, alta, seg = 1) {
  const M = MOTORES[tipo], N = Math.round(M.graba[alta ? 1 : 0] * seg), n = Math.round(sr * seg), o = new Float32Array(n), r = azarDe(7 + N), largo = Math.min(n, Math.floor(sr * .08));
  for (let k = 0; k < N; k++) {
    const t0 = Math.floor((k + (r() - .5) * .06) / N * n), fuerza = .82 + r() * .36, tono = .985 + r() * .03; let soplo = 0;
    for (let i = 0; i < largo; i++) {
      const t = i / sr; let v = 0; for (const [f, a, d] of M.tubo) v += a * Math.sin(TAU * f * tono * t) * Math.exp(-d * t);
      soplo += ((r() * 2 - 1) - soplo) * .4; v += soplo * M.soplo * Math.exp(-70 * t);
      o[(t0 + i + n) % n] += v * fuerza * Math.min(1, i / (sr * .0008));
    }
  }
  nivela(o, M.rompe); for (let i = 0; i < n; i++) o[i] = Math.tanh(o[i]);
  let media = 0; for (const v of o) media += v / n; for (let i = 0; i < n; i++) o[i] -= media;
  return nivela(o, .9);
}

// Filtro que deja pasar una banda: con él se forman las vocales
function banda(sr, f, q) { const w = TAU * f / sr, al = Math.sin(w) / (2 * q), a0 = 1 + al, b = al / a0, a1 = -2 * Math.cos(w) / a0, a2 = (1 - al) / a0; let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  return x => { const y = b * (x - x2) - a1 * y1 - a2 * y2; x2 = x1; x1 = x; y2 = y1; y1 = y; return y; }; }
const VOCAL = { e: [[480, 1, 5], [1850, .5, 9], [2600, .22, 10]], o: [[450, 1, 5], [820, .55, 7], [2500, .06, 9]] };
// Público: varias voces a la vez, cada una con su tono y su entrada, y palmas si es una ovación
export function ondaPublico(sr, vocal = 'e', { seg = 1.6, voces = 12, sube = .16, palmas = 0 } = {}) {
  const n = Math.round(sr * seg), o = new Float32Array(n), r = azarDe(vocal === 'e' ? 91 : 53);
  for (let k = 0; k < voces; k++) {
    const f0 = (k % 3 ? 250 : 165) * (1 + r() * .5), entra = r() * .18, sale = seg * (.68 + r() * .22), vib = 4.5 + r() * 2, fz = TAU * r(), F = VOCAL[vocal].map(([f, a, q]) => [banda(sr, f * (.93 + r() * .16), q), a]); let fase = r(), aire = 0;
    for (let i = Math.floor(entra * sr); i < n; i++) {
      const t = i / sr - entra, u = t / (sale - entra), f = f0 * (1 + sube * Math.sin(Math.PI * Math.min(1, u * .8)) + .012 * Math.sin(TAU * vib * t + fz));
      fase += f / sr; if (fase > 1) fase--; aire += ((r() * 2 - 1) - aire) * .5;
      const amp = Math.min(1, t / .09) * Math.exp(-Math.max(0, u - .55) * 5), x = (fase * 2 - 1) + aire * .35; let v = 0; for (const [g, a] of F) v += g(x) * a;
      o[i] += v * amp;
    }
  }
  nivela(o, 1);
  for (let k = 0; k < palmas; k++) { // palmada: un chasquido muy corto alrededor de 1.200 Hz
    const t0 = Math.floor((.15 + r() * (seg - .35)) * sr), g = banda(sr, 950 + r() * 700, 1.6), a = .3 + r() * .35, l = Math.floor(sr * .035);
    for (let i = 0; i < l && t0 + i < n; i++) o[t0 + i] += g(r() * 2 - 1) * a * Math.exp(-i / sr * 130) * (1 - t0 / n * .5);
  }
  const fin = Math.floor(sr * .12); for (let i = 0; i < fin; i++) o[n - 1 - i] *= i / fin;
  return nivela(o, .9);
}

// Batería de la música
export function ondaTambor(sr, cual) {
  const seg = { bombo: .22, caja: .16, plato: .05 }[cual], n = Math.round(sr * seg), o = new Float32Array(n), r = azarDe(17); let fase = 0, bajo = 0;
  for (let i = 0; i < n; i++) { const t = i / sr, z = r() * 2 - 1; bajo += (z - bajo) * .45;
    if (cual === 'bombo') { fase += (52 + 95 * Math.exp(-t * 38)) / sr; o[i] = Math.sin(TAU * fase) * Math.exp(-t * 17); }
    else if (cual === 'caja') o[i] = (bajo * .8 * Math.exp(-t * 28) + Math.sin(TAU * 190 * t) * .5 * Math.exp(-t * 34));
    else o[i] = (z - bajo) * Math.exp(-t * 95);
    o[i] *= Math.min(1, (n - i) / (sr * .01)); }
  return nivela(o, .9);
}

// Canción propia: 16 compases en do mayor a corcheas. Acorde de cada compás y melodía (notas MIDI, 0 = sigue o silencio)
const DO = [48, 64, 67, 72], SOL = [43, 62, 67, 71], LA = [45, 64, 69, 72], FA = [41, 65, 69, 72], MI = [40, 64, 67, 71];
export const ACORDES = [DO, SOL, LA, FA, DO, SOL, FA, DO, FA, SOL, MI, LA, FA, SOL, DO, DO];
export const MELODIA = [
  [76, 0, 79, 0, 76, 74, 72, 0], [74, 0, 0, 79, 0, 74, 0, 0], [72, 0, 76, 0, 72, 71, 69, 0], [72, 0, 0, 69, 0, 0, 0, 0],
  [76, 0, 79, 0, 76, 74, 72, 0], [74, 0, 0, 79, 0, 83, 0, 0], [81, 0, 79, 0, 77, 76, 74, 0], [72, 0, 0, 0, 0, 0, 67, 69],
  [72, 0, 72, 74, 0, 72, 69, 0], [74, 0, 74, 76, 0, 74, 71, 0], [76, 0, 76, 79, 0, 76, 74, 0], [76, 0, 72, 0, 69, 0, 0, 0],
  [77, 0, 76, 0, 74, 0, 72, 0], [74, 0, 76, 0, 79, 0, 0, 0], [84, 0, 79, 0, 76, 0, 79, 0], [72, 0, 0, 0, 0, 0, 0, 0]];
export const hz = n => 440 * 2 ** ((n - 69) / 12);
