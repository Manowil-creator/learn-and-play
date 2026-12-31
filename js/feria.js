// La feria del valle (v4.5): la pestaña Jugar. El tiempo que queda, la arena de Friends Stars, el estadio de las copas y dos puestos con toldo, uno para ir rápido y otro para ir con calma.
// Solo pinta: los toques los lleva app.js con data-ir y data-juego.
import { icon } from './art.js';
import { trofeos } from './campeonatos.js';

const T = 'stroke="var(--tinta)" stroke-width="3" stroke-linejoin="round"';
const GENTE = ['amar', 'rojo', 'azul', 'blanco', 'naranja', 'morado'];
const publico = (x0, x1, y, r, paso) => { let s = ''; for (let x = x0, i = 0; x <= x1; x += paso, i++) s += `<circle cx="${x}" cy="${y + (i % 2) * r * .5}" r="${r}" fill="var(--${GENTE[(i * 5 + y) % GENTE.length]})"/>`; return s; };
// Gradas, banderas y césped. ancho: se estira a lo que mida la pantalla; si no, es el dibujo pequeño del cartel
export function estadioSVG(ancho = true) {
  if (!ancho) return `<svg viewBox="0 0 120 80" aria-hidden="true"><path d="M20 26V8M60 20V2M100 26V8" ${T}/><path d="M20 8L34 12L20 17ZM60 2L74 6L60 11ZM100 8L114 12L100 17Z" fill="var(--amar)" ${T}/><path d="M4 40Q60 4 116 40V62Q60 92 4 62Z" fill="var(--moradoc)" ${T}/>${publico(20, 100, 36, 4, 10)}${publico(14, 106, 47, 4, 10)}<ellipse cx="60" cy="60" rx="42" ry="13" fill="var(--verde)" ${T}/><path d="M60 47V73" stroke="var(--blanco)" stroke-width="3"/></svg>`;
  return `<svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${[-280, -160, -40, 40, 120, 280, 360, 440, 560, 680].map(x => `<path d="M${x} 60V18" ${T}/><path d="M${x} 18L${x + 26} 26L${x} 35Z" fill="var(--rojo)" ${T}/>`).join('')}<path d="M-500 64H-10Q200 18 410 64H900V150H-500Z" fill="var(--moradoc)" ${T}/>${[72, 90, 108].map(y => publico(-500, 900, y, 7, 18)).join('')}<path d="M-500 126H900V210H-500Z" fill="var(--natura)" ${T}/><path d="M-500 126H900V138H-500Z" fill="var(--blanco)" ${T}/><path d="M-80 164H480V210H-80Z" fill="var(--amarc)" ${T}/></svg>`;
}
const toldo = (clase, titulo, juegos) => `<section class="toldo ${clase}"><h2>${titulo}</h2><div class="juegos">${juegos.map(([id, , ic, n, que]) => `<button class="juego" data-juego="${id}">${icon(ic)}<b>${n}</b><small class="solo-lector">${que}</small></button>`).join('')}</div></section>`;

// tiempo: la frase con lo que le queda; por: si ahora no puede jugar, por qué (noPuede en progress.js)
export function feriaHtml({ p, tiempo, accion, pensar, hecho, por = '' }) {
  const t = trofeos(p);
  return `<div class="feria${por ? ' f-cerrada' : ''}"><h1 class="f-titulo">La feria</h1>
    <div class="f-tiempo">${icon('stopwatch')}<p><b>${tiempo}</b></p>${por === 'sesion' ? '<button data-ir="home">Ir a la sesión</button>' : por === 'tope' ? '<button data-ir="calle">Ir a los talleres</button>' : '<button data-ir="ganar">Ganar más</button>'}</div><div class="f-alto"><section class="f-arena">${icon('star')}<div><h2>Friends Stars</h2><p>Batallas en equipo</p></div>${por ? '<button class="play-big" data-ir="ganar">▶ Jugar</button>' : '<a class="play-big" href="friends-stars/">▶ Jugar</a>'}</section>
    <button data-ir="copa" class="copa-banner f-estadio">${estadioSVG(false)}<b>El estadio</b><em>${icon('trophy', 'art-icon', 'Trofeos')} ${t.filter(x => x.ganado).length}/${t.length}</em></button></div>
    ${toldo('rapido', 'Juegos de acción', accion)}${toldo('calma', 'Pensar y crear', pensar)}
    <button class="fila-b" data-ir="calle">${icon('robot')}<span><b>Calle de los talleres</b></span><em>▶</em></button>
    <p class="hint">${hecho ? 'Sesión de hoy hecha: hoy juegas sin preguntas.' : por === 'sesion' ? 'Los juegos se abren al acabar la sesión de hoy.' : 'Acaba la sesión de hoy y juega sin preguntas.'}</p></div>`;
}
