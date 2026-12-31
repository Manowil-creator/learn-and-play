// Los dos modos de uso (v4.58): solo en este dispositivo o con una cuenta de Google. Se explican al entrar por primera vez y en Familia > Ajustes, donde se cambia de uno a otro.
// Lo que dicen las tarjetas tiene que coincidir con privacidad.html.
import { activada } from './nube.js';
import { icon } from './art.js';
import { decir } from './speech.js';

const VISTO = 'lp-modo';
export const modoElegido = () => activada() || localStorage.getItem(VISTO) === '1';
export const apuntaModo = () => localStorage.setItem(VISTO, '1');

export const SIN_GUARDAR = 'Este navegador no deja guardar datos, y sin eso la app no puede funcionar. Mirad si hay sitio libre en el dispositivo y si el navegador permite guardar datos de esta web, y volved a probar.';

const MODOS = {
  local: { ic: 'mobile', t: 'Solo en este dispositivo', l: [
    ['Datos', 'No pide registro ni correo. El progreso y los nombres no salen de aquí. Solo se envía el alias durante las partidas en línea, si un adulto las permite.'],
    ['Varios dispositivos', 'Cada uno lleva su propio progreso. Se puede pasar a otro con una copia de seguridad.'],
    ['¿Se puede perder el progreso?', 'Sí, si se pierde el dispositivo o se borran los datos del navegador. En iPhone y iPad, añadid la app a la pantalla de inicio: si solo se usa en Safari, puede borrarse tras una semana sin abrirla.'],
  ] },
  cuenta: { ic: 'family', t: 'Con cuenta de Google', l: [
    ['Datos', 'Entra un adulto; los niños no se registran. Se guardan en internet el correo, el nombre y la foto de su cuenta de Google, las fechas y la IP de acceso, y de cada jugador su nombre o apodo, el curso y el progreso. Están en Irlanda, y también puede verlos quien administra la app.'],
    ['Varios dispositivos', 'El mismo progreso en todos los que entren con esa cuenta.'],
    ['¿Se puede perder el progreso?', 'Es difícil: si se pierde el dispositivo, se recupera al entrar en otro. Pero si nadie usa la cuenta en 12 meses, se borra.'],
  ] },
};
// boton: lo que va al pie de la tarjeta
export const tarjeta = (id, boton = '') => { const m = MODOS[id]; return `<section class="modo" aria-labelledby="modo-t-${id}"><h3 id="modo-t-${id}">${icon(m.ic)} ${m.t}</h3><dl>${m.l.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>${boton}</section>`; };

// La primera pantalla. local(): seguir sin cuenta; cuenta(): entrar con Google, que puede fallar y entonces lo cuenta error(e)
export function eligeModo(app, { local, cuenta, error }) {
  app.innerHTML = `<section class="quien modos-p"><h1>¿Cómo queréis usar la app? <button id="modo-oir" class="hear" aria-label="Escuchar">${icon('speaker')}</button></h1>
    <p class="hint">Esta pantalla es para un adulto. Los dos modos son gratis y tienen los mismos juegos y lecciones.</p>
    <div class="modos">${tarjeta('local', '<button id="modo-local">Usar sin cuenta</button>')}${tarjeta('cuenta', '<button id="modo-cuenta">Entrar con Google</button>')}</div>
    <p id="modo-msg" role="alert"></p><p class="nota">Podéis cambiar de modo cuando queráis en Familia, Ajustes. <a href="privacidad.html">Privacidad</a></p></section>`;
  const $ = s => app.querySelector(s);
  $('#modo-oir').onclick = () => decir(['Esta pantalla es para un adulto. Pídele ayuda.']);
  $('#modo-local').onclick = () => { try { apuntaModo(); } catch { const m = $('#modo-msg'); m.textContent = SIN_GUARDAR; m.scrollIntoView({ block: 'center' }); return; } local(); }; // si no se puede guardar, se dice en vez de quedarse quieta
  $('#modo-cuenta').onclick = async e => { const b = e.currentTarget; b.disabled = true; $('#modo-msg').textContent = ''; try { await cuenta(); } catch (x) { const m = $('#modo-msg'); if (m) m.textContent = error(x); } b.disabled = false; };
  window.scrollTo({ top: 0 });
}
