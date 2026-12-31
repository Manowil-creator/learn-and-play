// La zona de familias en pantalla (v4.36), en cuatro partes: el progreso de cada niño, el buzón, los jugadores y los ajustes, cada una en grupos con su título (v4.55). Se entra con el código de adultos (js/app.js).
import { load, save, cursoActual, cursoDe, guardarCurso, masteryStats, parseProgress, sanitize, localDay, diasDe, planHoy, perfiles, perfilActual, elegirPerfil, limpiaNombre, PERFILES, saveDe } from './progress.js';
import { characterArt } from './characters.js';
import { ficha, personajeDe, CURSOS } from './panel.js';
import { decir } from './speech.js';
import { nivelVoz, ponNivelVoz, NIVELES_VOZ } from './voz.js';
import { pruebaFamiliaHtml } from './prueba-juego.js';
import { inglesFamiliaHtml } from './viaje-juego.js';
import { mapaHtml } from './mapa.js';
import { familyReport, consejo } from './camino.js';
import { semanaHtml, limiteHtml, ponLimite, primeroHtml, ponPrimero, codigoHtml, enLineaHtml, ponEnLinea, filaAjuste } from './familia.js';
import { premiosHtml, premiosActivos } from './regalos.js';
import { pausas, borraPausas } from './pausa.js';
import { probarMicro } from './pronuncia.js';
import { fichaImprimir } from './ficha-imprimir.js';
import { juntosHtml, juntosGame } from './juntos.js';
import { aplazadosHtml, aplazadosActivos } from './aplaza-panel.js';
import * as nube from './nube.js';
import { buzonHtml, leida, punto } from './buzon.js';
import { cuentaHtml, cuentaActiva } from './cuenta.js';
import { ponCodigo, valeCodigo, conCodigo, LARGO } from './cerrojo.js';
import { icon } from './art.js';

const PARTES = [['progreso', 'target', 'Progreso'], ['buzon', 'buzon', 'Buzón'], ['jugadores', 'family', 'Jugadores'], ['ajustes', 'gear', 'Ajustes']];
const DE_TODOS = ['buzon', 'ajustes']; // no son de un jugador
let parte = 'progreso', recien = false;
const abiertos = new Set(); // los apartados que siguen abiertos al volver a pintar
const cierra = () => abiertos.clear();
export const alEntrar = (p = 'progreso') => { parte = p; cierra(); };
export const enCuenta = () => { parte = 'ajustes'; recien = true; abiertos.add('cuenta'); }; // al volver de Google o de un correo
const ajuste = k => localStorage.getItem('lp-' + k) === '1', micro = () => localStorage.getItem('lp-micro') === '1';

// ---- Mientras se mira a un niño, el jugador elegido es él. Al salir vuelve a jugar quien estaba ----
const ANTES = 'lp-familia-antes';
export const recuerdaJugador = () => { if (localStorage.getItem(ANTES) === null) localStorage.setItem(ANTES, perfilActual()); };
export const olvidaJugador = () => localStorage.removeItem(ANTES);
export function devuelveJugador() {
  const id = localStorage.getItem(ANTES); if (id === null) return; olvidaJugador();
  const l = perfiles().filter(x => x.usado), x = l.find(x => x.id === id) || l.find(x => x.id === perfilActual()) || l[0]; if (x) elegirPerfil(x.id); // si lo han quitado, se queda otro
}

// ---- Cómo va hoy cada jugador, sin tener que elegirlo ----
export function estadoHoy(x) {
  const plan = planHoy(x.p), hoy = localDay(), dias = diasDe(x.p).filter(d => d >= localDay(-6)).length;
  const media = plan.mision || plan.sesion || pausas(x.id).some(y => y.dia === hoy && ['mision', 'sesion', 'lectura'].includes(y.id));
  return { que: plan.hecho ? 'hecha' : media ? 'medias' : 'no', texto: plan.hecho ? 'Hoy: hecha' : media ? 'Hoy: a medias' : 'Hoy: sin empezar', dias };
}
const nadie = `<p>Aún no hay jugadores en este dispositivo.</p><p class="row"><button id="hijo-otro" class="play-big">+ Añadir jugador</button></p><p class="hint">Si ya tenéis cuenta de familia, entra en Ajustes y vendrán solos.</p>`;
const hijosHtml = (jugadores, yo) => `<div class="hijos" role="group" aria-label="Elige un jugador">${jugadores.filter(x => x.usado).map(x => { const e = estadoHoy(x); return `<button data-hijo="${x.id}" aria-pressed="${x.id === yo.id}">${characterArt(personajeDe(x.p, x.id ? 'captain' : undefined), 'mini')}<span><b>${x.nombre}${conCodigo(x.p) ? ` ${icon('lock', 'art-icon', 'Con código')}` : ''}</b><small>${cursoDe(x.id)}.º · ${e.dias} de 7 días</small><small class="hoy-${e.que}">${e.que === 'hecha' ? icon('check') + ' ' : ''}${e.texto}</small></span></button>`; }).join('')}</div>`;

// Un ajuste de sí o no: se oye como un interruptor
const interruptor = (id, t, si) => `<button id="${id}" class="inter" role="switch" aria-checked="${si}"><span>${t}</span><i aria-hidden="true">${si ? 'Sí' : 'No'}</i></button>`;
const CUERPO = {
  progreso: ({ p, nombre, curso, themes }) => {
    const m = masteryStats(), flojas = Object.entries(p.mastery || {}).filter(([, m]) => m.level < 3).sort((a, b) => a[1].level - b[1].level).slice(0, 6).map(([en]) => en);
    return `${inglesFamiliaHtml(p, nombre, curso)}
      ${semanaHtml(p, nombre, consejo(p, nombre))}
      ${juntosHtml(p, nombre, themes.flatMap(t => t.words))}
      <section class="fam-gr" aria-labelledby="gr-mas"><h3 id="gr-mas">Más sobre ${nombre}</h3>
      <details data-d="materias"><summary>${icon('books')} Materia a materia</summary><p><b>Mapa de destrezas de ${curso}.º</b></p><p class="hint">Cada porcentaje son los temas del curso que ya ha demostrado saber, sin contar los extra. Toca una materia para ver sus destrezas y qué le falta. Al completar una gana un diploma, que está en su vitrina.</p>${mapaHtml(p, { familia: true })}${familyReport(p)}
      <p>Palabras de inglés: <strong>${m.mastered}</strong> ${m.mastered === 1 ? 'aprendida' : 'aprendidas'} de ${m.seen} vistas${m.porConfirmar ? ` · <strong>${m.porConfirmar}</strong> por confirmar` : ''} · <strong>${m.due}</strong> para repasar hoy</p>${flojas.length ? `<p>Palabras a reforzar: <strong lang="en">${flojas.join(', ')}</strong></p>` : ''}</details>
      ${aplazadosHtml(p, nombre)}
      ${pruebaFamiliaHtml(p, nombre, curso)}
      <details data-d="ficha"><summary>${icon('printer')} Ficha para imprimir</summary><p>Lleva lo que ${nombre} falló o le toca repasar, con soluciones.</p><div class="row"><button id="print-sheet">${icon('printer')} Ver la ficha</button></div></details></section>`;
  },
  jugadores: ({ p, nombre, curso, jugadores, yo }) => {
    const otros = jugadores.filter(x => x.usado && x.id !== yo.id).length, sitio = jugadores.some(x => !x.usado);
    return `<section class="fam-uno" aria-labelledby="uno-t"><h3 id="uno-t">${nombre}</h3>
      <h4>Premios</h4>${premiosHtml(p, nombre, otros)}
      <h4>Sus datos</h4>
      <label for="su-nombre">Nombre o apodo</label><div class="row alias-f"><input id="su-nombre" class="spell-input" maxlength="14" autocomplete="off" value="${limpiaNombre(p.nombre)}"><button id="nombre-ok" class="ghost">Guardar</button></div><p id="fam-msg" role="status" aria-live="polite"></p>
      <details class="age-picker" data-d="curso">${filaAjuste('school', 'Curso', curso + '.º')}<div class="row">${CURSOS.map(([c, e]) => `<button class="age ${curso === c ? 'selected' : ''}" data-curso="${c}" aria-pressed="${curso === c}"><strong>${c}.º</strong><span>${e}</span></button>`).join('')}</div><p class="nota">Cada curso guarda su nivel: si vuelve a este, sigue donde estaba. Las estrellas y las medallas no cambian. Si tiene algo a medias, empezará de nuevo en el curso que elijas.</p></details>
      <h4>Límites y permisos</h4>${primeroHtml(p, nombre, otros)}${limiteHtml(p, nombre, otros)}
      ${codigoHtml(p, nombre)}${enLineaHtml(p, nombre)}
      <h4>Ayuda para leer</h4><details class="age-picker" data-d="voz">${filaAjuste('speaker', 'Lectura en voz alta', NIVELES_VOZ[nivelVoz()][0])}<fieldset class="voz-n"><legend>Cuánto le lee la app</legend>${NIVELES_VOZ.map(([n, t], i) => `<button data-voz="${i}" aria-pressed="${nivelVoz() === i}"><b>${n}</b><small>${t}</small></button>`).join('')}</fieldset><p class="nota">En 1.º y 2.º viene puesto «Lo justo». Las voces son grabaciones hechas por ordenador y van dentro de la app: no se envía nada.</p></details>
      <h4>Copia y borrado</h4><details data-d="copia"><summary>${icon('lock')} Copia de seguridad</summary><p>Guarda en un archivo el progreso de ${nombre} y ábrelo en otro móvil. Con la cuenta de familia, en Ajustes, no hace falta.</p><div class="row"><button id="export-progress">${icon('export')} Guardar copia de ${nombre}</button><label class="import-label">${icon('import')} Abrir una copia<input id="import-progress" type="file" accept="application/json" hidden></label></div><p class="nota">La copia que abras cambia el progreso de ${nombre}, y te pediremos otra vez el código.</p></details>
      <details data-d="quitar"><summary>${icon('trash')} Empezar de cero o quitar a ${nombre}</summary><p><b>Empezar de cero</b> borra lo que ha aprendido, sus estrellas, medallas y trofeos. Se quedan su nombre, su curso, sus límites, su código y su partida de Friends Stars.</p><p><b>Quitar jugador</b> lo borra todo, también su partida de Friends Stars.</p><p class="nota">No se puede deshacer. Si dudas, guarda antes una copia. Las dos cosas vuelven a pedir el código.</p><div class="row"><button id="de-cero" class="ghost">Empezar de cero</button><button id="quitar" class="peligro">${icon('trash')} Quitar a ${nombre}</button></div></details></section>
      <section class="fam-gr" aria-labelledby="gr-otro"><h3 id="gr-otro">Otro jugador</h3>${sitio ? `<p class="row"><button id="hijo-otro">+ Añadir jugador</button></p>` : `<p class="nota">Caben ${PERFILES.length} jugadores en cada dispositivo. Para añadir otro, quita antes el que no uséis.</p>`}</section>`;
  },
  buzon: () => buzonHtml(nube.activada()),
  ajustes: ({ version }) => `<section class="fam-gr" aria-labelledby="gr-cta"><h3 id="gr-cta">Modo de uso</h3>${cuentaHtml()}<div id="admin-ir"></div></section>
      <section class="fam-gr" aria-labelledby="gr-disp"><h3 id="gr-disp">Este dispositivo</h3><p class="hint">Vale para todos los jugadores.</p>${interruptor('toggle-text', 'Texto grande', ajuste('texto'))}${interruptor('toggle-motion', 'Menos movimiento', ajuste('quieto'))}${interruptor('toggle-mic', 'Micrófono', micro())}${micro() ? `<p class="row"><button id="probar-mic">${icon('headphone')} Probar el micrófono</button></p>` : ''}
      <details data-d="micro"><summary>${icon('microphone')} Qué hace el micrófono</summary><p>El micrófono entiende lo que dice en inglés y le marca qué palabra repetir; en español, se graba y se oye. Todo pasa dentro del móvil: la voz no se guarda ni se envía. La primera vez se descargan unos 40 MB. Activarlo vuelve a pedir el código de adultos.</p></details>
      <details data-d="codigo"><summary>${icon('lock')} Código de adultos</summary><p>Abre Familia y protege lo que decide un adulto: añadir y quitar jugadores, el curso, los límites, el código de cada jugador y las partidas en línea.</p><div class="row"><button id="codigo">Cambiar el código</button></div><p id="codigo-msg" role="status" aria-live="polite"></p></details></section>
      <section class="fam-gr" aria-labelledby="gr-ayuda"><h3 id="gr-ayuda">Ayuda</h3><details data-d="como"><summary>${icon('bulb')} Cómo funciona la app</summary><details class="paso" data-d="como1"><summary>1. Aprende</summary><p>El inglés es el área principal: cada día hay una sesión de unos 15 minutos con un solo botón. Empieza por una misión de inglés y sigue un día con Mates, que abre con memoria y lógica, y otro con Lectura, además de lo que toque repasar de cualquier materia. La app calcula qué ejercicios le van a costar un poco sin desanimarle: si falla dos seguidos, baja; si acierta varios, sube. Al completarla gana 10 estrellas. Lengua, Naturaleza y Sociales están en Aprender, para cuando quiera. Puede parar cuando quiera con el botón de pausa: si vuelve al día siguiente, sigue por donde iba. Su sitio queda guardado tres días.</p></details><details class="paso" data-d="como2"><summary>2. Viaja en inglés</summary><p>Cada curso tiene un cuento de seis capítulos en el faro. En cada uno escucha un diálogo, aprende sus palabras y al final habla en la escena. Así gana un sello en su pasaporte por algo que ya sabe hacer en inglés.</p></details><details class="paso" data-d="como3"><summary>3. Recuerda</summary><p>Un tema está aprendido cuando acierta a la primera las 5 primeras preguntas u 8 de 10. La app lo vuelve a preguntar a los 2 días y después cada vez más tarde. Sube de nivel al aprender todos sus temas. Una palabra de inglés está aprendida cuando la acierta varias veces y en días distintos.</p></details><details class="paso" data-d="como4"><summary>4. Gana</summary><p>Las estrellas muestran lo que practica y abren personajes: 1 por acierto a la primera, 2 si es de repaso y menos si repite un nivel ya pasado. Las medallas y los trofeos celebran metas grandes. Los minutos son tiempo de juego: da más o menos uno por cada minuto que practica, no por cada respuesta. Se gastan en todo lo que hay en Jugar. Si se acaban, gana más en los talleres: tres por cada nivel nuevo de enigmas, robot, internet, tienda, inventos o música. En Jugadores podéis poner un límite al día y decidir si puede jugar antes de hacer su sesión.</p></details><details class="paso" data-d="como5"><summary>5. Juega</summary><p>Con la sesión de hoy hecha no hay más preguntas en todo el día. Si falta, salen dos cada cinco partidas; en ajedrez y damas, ninguna. Los juegos van sin cuentas ni preguntas: solo las llevan en su nivel experto, que se abre tras muchas partidas muy buenas y se puede apagar.</p></details><p><b>Lo que la app no puede saber:</b> si alguien le ha ayudado, si tarda porque piensa o porque se ha distraído, cómo pronuncia cuando no usa el micrófono y si escribe bien los textos del taller.</p><p>Con la sesión de hoy es suficiente. Lo que falla vuelve a salir otro día, y en Familia, Progreso, podéis repasarlo juntos en unos minutos. En Lengua e Inglés hay además un taller para escribir y hablar: es voluntario, y la app no corrige la ortografía, así que conviene que leáis juntos sus textos. En Programar guía a un robot con bloques y aprende a ordenar pasos, repetir, decidir y buscar errores. En Dinero lleva una tienda: compra, pone precios, da el cambio, ahorra y aprende a distinguir lo necesario del capricho y a reconocer engaños. En Música lee el pentagrama, lleva el ritmo y aprende a tocar la flauta dulce con canciones; si le dejáis usar el micrófono, la app oye qué nota toca, sin grabar nada. Son voluntarias y no cuentan para la sesión de hoy, pero dan tiempo de juego. Dentro de Friends Stars encontrará también créditos por lo que ha aprendido.</p></details>
      <p class="row"><button id="share-app">${icon('share')} Compartir con otra familia</button></p><ul class="fam-enl"><li><a href="privacidad.html">Privacidad y seguridad para familias</a></li><li><a href="terminos.html">Condiciones de uso</a></li><li><a href="creditos.html">Créditos y licencias</a></li></ul></section>
      <footer><p>Sin publicidad. La cuenta es opcional: sin ella, el progreso se guarda solo en este navegador.</p><p class="version">Learn and Play v${version}</p><p>Arte: Fluent Emoji de Microsoft (MIT), sprites de Kenney (CC0) y dibujos propios</p></footer>`,
};
export function familiaHtml(c) {
  return `<section class="parents"><div class="mat-cab"><button data-ir="home" class="ghost">◀ Salir</button><h2>${icon('family')} Familia</h2></div>
    <div class="pestanas fam-tabs" role="tablist" aria-label="Familia">${PARTES.map(([id, ic, t]) => `<button role="tab" id="fam-t-${id}" data-parte="${id}" aria-controls="fam-panel" aria-selected="${id === parte}" tabindex="${id === parte ? 0 : -1}">${icon(ic)}<span>${t}</span>${id === 'buzon' ? punto() : ''}</button>`).join('')}</div>
    <div role="tabpanel" id="fam-panel" aria-labelledby="fam-t-${parte}">${!DE_TODOS.includes(parte) && !c.yo.usado ? nadie : `${DE_TODOS.includes(parte) ? '' : hijosHtml(c.jugadores, c.yo)}${CUERPO[parte]({ ...c, curso: cursoActual() })}`}</div></section>`;
}

// acciones: pinta(foco): vuelve a pintar sin mover la página; cambia(): ha cambiado el jugador o su curso; vuelve(): pinta desde arriba; prueba(materia); sinNadie(): no queda ningún jugador; aplica(): los ajustes del dispositivo
export function familiaActiva(app, { themes, jugadores, yo, nombre, pinta, cambia, vuelve, prueba, sinNadie, aplica }) {
  const $ = s => app.querySelector(s), en = (s, f) => app.querySelectorAll(s).forEach(b => { b.onclick = () => f(b); }), adulto = t => window.LPPadres.pedir(t);
  app.querySelectorAll('.parents details').forEach(d => { const k = d.id || d.dataset.d; if (!k) return; if (abiertos.has(k)) d.open = true; d.ontoggle = () => { d.open ? abiertos.add(k) : abiertos.delete(k); }; });
  const di = (s, t) => { const m = $(s); if (m) m.textContent = t; }, guarda = (f, foco, s, t) => { const p = load(); f(p); save(p); return Promise.resolve(pinta(foco)).then(() => s && di(s, t)); };
  en('[data-parte]', b => { parte = b.dataset.parte; cierra(); vuelve().then(() => { const t = $(`[data-parte=${parte}]`); if (t) t.focus({ preventScroll: true }); }); });
  // Con el teclado, las flechas pasan de una pestaña a otra
  app.querySelectorAll('[data-parte]').forEach((b, i, l) => { b.onkeydown = e => { const k = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: l.length - 1 }[e.key]; if (k === undefined) return; e.preventDefault(); l[(k + l.length) % l.length].click(); }; });
  en('[data-hijo]', b => { elegirPerfil(b.dataset.hijo); cambia(`[data-hijo="${b.dataset.hijo}"]`); });
  en('#hijo-otro', () => ficha(app, jugadores.find(x => !x.usado).id, () => { cierra(); cambia(); window.scrollTo({ top: 0 }); }, vuelve));
  if (!DE_TODOS.includes(parte) && !yo.usado) return;

  if (parte === 'progreso') {
    en('[data-prueba]', b => prueba(b.dataset.prueba));
    aplazadosActivos({ en, di, guarda, $ });
    en('#juntos', () => juntosGame(app, vuelve, themes.flatMap(t => t.words)));
    $('#print-sheet').onclick = () => fichaImprimir(app, themes.flatMap(t => t.words), vuelve);
  }
  if (parte === 'jugadores') {
    const nombra = () => { const n = limpiaNombre($('#su-nombre').value); if (!n) { di('#fam-msg', 'Escribe un nombre.'); return $('#su-nombre').focus(); } guarda(p => { p.nombre = n; }, '#nombre-ok', '#fam-msg', 'Nombre guardado.'); };
    $('#nombre-ok').onclick = nombra; $('#su-nombre').onkeydown = e => { if (e.key === 'Enter') nombra(); };
    en('[data-curso]', b => { guardarCurso(b.dataset.curso); cambia(`[data-curso="${b.dataset.curso}"]`); });
    en('[data-limite]', b => guarda(p => ponLimite(p, +b.dataset.limite), `[data-limite="${b.dataset.limite}"]`));
    en('#limite-todos', () => { const n = load().limiteFs || 0, l = perfiles().filter(x => x.usado); for (const x of l) { elegirPerfil(x.id); const p = load(); ponLimite(p, n); save(p); } elegirPerfil(yo.id); pinta('#limite-todos').then(() => di('#limite-msg', `Puesto a los ${l.length} jugadores.`)); });
    premiosActivos({ en, di, guarda, pinta, nombre, yo });
    en('[data-primero]', b => guarda(p => ponPrimero(p, b.dataset.primero === '1'), `[data-primero="${b.dataset.primero}"]`));
    en('#primero-todos', () => { const si = load().primero, l = perfiles().filter(x => x.usado); l.forEach(x => { ponPrimero(x.p, si); saveDe(x.id, x.p); }); pinta('#primero-todos').then(() => di('#primero-msg', `Puesto a los ${l.length} jugadores.`)); });
    const cierraCon = () => {
      const n = $('#codigo-n').value.trim(), mal = !valeCodigo(n) ? `El código debe tener ${LARGO} números.` : window.LPPadres.es(n) ? 'Ese es el código de adultos. Elige otro.' : '';
      if (mal) { di('#codigo-j-msg', mal); return $('#codigo-n').focus(); }
      guarda(p => ponCodigo(p, n), '#codigo-ok', '#codigo-j-msg', `Guardado. Para entrar en ${nombre} hay que poner ${n}.`);
    };
    $('#codigo-ok').onclick = cierraCon; $('#codigo-n').onkeydown = e => { if (e.key === 'Enter') cierraCon(); };
    en('#codigo-no', () => guarda(p => ponCodigo(p, ''), '#codigo-ok', '#codigo-j-msg', `Código quitado. Cualquiera puede entrar en ${nombre}.`));
    const linea = (modo, foco, t) => { const p = load(); if (!ponEnLinea(p, $('#alias').value, modo)) { di('#linea-msg', 'Escribe antes un alias.'); return $('#alias').focus(); } save(p); pinta(foco).then(() => di('#linea-msg', t)); };
    en('[data-linea]', b => linea(b.dataset.linea, `[data-linea="${b.dataset.linea}"]`, 'Guardado.'));
    $('#alias-ok').onclick = () => linea(undefined, '#alias-ok', 'Alias guardado.');
    en('[data-voz]', b => { ponNivelVoz(b.dataset.voz); pinta(`[data-voz="${b.dataset.voz}"]`); decir([`${NIVELES_VOZ[b.dataset.voz][0]}.`, NIVELES_VOZ[b.dataset.voz][1]]); });
    $('#export-progress').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({ ...load(), codigo: undefined })], { type: 'application/json' })); a.download = 'learn-and-play-progreso.json'; a.click(); };
    $('#import-progress').onchange = e => {
      const f = e.target.files[0]; if (!f) return;
      f.text().then(async t => { const copia = parseProgress(t), p = load(); if (await adulto(`Vas a cambiar el progreso de ${nombre} por el de la copia.`)) { if (!('limiteFs' in copia) && p.limiteFs) copia.limiteFs = p.limiteFs; if (p.primero) copia.primero = true; if (p.reto) copia.reto = p.reto; else delete copia.reto; if (p.codigo) copia.codigo = p.codigo; else delete copia.codigo; if (!('online' in copia) && p.online) Object.assign(copia, { online: p.online, alias: p.alias }); save(copia); nube.reemplazado(yo.id); borraPausas(); cierra(); cambia(); } }).catch(() => alert('Archivo no válido'));
      e.target.value = '';
    };
    const nubeTambien = nube.activada() ? ' También en la cuenta y en los demás dispositivos.' : '';
    $('#de-cero').onclick = async () => { if (!await adulto(`Vas a borrar todo lo que ha aprendido ${nombre}, con sus estrellas, medallas y trofeos.${nubeTambien} No se puede deshacer.`)) return; save(deCero(load())); nube.reemplazado(yo.id); borraPausas(); cierra(); cambia('#nombre-ok').then(() => di('#fam-msg', `${nombre} empieza de cero.`)); };
    $('#quitar').onclick = async () => {
      if (!await adulto(`Vas a quitar a ${nombre} y todo lo suyo, también su partida de Friends Stars.${nubeTambien} No se puede deshacer.`)) return;
      nube.borrado(yo.id); nube.vacia(yo.id); cierra();
      const queda = perfiles().find(x => x.usado); if (!queda) { olvidaJugador(); return sinNadie(); }
      elegirPerfil(queda.id); cambia(); window.scrollTo({ top: 0 });
    };
  }
  if (parte === 'buzon') {
    // Al abrir una carta deja de ser nueva
    app.querySelectorAll('.bz').forEach(d => d.addEventListener('toggle', () => {
      const x = d.querySelector('.bz-nuevo'), t = $('[data-parte=buzon]'); if (!d.open || !x) return; x.remove();
      if (d.dataset.semana) leida(d.dataset.semana); else nube.mensajeLeido(d.dataset.mensaje).catch(() => {});
      const y = t.querySelector('.punto'); if (y) y.outerHTML = punto();
    }));
    en('[data-borra]', async b => { b.disabled = true; try { await nube.borraMensaje(b.dataset.borra); pinta('[data-parte=buzon]').then(() => di('#bz-msg', 'Mensaje borrado.')); } catch { b.disabled = false; di('#bz-msg', 'No se ha podido borrar. Comprueba la conexión.'); } });
    nube.traeMensajes().then(si => { if (si && $('#bz-t')) pinta(); }).catch(() => {});
  }
  if (parte === 'ajustes') {
    cuentaActiva(app, { recien, adulto, cambia: t => { abiertos.add('cuenta'); cambia().then(() => { const m = $('#cta-msg'); if (m) { m.textContent = t; m.classList.add('ok'); m.scrollIntoView({ block: 'center' }); } }); } }); recien = false;
    // Quien administra la app entra desde aquí. El permiso lo comprueba el servidor: esto solo enseña el enlace
    if (nube.sesion()) nube.cliente().then(c => c.rpc('lp_admin_soy')).then(r => { const d = $('#admin-ir'); if (r.data === true && d) d.innerHTML = `<a class="fam-admin" href="admin.html">${icon('scale')}<span><b>Panel de administración</b><small>Todas las familias, uso y ayuda</small></span></a>`; }).catch(() => {});
    const cambiaAjuste = (k, b) => { localStorage.setItem('lp-' + k, ajuste(k) ? '0' : '1'); aplica(); pinta(b); };
    $('#toggle-motion').onclick = () => cambiaAjuste('quieto', '#toggle-motion');
    $('#toggle-text').onclick = () => cambiaAjuste('texto', '#toggle-text');
    $('#toggle-mic').onclick = async () => {
      if (micro()) localStorage.removeItem('lp-micro');
      else if (await adulto('Vas a activar el micrófono para practicar la pronunciación. La voz se entiende dentro del móvil: no se guarda ni se envía. La primera vez se descargan unos 40 MB, mejor con wifi.')) localStorage.setItem('lp-micro', '1');
      else return;
      pinta('#toggle-mic');
    };
    en('#probar-mic', () => probarMicro(app, () => pinta('#probar-mic')));
    $('#codigo').onclick = async () => { if (await window.LPPadres.cambiar()) di('#codigo-msg', 'Código cambiado.'); };
    $('#share-app').onclick = async () => {
      const data = { title: 'Learn and Play', text: 'Inglés, Matemáticas, Lengua, Naturaleza y Sociales para niñas y niños, gratis y sin publicidad. El juego es el premio por aprender.', url: location.href.split('#')[0] };
      try { if (navigator.share) await navigator.share(data); else { await navigator.clipboard.writeText(data.url); alert('Enlace copiado'); } } catch {}
    };
  }
}
// El mismo jugador sin nada aprendido: se quedan su nombre y lo que ha decidido la familia
export function deCero(p) { const n = sanitize(null); n.listo = true; for (const k of ['nombre', 'alias', 'online', 'limiteFs', 'primero', 'reto', 'retoDia', 'codigo', 'tema']) if (k in p) n[k] = p[k]; return n; }
