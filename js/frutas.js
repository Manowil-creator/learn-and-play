// Corta la fruta (v4.47): qué sale en cada oleada, los combos y el récord. Aquí no hay pantalla: el juego está en fruitSlice, en fun.js.
export const FRUTAS = ['sandia', 'manzana', 'naranja', 'fresa', 'pina', 'kiwi', 'melocoton'];
export const TODAS = [...FRUTAS, 'coco', 'arandano', 'pitaya'];
export const LLUVIA = 4;     // cada cuántas oleadas llueve fruta: sin bombas y sin perder vidas
export const GIGANTE = 5;    // cortes que pide la sandía gigante
export const HUECO = .25;    // segundos que puede pasar entre dos frutas del mismo combo
export const PUNTOS_ESTRELLA = 20; // puntos por estrella: también manda en las metas de los campeonatos y en el nivel experto (PIDE)
// Tamaño de cada una (1 = fruta normal) y las que se pueden escapar sin perder una vida
export const TALLA = { gigante: 2, racimo: 1.15, uva: .6 };
export const REGALO = new Set(['hielo', 'racimo', 'gigante', 'uva', 'dorada']);

const entre = (azar, a, b) => a + azar() * (b - a), uno = (azar, l) => l[Math.floor(azar() * l.length)];
// La especial de cada oleada: las primeras veces salen en orden, de una en una, para conocerlas
export function especial(n, azar = Math.random) {
  const fija = { 1: '', 2: 'hielo', 3: 'gigante', 5: 'racimo', 6: 'dorada' }[n];
  return fija !== undefined ? fija : uno(azar, ['hielo', 'racimo', 'gigante', 'dorada']);
}
// Una oleada: lista de salidas { t: segundo, e: qué sale, c: centro del grupo (0 a 1 del ancho), k: puesto en la fila, alto: fuerza }.
// La fruta sale en filas que suben a la vez, para poder cortarla de un tajo.
// dif: lo difícil que es (de serie, el número de oleada); bolsa: qué frutas salen; metas: las que tienen que salir más; esp: la especial
export function oleada(n, azar = Math.random, { dif = n, bolsa = FRUTAS, metas = [], esp = null } = {}) {
  const lluvia = n % LLUVIA === 0, l = [], grupos = lluvia ? 5 : Math.min(8, 3 + Math.ceil(dif / 2)), pausa = Math.max(.8, 1.55 - dif * .06), max = Math.min(4, 2 + Math.floor(dif / 3));
  let t = 0; const elige = () => metas.length && azar() < .4 ? uno(azar, metas) : uno(azar, bolsa);
  for (let g = 0; g < grupos; g++) {
    const m = dif === 1 ? [1, 2, 2, 3][g] : lluvia ? 3 + (g % 2) : 1 + Math.floor(azar() * max), margen = .14 + (m - 1) * .1, c = entre(azar, margen, 1 - margen);
    const alto = entre(azar, 1.14, 1.3), ladeo = uno(azar, [-.07, 0, .07]), e = elige();
    for (let i = 0; i < m; i++) l.push({ t: t + Math.abs(ladeo) * (ladeo < 0 ? m - 1 - i : i), e: azar() < .5 ? e : elige(), c, k: i - (m - 1) / 2, alto });
    if (!lluvia && dif > 1 && azar() < Math.min(.75, .2 + dif * .07)) { // la bomba sale después de la fila; desde la oleada 7, a veces pegada a ella
      if (dif >= 7 && m < 4 && azar() < .35) l.push({ t, e: 'bomba', c, k: (m + 1) / 2, alto });
      else l.push({ t: t + pausa * .5, e: 'bomba', c: entre(azar, .14, .86), k: 0, alto: entre(azar, 1.12, 1.3) });
    }
    t += lluvia ? .85 : pausa;
  }
  const s = lluvia ? '' : esp ?? especial(n, azar);
  if (s === 'gigante') l.push({ t: t + .5, e: s, c: .5, k: 0, alto: 1 }); // cierra la oleada, ella sola
  else if (s) l.push({ t: t * .5, e: s, c: entre(azar, .25, .75), k: 0, alto: 1.28 });
  return { n, lluvia, salidas: l.sort((a, b) => a.t - b.t) };
}
// Puntos de más por cortar n frutas de un tajo
export const premioCombo = n => n >= 2 ? n - 1 : 0;

// El récord de cada niño: p.fruta = { max: puntos, ola: oleada }. Se valida: puede venir de un archivo importado
const nat = x => Number.isFinite(x) && x > 0 ? Math.min(1e6, Math.floor(x)) : 0;
export function record(p) { const o = p.fruta && typeof p.fruta === 'object' ? p.fruta : {}; return { max: nat(o.max), ola: nat(o.ola) }; }
// Cambia p; quien llama lo guarda. Dice si se ha batido uno anterior (la primera partida no bate nada)
export function apuntaRecord(p, puntos, ola) { const a = record(p); p.fruta = { ...resto(p), max: Math.max(a.max, nat(puntos)), ola: Math.max(a.ola, nat(ola)) }; return a.max > 0 && puntos > a.max; }
export function final(puntos, nuevo) { return !puntos ? '¡Casi! Prueba otra vez' : nuevo ? '¡Nuevo récord!' : puntos >= 100 ? '¡Eres un ninja!' : '¡Buen trabajo!'; }

// ---- El mapa (v4.48): 20 pantallas con una meta cada una, en cuatro mercados. Las medallas son los corazones que quedan al cumplirla ----
export const MUNDOS = [{ n: 'Mercado', e: '' }, { n: 'Playa', e: 'coco' }, { n: 'Nieve', e: 'arandano' }, { n: 'Noche', e: 'pitaya' }]; // e: la fruta que solo sale allí
export const POR_MUNDO = 5;
export const mundoDe = n => Math.floor((n - 1) / POR_MUNDO);
// Lo que hay que juntar en cada pantalla: una fruta, puntos, combos (combo3: de tres frutas o más), oleadas superadas o sandías gigantes. La última de cada mercado es un jefe (v4.74)
export const PANTALLAS = [
  { fresa: 8 }, { puntos: 40 }, { combo: 6 }, { gigante: 1 }, { sandion: 1 },
  { coco: 10 }, { ola: 4 }, { puntos: 80 }, { combo3: 3 }, { capitan: 1 },
  { arandano: 14 }, { gigante: 2 }, { combo: 14 }, { puntos: 120 }, { yeti: 1 },
  { pitaya: 16 }, { ola: 5 }, { combo3: 7 }, { gigante: 3 }, { reina: 1 },
];
// Los jefes: qué fruta son, golpes por mareo, cortes que pide para marearse, a qué velocidad se mueve, cuántas bombas tira y su truco. Cómo se juegan, en fruta-jefes.js
export const JEFES = {
  sandion: { n: 'Don Sandión', a: 'a Don Sandión', e: 'sandia', golpes: 4, pide: 6, vel: .7, bombas: .3, gorro: 'vaquero', bigote: true },
  capitan: { n: 'Capitán Coco', a: 'al Capitán Coco', e: 'coco', golpes: 5, pide: 7, vel: .85, bombas: .4, truco: 'duro', gorro: 'pirata', parche: true },
  yeti: { n: 'Yeti Arándano', a: 'al Yeti Arándano', e: 'arandano', golpes: 5, pide: 8, vel: 1, bombas: .5, truco: 'salta' },
  reina: { n: 'Reina Pitaya', a: 'a la Reina Pitaya', ella: true, e: 'pitaya', golpes: 6, pide: 9, vel: 1.15, bombas: .6, truco: 'orbita', gorro: 'corona', pestanas: true },
};
export const clave = m => Object.keys(m)[0];
const NOMBRE = { sandia: ['sandía', 'sandías'], manzana: ['manzana', 'manzanas'], naranja: ['naranja', 'naranjas'], fresa: ['fresa', 'fresas'], pina: ['piña', 'piñas'], kiwi: ['kiwi', 'kiwis'], melocoton: ['melocotón', 'melocotones'], coco: ['coco', 'cocos'], arandano: ['arándano', 'arándanos'], pitaya: ['pitaya', 'pitayas'],
  puntos: ['punto', 'puntos'], combo: ['combo', 'combos'], combo3: ['combo de 3', 'combos de 3'], ola: ['oleada', 'oleadas'], gigante: ['sandía gigante', 'sandías gigantes'] };
const VERBO = { puntos: 'Haz', combo: 'Haz', combo3: 'Haz', ola: 'Supera', gigante: 'Rompe' };
export const titulo = m => { const l = Object.entries(m); return JEFES[l[0][0]] ? `Vence ${JEFES[l[0][0]].a}` : `${VERBO[l[0][0]] || 'Corta'} ${l.map(([k, n]) => `${n} ${NOMBRE[k][n > 1 ? 1 : 0]}`).join(' y ')}`; };
export const marcador = (m, h) => JEFES[clave(m)] ? JEFES[clave(m)].n : Object.entries(m).map(([k, n]) => `${Math.min(n, h[k] || 0)}/${n} ${NOMBRE[k][1]}`).join(' · ');
export const cumplida = (m, h) => Object.entries(m).every(([k, n]) => (h[k] || 0) >= n);
// Oleada n de una pantalla: cada pantalla empieza un poco más difícil, y las frutas de la meta salen más
// fallos: veces seguidas que no la ha pasado; cada dos, un poco más fácil, para que nadie se quede atascado
export function oleadaDe(pantalla, n, azar = Math.random, fallos = 0) {
  const m = PANTALLAS[pantalla - 1], propia = MUNDOS[mundoDe(pantalla)].e, metas = Object.keys(m).filter(k => TODAS.includes(k));
  const conoce = ['hielo', 'gigante', 'racimo', 'dorada'].slice(0, Math.max(0, pantalla - 1));
  return oleada(n, azar, { dif: Math.max(1, 1 + (pantalla - 1) * .22 + (n - 1) * .45 - Math.min(4, Math.floor(fallos / 2))), bolsa: propia ? [...FRUTAS.slice(1), propia] : FRUTAS, metas, esp: m.gigante ? 'gigante' : n === 1 || !conoce.length ? '' : uno(azar, conoce) });
}
// Medallas por pantalla, en p.fruta.med. Hay que ganar una para abrir la siguiente
export const medallas = p => { const o = p.fruta && typeof p.fruta === 'object' && p.fruta.med && typeof p.fruta.med === 'object' ? p.fruta.med : {}, r = {}; PANTALLAS.forEach((_, i) => { const v = Math.min(3, nat(o[i + 1])); if (v) r[i + 1] = v; }); return r; };
export const abiertas = p => { const m = medallas(p); let n = 1; while (n < PANTALLAS.length && m[n]) n++; return n; };
// Cambia p; quien llama lo guarda
export function apuntaMedallas(p, pantalla, n) { const m = medallas(p); m[pantalla] = Math.max(m[pantalla] || 0, Math.min(3, nat(n)));
  const antes = filos(p).map(f => f.id); p.fruta = { ...record(p), ...resto(p), med: m }; if (JEFES[clave(PANTALLAS[pantalla - 1])]) p.fruta.jef = { ...vencidos(p), [pantalla]: 1 };
  const l = filos(p).filter(f => !antes.includes(f.id)); if (!l.length) return null; const nuevo = l.find(f => f.jefe) || l.at(-1); p.fruta.filo = nuevo.id; return nuevo; // el del jefe manda
}
// Lo que se guarda además del récord, sin nada raro: medallas, jefes vencidos (jef) y el filo elegido
const resto = p => { const o = p.fruta && typeof p.fruta === 'object' ? p.fruta : null; return o ? { med: medallas(p), ...(Object.keys(vencidos(p)).length ? { jef: vencidos(p) } : {}), ...(typeof o.filo === 'string' ? { filo: o.filo } : {}) } : {}; };
export const vencidos = p => { const o = p.fruta && typeof p.fruta === 'object' && p.fruta.jef && typeof p.fruta.jef === 'object' ? p.fruta.jef : {}, r = {}; PANTALLAS.forEach((m, i) => { if (JEFES[clave(m)] && nat(o[i + 1])) r[i + 1] = 1; }); return r; };

// ---- Los filos (v4.74): se ganan al juntar medallas (m) o al vencer a un jefe (jefe: su pantalla). Solo cambian el aspecto. Se dibujan en fruta-filos.js ----
export const FILOS = [['fuego', 'Fuego', 6], ['agua', 'Agua', 12], ['flores', 'Flores', 19], ['rayo', 'Rayo', 27], ['arcoiris', 'Arcoíris', 36], ['galaxia', 'Galaxia', 48], ['oro', 'Oro', 60]].map(([id, n, m]) => ({ id, n, m }))
  .concat([['sandia', 'Sandía', 5], ['pirata', 'Pirata', 10], ['nieve', 'Nieve', 15], ['reina', 'Reina', 20]].map(([id, n, jefe]) => ({ id, n, jefe, corto: `Pantalla ${jefe}`, como: titulo(PANTALLAS[jefe - 1]) })));
export const suma = p => Object.values(medallas(p)).reduce((a, b) => a + b, 0);
export const filos = p => { const t = suma(p), v = vencidos(p); return FILOS.filter(f => f.jefe ? v[f.jefe] : f.m <= t); };
// Quien ya tenía medallas y aún no ha elegido lleva el mejor de los suyos
export function filoDe(p) { const l = filos(p), g = p.fruta && p.fruta.filo; return g === '' ? '' : (l.find(f => f.id === g) || l.at(-1) || { id: '' }).id; }
export function ponFilo(p, id) { if (id && !filos(p).some(f => f.id === id)) return false; p.fruta = { ...record(p), ...resto(p), filo: id }; return true; }

// ---- Duelo de dos en el mismo móvil (v4.49): a los dos les sale la misma fruta a la vez. Al mejor de tres rondas ----
export const DUELO = { rondas: 3, seg: 30, bomba: 3, regalo: 3 }; // bomba: puntos que quita; regalo: frutas del combo que le lanza una bomba al otro
export function salidasDuelo(ronda, azar = Math.random) {
  const l = []; let t = 0;
  for (let k = 1; t < DUELO.seg - 2.5; k++) {
    const o = oleada(k * 4 - 3, azar, { dif: Math.min(6, ronda + k), esp: k === 3 ? 'gigante' : uno(azar, ['hielo', 'racimo', 'dorada']) }).salidas, t0 = t;
    for (const x of o) { const s = t0 + x.t; if (s < DUELO.seg - (x.e === 'gigante' ? 4 : 2.2)) l.push({ ...x, t: s }); t = Math.max(t, s); }
    t += 1.1;
  }
  return l;
}
// rondas: lista de [puntos de Rojo, puntos de Azul]. Devuelve las que ha ganado cada uno
export const ganadas = rondas => rondas.reduce((g, [a, b]) => [g[0] + (a > b), g[1] + (b > a)], [0, 0]);
export const acabado = rondas => rondas.length >= DUELO.rondas || Math.max(...ganadas(rondas)) > DUELO.rondas / 2;
export const campeon = rondas => { const [a, b] = ganadas(rondas); return a === b ? -1 : a > b ? 0 : 1; }; // -1: empate
