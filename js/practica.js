// Cuánto ha practicado (v4.71): el tiempo de juego que da un ejercicio sale de aquí. Antes era un minuto por acierto, y con respuestas cortas diez minutos daban casi una hora.
// Se suma lo que pasa entre un toque y el siguiente con un ejercicio en pantalla: ni menús, ni juegos, ni pausas. Un hueco largo cuenta como mucho minuto y medio.
// Lo que se deja a medias no se pierde: se paga al acabarlo. Va por jugador, fuera del progreso.
const HUECO = 90, TOPE = 1800;
export const EJERCICIO = '.session-screen,.lesson:not(.juntos),.viaje,.entre,.rb,.ti:not(.mo),.taller'; // .mo es el taller de moda, que es un juego
const clave = () => { const p = localStorage.getItem('learn-and-play-profile'); return 'lp-practica' + (p ? '-' + p : ''); };
export const practicado = () => { const s = Number(localStorage.getItem(clave())); return s > 0 ? Math.min(TOPE, s) : 0; };
const pon = s => { try { localStorage.setItem(clave(), String(Math.round(Math.min(TOPE, s) * 10) / 10)); } catch {} };
let ultimo = 0, quien = '';
// Un toque o una tecla. dentro: hay un ejercicio en pantalla
export function toque(dentro, ahora = Date.now()) {
  const s = (ahora - ultimo) / 1000, k = clave();
  if (dentro && ultimo && k === quien && s > 0) pon(practicado() + Math.min(HUECO, s));
  ultimo = ahora; quien = k;
}
// Los minutos practicados, y a cero
export function cobra() { const m = practicado() / 60; pon(0); return m; }
// El premio de una lección o misión: un minuto por minuto practicado, sin pasar de un minuto por acierto ni del tope. Si ha acertado algo, al menos uno
export const minutosDe = (aciertos, tope) => { const m = Math.round(cobra()); return aciertos > 0 ? Math.max(1, Math.min(tope, aciertos, m)) : 0; };
if (typeof document !== 'undefined' && document.addEventListener) for (const e of ['pointerdown', 'keydown']) document.addEventListener(e, () => toque(!!document.querySelector(EJERCICIO)), true);
