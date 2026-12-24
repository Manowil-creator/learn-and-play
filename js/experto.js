// Nivel experto de los juegos de acción. Por defecto se juega sin números ni preguntas: los retos (retos.js) solo salen
// en este nivel, que se abre después de muchas partidas muy buenas y que el niño enciende y apaga cuando quiere.
// En los campeonatos nunca hay retos. Aquí no hay pantalla: el botón está en shell(), en fun.js.

// Por cada juego: [estrellas de una partida muy buena, cuántas hacen falta]. Sigue las cuentas de addStars en fun.js
export const PIDE = {
  'Corta la fruta': [5, 5], 'Burbujas': [7, 5], 'Memoria de animales': [5, 5], 'Simón dice': [6, 5], 'Alimenta a la rana': [5, 15], 'Ordena las bolas': [6, 5],
  '2048': [5, 5], 'Penaltis': [6, 5], 'Motocross': [5, 5], 'Esquiva el tráfico': [6, 5], 'Carrera de puentes': [6, 5],
};
// Guardado en p.experto[juego] = { n: partidas muy buenas, on: encendido } (se valida: puede venir de un archivo importado)
function leer(p, juego) {
  const o = p.experto && typeof p.experto === 'object' && Object.hasOwn(p.experto, juego) ? p.experto[juego] : null;
  return { n: o && Number.isFinite(o.n) && o.n > 0 ? Math.min(1e6, Math.floor(o.n)) : 0, on: !!o && o.on === true };
}
export const abierto = (p, juego) => Object.hasOwn(PIDE, juego) && leer(p, juego).n >= PIDE[juego][1];
export const encendido = (p, juego) => abierto(p, juego) && leer(p, juego).on;
const guarda = (p, juego, x) => { p.experto = { ...(p.experto && typeof p.experto === 'object' ? p.experto : {}), [juego]: x }; };
// Cambian p; quien llama lo guarda. apuntaPartida dice si el nivel experto se acaba de abrir
export function apuntaPartida(p, juego, estrellas) {
  if (!Object.hasOwn(PIDE, juego) || estrellas < PIDE[juego][0] || abierto(p, juego)) return false;
  const x = leer(p, juego); x.n++; guarda(p, juego, x);
  return abierto(p, juego);
}
export function cambia(p, juego) { if (abierto(p, juego)) { const x = leer(p, juego); x.on = !x.on; guarda(p, juego, x); } return encendido(p, juego); }
