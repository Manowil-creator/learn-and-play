// Corta la fruta (v4.47): qué sale en cada oleada, los combos y el récord. Aquí no hay pantalla: el juego está en fruitSlice, en fun.js.
export const FRUTAS = ['sandia', 'manzana', 'naranja', 'fresa', 'pina', 'kiwi', 'melocoton'];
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
export function oleada(n, azar = Math.random) {
  const lluvia = n % LLUVIA === 0, l = [], grupos = lluvia ? 5 : Math.min(8, 3 + Math.ceil(n / 2)), pausa = Math.max(.8, 1.55 - n * .06), max = Math.min(4, 2 + Math.floor(n / 3));
  let t = 0;
  for (let g = 0; g < grupos; g++) {
    const m = n === 1 ? [1, 2, 2, 3][g] : lluvia ? 3 + (g % 2) : 1 + Math.floor(azar() * max), margen = .14 + (m - 1) * .1, c = entre(azar, margen, 1 - margen);
    const alto = entre(azar, 1.14, 1.3), ladeo = uno(azar, [-.07, 0, .07]), e = uno(azar, FRUTAS);
    for (let i = 0; i < m; i++) l.push({ t: t + Math.abs(ladeo) * (ladeo < 0 ? m - 1 - i : i), e: azar() < .5 ? e : uno(azar, FRUTAS), c, k: i - (m - 1) / 2, alto });
    if (!lluvia && n > 1 && azar() < Math.min(.75, .2 + n * .07)) { // la bomba sale después de la fila; desde la oleada 7, a veces pegada a ella
      if (n >= 7 && m < 4 && azar() < .35) l.push({ t, e: 'bomba', c, k: (m + 1) / 2, alto });
      else l.push({ t: t + pausa * .5, e: 'bomba', c: entre(azar, .14, .86), k: 0, alto: entre(azar, 1.12, 1.3) });
    }
    t += lluvia ? .85 : pausa;
  }
  const s = lluvia ? '' : especial(n, azar);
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
export function apuntaRecord(p, puntos, ola) { const a = record(p); p.fruta = { max: Math.max(a.max, nat(puntos)), ola: Math.max(a.ola, nat(ola)) }; return a.max > 0 && puntos > a.max; }
export function final(puntos, nuevo) { return !puntos ? '¡Casi! Prueba otra vez' : nuevo ? '¡Nuevo récord!' : puntos >= 100 ? '¡Eres un ninja!' : '¡Buen trabajo!'; }
