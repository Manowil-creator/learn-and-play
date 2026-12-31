// Ganar tiempo de juego (v4.63): la pantalla a la que se llega cuando no se puede jugar, o desde la feria. Aquí solo se pinta: los toques los lleva app.js con data-ir.
// Los minutos los dan la sesión de hoy y, después, los talleres: enigmas, robot, internet, tienda, inventos y música, que no son de las asignaturas.
import { MIN_NUEVO, noPuede, planHoy, tiempoFs, diario } from './progress.js';
import { icon } from './art.js';

const min = n => `${n} ${n === 1 ? 'minuto' : 'minutos'}`;
// Lo que se enseña al superar algo en un taller, junto a sus estrellas
export const masTiempo = (n, clase = 'ti-junto') => n ? ` <span class="${clase}">+${n} ${icon('stopwatch', 'art-icon', n === 1 ? 'minuto de juego' : 'minutos de juego')}</span>` : '';

// Cuánto puede jugar ahora, en una frase
export function textoTiempo(p) {
  const por = noPuede(p), t = tiempoFs(p), m = Math.ceil(t.hoy);
  if (por === 'sesion') return 'Primero, la sesión de hoy';
  if (por === 'tope') return 'Por hoy ya está';
  return por ? 'No te queda tiempo' : `${m === 1 ? 'Te queda' : 'Te quedan'} ${min(m)}${t.limite ? ' hoy' : ''}`;
}
// Lo que se dice al llegar
export function fraseGana(p) {
  const por = noPuede(p);
  return por === 'sesion' ? 'Cuando la acabes, ¡a jugar!' : por === 'tope' ? 'Lo que ganes ahora se guarda para otro día.' : por && !planHoy(p).hecho ? 'La sesión de hoy es lo que más tiempo da.' : 'Elige un taller y gana tiempo para jugar.';
}
// Va delante el taller que menos ha tocado estas dos semanas
const porTocar = (p, l) => { const D = Object.values(diario(p)), n = id => D.reduce((s, d) => s + (d[id] || 0), 0); return [...l].sort((a, b) => n(a[0]) - n(b[0])); };

export function ganaHtml(p, talleres) {
  const por = noPuede(p), { hecho } = planHoy(p), t = tiempoFs(p), g = Math.ceil(t.guardados);
  return `<section class="gana"><div class="mat-cab"><button data-ir="games" class="ghost">◀ La feria</button><h2>${icon('stopwatch')} Gana tiempo</h2></div>
    <div class="f-tiempo grande"><p><b>${textoTiempo(p)}</b><small>${por === 'tope' && g ? `Guardas ${min(g)} para otro día. ` : ''}${fraseGana(p)}</small></p>${por ? '' : '<button data-ir="games" class="play-big">▶ Jugar</button>'}</div>
    ${hecho ? '' : `<button class="fila-b gana-s" data-ir="home">${icon('hoy')}<span><b>La sesión de hoy</b><small>Un minuto por cada acierto</small></span><em>▶</em></button>`}
    <h3>Los talleres</h3><div class="puestos">${porTocar(p, talleres).map(([id, , ic, n, que]) => `<button class="puesto" data-ir="${id}">${icon(ic)}<b>${n}</b><small>${que}</small><span class="gana-m">+${MIN_NUEVO} ${icon('stopwatch', 'art-icon', 'minutos de juego')}</span></button>`).join('')}</div>
    <p class="hint">Cada nivel nuevo da ${MIN_NUEVO} minutos.</p></section>`;
}
