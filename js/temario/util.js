// Piezas comunes del temario: azar, formato de números en español y creación de preguntas de 4 opciones.
export const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
export const pick = a => a[rnd(0, a.length - 1)];
export function shuffle(a) {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) { const j = rnd(0, i); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
}
export const pares = s => s.trim().split(';').map(x => x.trim().split(',').map(y => y.trim()));
export const may = s => s[0].toUpperCase() + s.slice(1);

// 1234.5 → «1234,5»; 25000 → «25 000» (en español, coma decimal y espacio cada tres cifras desde cinco cifras)
export function es(n) {
  const [ent, dec] = String(Math.round(n * 1000) / 1000).replace('-', '−').split('.');
  return (ent.replace('−', '').length > 4 ? ent.replace(/\B(?=(\d{3})+$)/g, '\u00a0') : ent) + (dec ? ',' + dec : '');
}

// Pregunta con opciones de texto. pool: opciones falsas posibles (se quitan las repetidas y la correcta).
export const mc = (prompt, correct, pool, why, extra = {}) => ({ prompt, correct, options: [correct, ...shuffle([...new Set(pool)].filter(x => x !== correct)).slice(0, 3)], why, ...extra });

// Pregunta con respuesta numérica. falsas: errores típicos, en orden de preferencia; si faltan, números cercanos.
export function num(prompt, c, falsas, why, extra = {}) {
  const dec = (String(c).split('.')[1] || '').length, paso = 1 / 10 ** dec, red = x => Math.round(x * 1000) / 1000, s = new Set([es(c)]);
  for (const x of falsas) { if (s.size >= 4) break; if (Number.isFinite(x) && (x >= 0 || extra.neg)) s.add(es(red(x))); }
  for (let k = 1; s.size < 4; k++) s.add(es(red(c + k * paso)));
  const { neg, ...r } = extra;
  return { prompt, correct: es(c), options: [...s], why, escribir: true, ...r };
}

// Banco de fichas: una por línea, «pregunta | correcta | falsa | falsa | falsa | explicación».
export function banco(texto) {
  const l = texto.trim().split('\n').map(x => x.split('|').map(y => y.trim()));
  const f = () => { const [p, c, a, b, d, why] = pick(l); return { prompt: p, correct: c, options: [c, a, b, d], why }; };
  f.fichas = l;
  return f;
}
// Banco de lecturas: primero la línea del texto («# …»), debajo sus preguntas con el formato de banco().
export function lecturas(texto) {
  const l = []; let lee = '';
  for (const x of texto.trim().split('\n')) { if (x.startsWith('#')) lee = x.slice(1).trim(); else l.push([...x.split('|').map(y => y.trim()), lee]); }
  const f = () => { const [p, c, a, b, d, why, t] = pick(l); return { prompt: p, correct: c, options: [c, a, b, d], why, lee: t }; };
  f.fichas = l;
  return f;
}

// De un temario (12 niveles, dos por curso) saca una pregunta: casi siempre del nivel y a veces repasa los dos anteriores.
export const NIVELES = 12;
export const nivelOk = n => Math.max(1, Math.min(NIVELES, Math.round(n) || 1));
export const generador = temario => (lvl, estricto = false) => {
  let n = nivelOk(lvl);
  if (!estricto && n > 1 && Math.random() < .25) n = Math.max(1, n - rnd(1, 2));
  const [tema, f] = pick(temario[n - 1].temas);
  return { ...f(), tema };
};
