// La liga de la moto (v4.85), sin DOM: cada carrera da puntos por el puesto y, al subir de liga, los rivales corren más.
// Lo que ya se ha subido no se pierde: un mal día solo quita puntos dentro de la liga en la que se está.
export const LIGAS = [
  { n: 'Bronce', desde: 0, c: '#ffb27a' },
  { n: 'Plata', desde: 10, c: '#e8edf3' },
  { n: 'Oro', desde: 25, c: '#ffd23f' },
  { n: 'Diamante', desde: 45, c: '#90e0ef' },
  { n: 'Leyenda', desde: 70, c: '#ff8fc7' },
];
export const POR_PUESTO = [3, 2, 1, -1], PREMIO_SUBIR = 50;
export const ligaDe = p => LIGAS.reduce((k, l, i) => p >= l.desde ? i : k, 0);
// Lo que se enseña: «Liga de Plata · 12 de 25»
export const textoLiga = p => { const k = ligaDe(p), sig = LIGAS[k + 1]; return `Liga de ${LIGAS[k].n} · ${p}${sig ? ` de ${sig.desde}` : ' puntos'}`; };
// g: lo guardado de la moto; lugar: 1 a 4 (4 también es no llegar). Devuelve { mas, sube }: los puntos de esta carrera y la liga nueva, si la hay
export function apuntaLiga(g, lugar) {
  const antes = g.liga, k = ligaDe(antes); g.liga = Math.max(LIGAS[k].desde, antes + POR_PUESTO[Math.max(1, Math.min(4, lugar)) - 1]);
  const sube = ligaDe(g.liga) > k ? LIGAS[ligaDe(g.liga)] : null; if (sube) g.gan += PREMIO_SUBIR;
  return { mas: g.liga - antes, sube };
}
