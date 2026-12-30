// Sonidos de las carreras de coches (v4.62), calculados sin archivos y sin DOM, como moto-sonido.js.
// Chirrido de las ruedas al derrapar: dos tonos que tiemblan, con un poco de ruido
export function ondaGoma(sr, seg = .34) {
  const n = Math.round(sr * seg), o = new Float32Array(n); let z = 77, a = 0, b = 0, r = 0, m = 0;
  for (let i = 0; i < n; i++) { const t = i / sr; z = Math.imul(z, 48271) % 2147483647; r += (((z >>> 0) / 4294967296 * 2 - 1) - r) * .5; const f = 940 + 60 * Math.sin(t * 95) + 260 * r; a += f / sr; b += f * 1.51 / sr;
    o[i] = (Math.sin(a * 6.2832) * .6 + Math.sin(b * 6.2832) * .3 + r * .35) * Math.min(1, t / .05) * Math.min(1, (seg - t) / .12); m = Math.max(m, Math.abs(o[i])); }
  for (let i = 0; i < n; i++) o[i] *= .9 / m; return o;
}
// Canción de carrera, propia: 16 compases en la menor, con el bajo a saltos de octava. Mismo formato que la de la moto
const LA = [45, 64, 69, 72], FA = [41, 65, 69, 72], DO = [36, 64, 67, 72], SOL = [43, 62, 67, 71], RE = [38, 65, 69, 74], MI = [40, 64, 68, 71];
export const CARRERA = { bajo8: true,
  ACORDES: [LA, FA, DO, SOL, LA, FA, SOL, LA, RE, LA, FA, SOL, RE, FA, MI, MI],
  MELODIA: [
    [69, 0, 76, 0, 74, 76, 0, 72], [0, 0, 69, 72, 0, 74, 72, 0], [76, 0, 79, 0, 76, 74, 0, 72], [74, 0, 0, 71, 0, 67, 0, 0],
    [69, 0, 76, 0, 74, 76, 0, 79], [0, 0, 77, 76, 0, 72, 69, 0], [71, 0, 74, 0, 79, 0, 76, 74], [76, 0, 0, 0, 0, 0, 0, 0],
    [77, 0, 77, 76, 0, 74, 0, 69], [76, 0, 76, 74, 0, 72, 0, 0], [72, 0, 72, 74, 0, 76, 0, 77], [79, 0, 0, 74, 0, 0, 71, 0],
    [77, 0, 81, 0, 77, 76, 74, 0], [76, 0, 72, 0, 77, 0, 76, 0], [76, 0, 80, 0, 83, 0, 80, 0], [84, 83, 80, 76, 0, 0, 0, 0]] };
