// La cuenta de familia en pantalla (v4.0): un apartado de Familia, que ya está detrás del código de adultos.
import * as N from './nube.js';
import { perfiles } from './progress.js';
import { CHARACTERS } from './characters.js';
import { icon } from './art.js';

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

export const cuentaHtml = () => `<details id="cuenta"><summary>${icon('mobile')} Cuenta de familia <span class="cta-est">${N.activada() ? 'Activada' : 'Sin activar'}</span></summary><div id="cuenta-c"></div></details>`;
// cambia(): se llama si ha llegado progreso de otro dispositivo; adulto(motivo): pide otra vez el código
export function cuentaActiva(app, { cambia, adulto, recien = false }) {
  const c = app.querySelector('#cuenta-c'), $ = s => c.querySelector(s); let correo = false;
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
      pon(`<p>Guarda el progreso en internet para usar la app en varios dispositivos y no perderlo si cambias de móvil. La cuenta es de la madre, el padre o quien cuide de los niños: ellos no se registran, y vale también para Friends Stars. Es opcional.</p>
        <p class="nota">Se guardan tu correo, el nombre o apodo de cada jugador, para reconocerlo en todos los dispositivos, y los datos de uso: curso, temas, estrellas, medallas, días de práctica y la partida de Friends Stars. El alias se guarda si se lo ponéis para jugar en línea. Los textos que escriben se quedan en cada dispositivo. <a href="privacidad.html">Privacidad</a></p>
        <div class="row"><button id="cta-g">Entrar con Google</button><button id="cta-c" class="ghost" aria-expanded="${correo}">Entrar con correo</button></div>
        ${correo ? `<form id="cta-f"><label for="cta-e">Correo de una persona adulta</label><input id="cta-e" class="spell-input" type="email" autocomplete="email" maxlength="120"><label for="cta-p">Contraseña</label><input id="cta-p" class="spell-input" type="password" autocomplete="current-password" maxlength="72"><div class="row"><button id="cta-in">Entrar</button><button id="cta-new" type="button">Crear cuenta</button><button id="cta-olv" type="button" class="ghost">He olvidado la contraseña</button></div></form>` : ''}`);
      acc('#cta-g', N.conGoogle);
      $('#cta-c').onclick = () => { correo = !correo; pinta(); if (correo) $('#cta-e').focus(); };
      if (!correo) return;
      const e = () => { const v = $('#cta-e').value.trim(); if (!/^\S+@\S+\.\S+$/.test(v)) { msg('Escribe un correo válido.'); return ''; } return v; };
      const clave = () => { const v = $('#cta-p').value; if (v.length < 8) { msg('La contraseña tiene que tener al menos 8 letras o números.'); return ''; } return v; };
      $('#cta-f').onsubmit = ev => ev.preventDefault();
      acc('#cta-in', async () => { const m = e(); if (!m) return; await N.conCorreo(m, $('#cta-p').value); await quienes(); });
      acc('#cta-new', async () => { const m = e(), p = m && clave(); if (!p) return; if (await N.creaCuenta(m, p)) await quienes(); else msg('Te hemos enviado un correo. Toca su enlace para confirmarlo y después entra aquí.', true); });
      acc('#cta-olv', async () => { const m = e(); if (!m) return; await N.olvidada(m); msg('Te hemos enviado un correo para cambiar la contraseña. Ábrelo en este dispositivo.', true); });
      return;
    }
    if (!N.activada()) {
      pon(`<p>Cuenta: <b>${esc(s.correo)}</b></p><p>Falta un paso para guardar aquí el progreso.</p><div class="row"><button id="cta-usa">Usar esta cuenta</button><button id="cta-x" class="ghost">Salir de la cuenta</button></div>`);
      acc('#cta-usa', quienes); acc('#cta-x', async () => { await N.cierra(); fin(); });
      return;
    }
    const { ultima, error } = N.info();
    pon(`<p>Cuenta: <b>${esc(s.correo)}</b></p><p>Guardado: ${hace(ultima)}.</p>${error ? `<p class="hint">${errorTexto(error)}</p>` : ''}<p class="nota">Se guarda solo al terminar cada lección, si hay internet. En otro dispositivo, entra aquí con la misma cuenta.</p>${perfiles().some(x => x.usado && !x.conNombre) ? '<p class="hint">¿Algún jugador sale sin nombre? Abre la app, con internet, en el dispositivo donde sí lo tiene y después toca aquí «Guardar ahora». También puedes ponérselo en Jugadores.</p>' : ''}
      <div class="row"><button id="cta-s">Guardar ahora</button><button id="cta-x" class="ghost">Cerrar sesión</button><button id="cta-b" class="ghost">Borrar la cuenta</button></div><section id="correo-f" aria-labelledby="correo-t"></section>`);
    correos(s.correo);
    acc('#cta-s', () => sube());
    acc('#cta-x', async () => { await N.cierra(); fin('Sesión cerrada. El progreso sigue en este dispositivo.'); });
    acc('#cta-b', async () => { msg(''); if (!await adulto('Vas a borrar la cuenta y todo lo guardado en internet, también la partida de Friends Stars. Lo de este dispositivo se queda. No se puede deshacer.')) return; await N.borraCuenta(); fin('Cuenta borrada. El progreso sigue en este dispositivo.'); });
  }
  // Informe por correo: qué quiere recibir. Todo apagado de serie
  const CORREOS = [['semanal', 'Resumen de la semana', 'Los domingos por la tarde: qué ha practicado, qué ha aprendido y qué le cuesta.'], ['sesion', 'Al acabar la sesión', 'Cada día que termine su sesión, cómo le ha ido.'], ['falta', 'Si pasan tres días sin practicar', 'Un aviso amable, uno solo por parón.']];
  async function correos(correo) {
    const f = $('#correo-f'), aviso = t => { const m = f.querySelector('#correo-m'); if (m) m.textContent = t; }; let v;
    f.innerHTML = '<h3 id="correo-t">Informe por correo</h3><p>Un momento…</p>';
    try { v = await N.correos(); } catch (e) { if (f.isConnected) f.lastChild.textContent = /PGRST20|42883/.test(e && e.code || '') ? 'Todavía no está disponible.' : errorTexto(e); return; }
    if (!f.isConnected) return; if (!v.listo) { f.lastChild.textContent = 'Todavía no está disponible.'; return; }
    f.innerHTML = `<h3 id="correo-t">Informe por correo</h3><p>Llega a <b>${esc(correo)}</b>. Elige cuándo:</p>${CORREOS.map(([k, t, d]) => `<label class="correo-o"><input type="checkbox" data-correo="${k}" ${v[k] ? 'checked' : ''}><span><b>${t}</b><small>${d}</small></span></label>`).join('')}
      <div class="row"><button id="correo-p" class="ghost">Enviarme uno de prueba</button></div><p id="correo-m" role="status" aria-live="polite"></p>
      <p class="nota">En el correo cada niño sale con su alias, o con su personaje si no tiene. Se envía con Brevo, un servicio europeo. Cada correo lleva un enlace para dejar de recibirlo.</p>`;
    const cajas = [...f.querySelectorAll('[data-correo]')], prueba = f.querySelector('#correo-p'), mira = () => { prueba.hidden = !cajas.some(x => x.checked); }; mira();
    cajas.forEach(x => { x.onchange = async () => {
      cajas.forEach(y => { y.disabled = true; }); aviso('Guardando…');
      try { await N.ponCorreos(Object.fromEntries(cajas.map(y => [y.dataset.correo, y.checked]))); aviso(cajas.some(y => y.checked) ? 'Guardado.' : 'Guardado. No recibirás ningún correo.'); } catch (e) { x.checked = !x.checked; aviso(errorTexto(e)); }
      cajas.forEach(y => { y.disabled = false; }); mira(); x.focus();
    }; });
    prueba.onclick = async () => { prueba.disabled = true; aviso('Enviando…'); try { const r = await N.correoPrueba(); aviso({ bien: 'Enviado. Llega en unos minutos; si no lo ves, mira en el correo no deseado.', tope: 'Ya has pedido tres hoy. Mañana puedes pedir otro.' }[r] || 'No se ha podido enviar. Vuelve a probar en un rato.'); } catch (e) { aviso(errorTexto(e)); } prueba.disabled = false; };
  }
  const fin = t => { const x = app.querySelector('.cta-est'); if (x) x.textContent = N.activada() ? 'Activada' : 'Sin activar'; pinta(); msg(t, true); };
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
