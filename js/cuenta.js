// La cuenta de familia en pantalla (v4.0): un apartado de Familia, que ya está detrás del código de adultos.
import * as N from './nube.js';
import { perfiles } from './progress.js';
import { CHARACTERS } from './characters.js';
import { icon } from './art.js';
import { tarjeta, apuntaModo } from './modo.js';

const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const hace = t => { const m = Math.floor((Date.now() - t) / 60000); return !t ? 'todavía no' : m < 1 ? 'ahora mismo' : m < 60 ? `hace ${m} min` : m < 1440 ? `hace ${Math.floor(m / 60)} h` : `hace ${Math.floor(m / 1440)} ${m < 2880 ? 'día' : 'días'}`; };
export function errorTexto(e) {
  const m = String(e && (e.message || e)) + ' ' + (e && e.code || '');
  if (/already|exists|registered/i.test(m)) return 'Ese correo ya tiene cuenta: toca «Entrar».';
  if (/not confirmed/i.test(m)) return 'Falta confirmar el correo: abre el mensaje que te hemos enviado y toca su enlace.';
  if (/invalid login|credentials/i.test(m)) return 'El correo o la contraseña no son correctos.';
  if (/password/i.test(m)) return 'La contraseña es demasiado corta o fácil. Prueba con otra de 8 letras y números o más.';
  if (/rate limit|429/i.test(m)) return 'Demasiados intentos seguidos. Espera un rato y vuelve a probar.';
  if (/PGRST20|42P01|42883|could not find|does not exist/i.test(m)) return 'La base de datos aún no está preparada: falta ejecutar cuenta-familia.sql en Supabase.';
  if (/provider is not enabled/i.test(m)) return 'La entrada con Google no está activada en Supabase.';
  if (/fetch|network|failed|load|undefined/i.test(m)) return 'No hay conexión. Lo de este dispositivo está a salvo.';
  if (/demasiado grande/.test(m)) return 'El progreso ocupa demasiado para guardarlo. Haz una copia de seguridad.';
  return 'No se ha podido. Vuelve a probar en un rato.';
}
const nombreP = id => (CHARACTERS.find(c => c.id === id) || CHARACTERS[0]).name;
const describe = x => `${x.nombre || x.alias ? esc(x.nombre || x.alias) + ', ' : ''}${nombreP(x.personaje)}, ${x.curso ? x.curso + '.º, ' : ''}${x.stars} ${x.stars === 1 ? 'estrella' : 'estrellas'}`;

const modoAhora = () => N.activada() ? 'Con cuenta de Google' : 'Solo en este dispositivo', SIN_RED = errorTexto('network');
let borrada = false; // recién borrada: se explica qué pasa con la cuenta de Google
export const cuentaHtml = () => `<details id="cuenta"><summary>${icon('mobile')} <span class="cta-est">${modoAhora()}</span> <small>Ver o cambiar</small></summary><div id="cuenta-c"></div></details>`;
// cambia(): se llama si ha llegado progreso de otro dispositivo; adulto(motivo): pide otra vez el código
export function cuentaActiva(app, { cambia, adulto, recien = false }) {
  const c = app.querySelector('#cuenta-c'), $ = s => c.querySelector(s);
  const msg = (t, ok) => { const m = $('#cta-msg'); if (m) { m.textContent = t || ''; m.classList.toggle('ok', !!ok); } };
  const pon = h => { c.innerHTML = `${h}<p id="cta-msg" role="status" aria-live="polite"></p>`; };
  const acc = (s, f) => { const b = $(s); if (b) b.onclick = async () => { b.disabled = true; msg('Un momento…', true); try { await f(b); } catch (e) { msg(errorTexto(e)); } b.disabled = false; }; };
  function pinta() {
    const s = N.sesion();
    if (s && N.pideClave()) {
      pon(`<p>Elige una contraseña nueva para <b>${esc(s.correo)}</b>.</p><label for="cta-p">Contraseña nueva</label><input id="cta-p" class="spell-input" type="password" autocomplete="new-password" maxlength="72"><div class="row"><button id="cta-ok">Guardar contraseña</button></div>`);
      return acc('#cta-ok', async () => { await N.ponClave($('#cta-p').value); pinta(); msg('Contraseña cambiada.', true); });
    }
    if (!s) {
      pon(`${borrada ? '<p class="nota">Tu cuenta de Google sigue igual. Si quieres, puedes quitar también el permiso que le diste a la app: <a href="https://myaccount.google.com/linkedapps" target="_blank" rel="noopener">Aplicaciones vinculadas a Google</a></p>' : ''}<p>Ahora el progreso se guarda solo en este dispositivo. Si pasas a usar una cuenta, lo que hay aquí se sube a ella y no se pierde nada.</p>
        ${tarjeta('cuenta', '<button id="cta-g">Entrar con Google</button>')}
        <p class="nota">También se guardan la partida de Friends Stars y el alias, si se lo ponéis para jugar en línea. Los textos que escriben se quedan en cada dispositivo. <a href="privacidad.html">Privacidad</a></p>`);
      acc('#cta-g', N.conGoogle);
      return;
    }
    if (!N.activada()) {
      pon(`<p>Cuenta: <b>${esc(s.correo)}</b></p><p>Falta un paso para guardar aquí el progreso.</p><div class="row"><button id="cta-usa">Usar esta cuenta</button><button id="cta-x" class="ghost">Salir de la cuenta</button></div><p class="nota">Al salir, la cuenta sigue existiendo. Si no la quieres, puedes borrarla.</p><div class="row"><button id="cta-b" class="ghost">Borrar la cuenta y usar solo este dispositivo</button></div>`);
      acc('#cta-b', aLocal); acc('#cta-usa', quienes); acc('#cta-x', async () => { await N.cierra(); fin(); });
      return;
    }
    const { ultima, error } = N.info();
    pon(`<p>Cuenta: <b>${esc(s.correo)}</b></p><p>Guardado: ${hace(ultima)}.</p>${error ? `<p class="hint">${errorTexto(error)}</p>` : ''}<p class="nota">Se guarda solo tras cada lección y cada cambio en Familia, si hay internet. En otro dispositivo, entra aquí con la misma cuenta.</p>${perfiles().some(x => x.usado && !x.conNombre) ? '<p class="hint">¿Algún jugador sale sin nombre? Abre la app, con internet, en el dispositivo donde sí lo tiene y después toca aquí «Guardar ahora». También puedes ponérselo en Jugadores.</p>' : ''}
      <div class="row"><button id="cta-s">Guardar ahora</button><button id="cta-x" class="ghost">Cerrar sesión</button></div><p class="nota">Cerrar sesión deja de usar la cuenta en este dispositivo, pero la cuenta y lo guardado en ella siguen en internet.</p>
      ${tarjeta('local', `<p><b>Para pasar a este modo</b> se borra la cuenta de Learn and Play y todo lo guardado en internet. El progreso se queda en este dispositivo, y en los demás, el que ya tengan. Tu cuenta de Google no se borra.</p><button id="cta-b" class="peligro">Borrar la cuenta y usar solo este dispositivo</button>`)}`);
    acc('#cta-s', () => sube());
    acc('#cta-x', async () => { await N.cierra(); fin('Sesión cerrada. El progreso sigue en este dispositivo.'); });
    acc('#cta-b', aLocal);
  }
  // Al dejar la cuenta ya se ha elegido el otro modo: no se vuelve a preguntar al entrar
  const fin = t => { if (!N.sesion()) apuntaModo(); const x = app.querySelector('.cta-est'); if (x) x.textContent = modoAhora(); pinta(); msg(t, true); };
  // De la cuenta a solo este dispositivo: baja lo último, avisa de lo que se perdería y borra la cuenta
  async function aLocal() {
    const activa = N.activada(), r = activa ? await N.traeTodo() : { sobran: (await N.porJuntar()).nube.length }, acaba = t => { apuntaModo(); r.cambia ? cambia(t) : fin(t); };
    if (r.sinCuenta) { borrada = true; return acaba('Esta cuenta ya estaba borrada. El progreso sigue en este dispositivo.'); }
    if (r.error && errorTexto(r.error) === SIN_RED) return msg('Para borrar la cuenta hace falta internet. No se ha borrado nada.');
    const avisos = [r.error && 'No se ha podido traer lo último de la cuenta: lo que se haya hecho en otros dispositivos puede faltar en este.',
      r.sobran && `En la cuenta hay ${r.sobran === 1 ? 'un jugador que no está' : `${r.sobran} jugadores que no están`} en este dispositivo: ${r.sobran === 1 ? 'se perderá si no está' : 'se perderán si no están'} en otro.`,
      await N.esAdmin() && 'Esta cuenta administra Learn and Play: también perderás el panel de administración.'].filter(Boolean).join(' ');
    if (!await adulto(`Vas a borrar la cuenta de Learn and Play y todo lo guardado en internet, también los mensajes del buzón y la partida de Friends Stars. ${avisos ? avisos + ' ' : ''}Lo que hay en este dispositivo se queda, y tu cuenta de Google no se borra. No se puede deshacer.`)) return r.cambia ? cambia('No se ha borrado nada.') : msg('No se ha borrado nada.', true);
    await N.borraCuenta(); borrada = true; acaba('Cuenta borrada. Ahora todo se guarda solo en este dispositivo.');
  }
  async function sube(nuevo) {
    const r = await N.sincroniza();
    if (r.error) { fin(); return msg(errorTexto(r.error)); }
    const t = r.sobran ? `Guardado. En la cuenta hay ${r.sobran === 1 ? 'un jugador más que no cabe' : `${r.sobran} jugadores más que no caben`} en este dispositivo.` : nuevo ? 'Cuenta activada. El progreso ya está guardado.' : 'Guardado.';
    if (r.cambia) cambia(t); else fin(t);
  }
  // La primera vez en este dispositivo: quién es quién. Lo propone la app por el nombre o el alias, pero lo decide el adulto
  async function quienes() {
    const { nube, aqui } = await N.porJuntar(), l = perfiles().filter(x => aqui.includes(x.id));
    if (!l.length && nube.length) { N.junta({}); return sube(true); } // un dispositivo sin jugadores: vienen todos los de la cuenta
    if (!nube.length) { await N.traeFs(); N.junta(Object.fromEntries(aqui.map(id => [id, '']))); return sube(true); }
    const curso = id => localStorage.getItem('learn-and-play-curso' + (id && '-' + id)) || '', igual = x => { const t = nube.filter(y => y.nombre && y.nombre.toLowerCase() === x.nombre.toLowerCase()); if (t.length === 1) return t[0].uid; const m = nube.filter(y => y.alias && y.alias === (x.p.alias || x.nombre)); if (m.length === 1) return m[0].uid; const n = nube.filter(y => y.personaje === (x.p.personaje || 'captain') && y.curso === curso(x.id)); return n.length === 1 ? n[0].uid : null; };
    pon(`<h3>¿Quién es quién?</h3><p>En la cuenta ya hay ${nube.length === 1 ? 'un jugador' : `${nube.length} jugadores`}. Di si los de este dispositivo son los mismos: su progreso se junta y no se pierde nada.</p>
      ${l.map((x, i) => `<label for="cta-q${i}">${esc(x.nombre)} (${x.p.stars} ${x.p.stars === 1 ? 'estrella' : 'estrellas'})</label><select id="cta-q${i}" data-q="${x.id}"><option value="?">Elige…</option>${nube.map(y => `<option value="${esc(y.uid)}" ${igual(x) === y.uid ? 'selected' : ''}>Es ${describe(y)}</option>`).join('')}<option value="">Es otro jugador</option></select>`).join('')}
      <div class="row"><button id="cta-j">Juntar</button><button id="cta-no" class="ghost">Ahora no</button></div>`);
    $('#cta-no').onclick = pinta;
    acc('#cta-j', async () => {
      const q = [...c.querySelectorAll('[data-q]')], r = Object.fromEntries(q.map(x => [x.dataset.q, x.value]));
      if (q.some(x => x.value === '?')) return msg('Elige una opción para cada jugador.');
      if (!N.caben(r, nube)) return msg(new Set(Object.values(r).filter(Boolean)).size < Object.values(r).filter(Boolean).length ? 'Dos jugadores no pueden ser el mismo.' : `Solo caben ${N.CABEN} jugadores en total. Junta alguno o borra antes el que no uséis.`);
      N.junta(r); await sube(true);
    });
  }
  pinta();
  if (recien && N.sesion() && !N.activada() && !N.pideClave()) { msg('Un momento…', true); quienes().catch(e => { pinta(); msg(errorTexto(e)); }); }
}
