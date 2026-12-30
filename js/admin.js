// Panel de administración (v4.54), solo para quien está en la tabla lp_admins. Esta página es pública y no guarda ningún secreto:
// el permiso lo comprueba la base de datos en cada función (supabase/admin-familias.sql). Lo que llega de una familia no es de fiar: todo pasa por esc() o num().
import * as N from './nube.js';
import { sanitize, localDay, limiteFs, LIMITES, enLinea } from './progress.js';
import { semanaDe } from './familia.js';

const app = typeof document === 'undefined' ? null : document.getElementById('admin'), $ = s => app.querySelector(s);
export const esc = s => String(s ?? '').replace(/[&<>"'`]/g, c => '&#' + c.charCodeAt(0) + ';');
export const num = x => Number.isFinite(+x) && typeof x !== 'object' ? Math.max(0, Math.round(+x)) : 0;
const n = (x, uno, varios) => `${num(x)} ${num(x) === 1 ? uno : varios}`;
const dia = d => { const t = new Date(/^\d{4}-\d{2}-\d{2}$/.test(d) ? d + 'T12:00' : d); return !d || isNaN(t) ? 'nunca' : t.toLocaleDateString('es-ES', { day: 'numeric', month: 'short', ...(t.getFullYear() === new Date().getFullYear() ? {} : { year: 'numeric' }) }); };
const AVISOS = { vacia: 'Sin jugadores guardados', parada: 'Más de 14 días sin practicar', llena: 'Casi sin sitio para guardar' };
const ACCIONES = { ajustar: 'Ajuste', escribir: 'Mensaje' };
const LINEA = { no: 'no permitidas', sala: 'solo con código', todas: 'todas' };

export function errorTexto(e) {
  const m = `${e && (e.message || e)} ${e && e.code || ''}`;
  if (/42501|solo para administradores/i.test(m)) return 'Esta cuenta no tiene permiso de administración.';
  if (/PGRST20|42883|could not find/i.test(m)) return 'La base de datos aún no está preparada: falta ejecutar admin-familias.sql en Supabase.';
  if (/jwt|PGRST30/i.test(m)) return 'La sesión ha caducado. Recarga la página y vuelve a entrar.';
  if (/no existe es/i.test(m)) return 'Ya no existe: puede que la familia la haya borrado.';
  if (/administraci/i.test(m)) return 'Es una cuenta de administración: no se puede borrar desde aquí.';
  if (/no válidos/i.test(m)) return 'Hay algún dato que no vale. Revísalo.';
  if (/fetch|network|load/i.test(m)) return 'No hay conexión.';
  return 'No se ha podido. Vuelve a probar en un rato.';
}
const pide = async (f, x) => { const c = await N.cliente(), { data, error } = await c.rpc(f, x); if (error) throw error; return data; };
const msg = (t, s = '#ad-msg') => { const m = $(s); if (m) m.textContent = t; };
// Un botón que espera, sin poder tocarlo dos veces
const acc = (s, f, donde) => { const b = $(s); if (b) b.onclick = async () => { b.disabled = true; msg('Un momento…', donde); try { await f(b); } catch (e) { msg(errorTexto(e), donde); } if (b.isConnected) b.disabled = false; }; };
const pon = h => { app.innerHTML = h; window.scrollTo(0, 0); app.focus({ preventScroll: true }); };

// ---- Entrar ----
function puerta(texto, dentro) {
  pon(`<div class="fila cab"><h1>Administración</h1><a href="./">Ir a Learn and Play</a></div><div class="caja"><p>${esc(texto)}</p>${dentro ? `<p class="gris">Has entrado con ${esc(dentro)}.</p>` : ''}<div class="fila"><button id="ad-g" class="si">${dentro ? 'Entrar con otra cuenta de Google' : 'Entrar con Google'}</button>${dentro ? '<button id="ad-r">Reintentar</button>' : ''}</div><p id="ad-msg" role="status"></p></div>`);
  acc('#ad-g', async () => { if (dentro) await N.cierra(); await N.conGoogle(); }); acc('#ad-r', empieza);
}
async function empieza() {
  const s = N.sesion(); if (!s) return puerta('Entra con la cuenta de Google que administra la app.');
  let soy; try { soy = await pide('lp_admin_soy'); } catch (e) { return puerta(errorTexto(e), s.correo); }
  if (soy !== true) return puerta('Esta cuenta no tiene permiso de administración.', s.correo);
  await inicio();
}

// ---- Portada: cifras y lista ----
const vista = { busca: '', filtro: '', orden: 'uso' }; // se conserva al volver de una familia
export function columnasHtml(dias) {
  const l = (Array.isArray(dias) ? dias : []).map(x => ({ d: String(x.d), n: num(x.n) })), max = Math.max(1, ...l.map(x => x.n)), tope = l.findIndex(x => x.n === max);
  return `<div class="cols">${l.map((x, i) => `<div class="col" tabindex="0" role="img" aria-label="${esc(dia(x.d))}: ${n(x.n, 'jugador', 'jugadores')}"><span>${esc(dia(x.d))}: ${n(x.n, 'jugador', 'jugadores')}</span>${x.n && (i === tope || i === l.length - 1) ? `<b>${x.n}</b>` : ''}<i style="height:${Math.round(100 * x.n / max)}px"></i></div>`).join('')}</div>
    <div class="eje" aria-hidden="true">${l.map(x => `<small>${num(x.d.slice(8))}</small>`).join('')}</div>
    <details><summary>Ver en tabla</summary><table><tr><th>Día</th><th>Jugadores</th></tr>${l.map(x => `<tr><td>${esc(dia(x.d))}</td><td>${x.n}</td></tr>`).join('')}</table></details>`;
}
async function inicio(foco) {
  const r = await pide('lp_admin_resumen'), cifra = (v, t, mas = '') => `<div><b>${num(v)}</b>${t}${mas ? `<br><small>${mas}</small>` : ''}</div>`, cursos = r.cursos || {};
  pon(`<div class="fila cab"><h1>Administración</h1><a href="./">Ir a Learn and Play</a></div>
    <div class="cifras">${cifra(r.familias, 'familias', `${n(r.nuevas, 'nueva', 'nuevas')} en 30 días`)}${cifra(r.activas, 'familias activas', 'han practicado en 7 días')}${cifra(r.jugadores, 'jugadores', `${n(r.jugadores_activos, 'activo', 'activos')} en 7 días`)}${cifra(r.minutos, 'minutos de sesión', 'entre todos, en 7 días')}</div>
    <div class="caja"><h3>Jugadores que practican cada día</h3>${columnasHtml(r.dias)}</div>
    <details><summary>Cursos y espacio</summary><table><tr><th>Curso</th><th>Jugadores</th></tr>${['1', '2', '3', '4', '5', '6', ''].filter(c => c || cursos[c]).map(c => `<tr><td>${c ? c + '.º' : 'Sin curso'}</td><td>${num(cursos[c])}</td></tr>`).join('')}</table><p class="gris">La base de datos ocupa ${num(r.megas)} MB.</p></details>
    <p class="gris">Solo cuentan las familias con cuenta. Quien usa la app sin cuenta no guarda nada en internet y no aparece aquí.</p>
    <h2>Familias</h2><div class="filtros"><div><label for="ad-b">Buscar por correo</label><input id="ad-b" type="search" autocomplete="off" value="${esc(vista.busca)}"></div>
      <div><label for="ad-f">Mostrar</label><select id="ad-f"><option value="">Todas</option><option value="avisos">Con avisos</option><option value="pendiente">Pendientes (${num(r.pendientes)})</option></select></div>
      <div><label for="ad-o">Ordenar</label><select id="ad-o"><option value="uso">Último uso</option><option value="nuevas">Más nuevas</option><option value="correo">Correo</option></select></div></div>
    <p id="ad-msg" role="status"></p><ul class="familias" id="ad-l"></ul><p id="ad-mas"></p>`);
  $('#ad-f').value = vista.filtro; $('#ad-o').value = vista.orden;
  let t; $('#ad-b').oninput = e => { vista.busca = e.target.value; clearTimeout(t); t = setTimeout(lista, 300); };
  $('#ad-f').onchange = e => { vista.filtro = e.target.value; lista(); }; $('#ad-o').onchange = e => { vista.orden = e.target.value; lista(); };
  await lista(); if (foco) { const b = $(`[data-f="${foco}"]`); if (b) b.focus(); }
}
export const filaHtml = f => `<li><button data-f="${esc(f.id)}"><span><b>${esc(f.correo)}</b><br><small>${n(f.jugadores, 'jugador', 'jugadores')} · alta ${esc(dia(f.creada))}</small></span><span>${f.pendiente ? '<span class="marca">Pendiente</span>' : ''}${(f.avisos || []).filter(a => Object.hasOwn(AVISOS, a)).map(a => `<span class="marca">${AVISOS[a]}</span>`).join('')}</span><small>Última práctica: ${esc(dia(f.ultimo))}</small></button></li>`;
let turno = 0;
async function lista(salta = 0) {
  salta = num(salta); const yo = ++turno, ul = $('#ad-l'); if (!ul) return;
  try {
    const r = await pide('lp_admin_familias', { ...vista, salta }); if (yo !== turno || !ul.isConnected) return; // ya se ha pedido otra cosa
    const h = r.familias.map(filaHtml).join(''); if (salta) ul.insertAdjacentHTML('beforeend', h); else ul.innerHTML = h;
    msg(r.total ? n(r.total, 'familia', 'familias') : 'No hay ninguna familia así.');
    ul.querySelectorAll('[data-f]').forEach(b => { b.onclick = () => familia(b.dataset.f).catch(e => msg(errorTexto(e))); });
    const van = ul.children.length; $('#ad-mas').innerHTML = van < r.total ? '<button id="ad-m">Ver más</button>' : ''; if (van < r.total) $('#ad-m').onclick = () => lista(van);
  } catch (e) { if (yo === turno) msg(errorTexto(e)); }
}

// ---- Una familia ----
const quien = j => j.nombre || j.alias || 'Sin nombre';
export function jugadorHtml(j, i) {
  let s = null, p = sanitize({}); try { p = sanitize(j.p); s = semanaDe(p); } catch { s = null; } // si sus datos están mal, el resto de la familia se ve igual
  const hechos = new Set((Array.isArray(p.dias) ? p.dias : []).filter(d => typeof d === 'string')), semana = [...Array(7)].map((_, k) => localDay(k - 6)), ultimo = [...hechos].filter(d => /^\d{4}-\d{2}-\d{2}$/.test(d) && d <= localDay()).sort().at(-1);
  const temas = l => l.length ? `<ul class="simple">${l.slice(0, 5).map(x => `<li>${esc(x.que)}</li>`).join('')}</ul>${l.length > 5 ? `<p class="gris">Y ${l.length - 5} más.</p>` : ''}` : '<p>Nada esta semana.</p>', lim = limiteFs(p), linea = enLinea(p);
  return `<section class="caja" data-j="${i}"><div class="fila cab"><h2>${esc(quien(j))}</h2><small>Guardado: ${esc(dia(j.guardado))}</small></div>
    <p>${/^[1-6]$/.test(j.curso) ? j.curso + '.º' : 'Sin curso'} · ${n(p.stars, 'estrella', 'estrellas')} · última práctica: ${esc(dia(ultimo))}</p>
    <div class="dias" role="img" aria-label="Ha practicado ${n(semana.filter(d => hechos.has(d)).length, 'día', 'días')} de los últimos 7">${semana.map(d => `<i class="${hechos.has(d) ? 'si' : ''}">${'DLMXJVS'[new Date(d + 'T12:00').getDay()]}</i>`).join('')}</div>
    ${s ? `<p>En 7 días: ${n(s.lecciones + s.misiones, 'lección o misión', 'lecciones y misiones')} y ${n(s.fs, 'minuto', 'minutos')} de Friends Stars.</p><div class="dos"><div><h3>Ha aprendido</h3>${temas(s.aprendidos)}</div><div><h3>Le cuesta</h3>${temas(s.cuesta)}</div></div>` : '<p>No se puede leer su semana: sus datos tienen algo raro.</p>'}
    ${num(j.bytes) > 400000 ? `<p class="marca">${AVISOS.llena}: ${num(j.bytes / 1000)} de 450 KB</p>` : ''}
    <details><summary>Cambiar sus ajustes</summary><p class="gris">Les llega al abrir la app con internet, y se les avisa en su buzón.</p><div class="dos">
      <div><label for="n${i}">Nombre</label><input id="n${i}" data-k="nombre" maxlength="14" autocomplete="off" value="${esc(j.nombre)}"></div>
      <div><label for="a${i}">Alias en línea</label><input id="a${i}" data-k="alias" maxlength="14" autocomplete="off" value="${esc(j.alias)}"></div>
      <div><label for="c${i}">Curso</label><select id="c${i}" data-k="curso">${/^[1-6]$/.test(j.curso) ? '' : '<option value="">Sin curso</option>'}${[1, 2, 3, 4, 5, 6].map(c => `<option ${String(c) === j.curso ? 'selected' : ''} value="${c}">${c}.º</option>`).join('')}</select></div>
      <div><label for="l${i}">Friends Stars al día</label><select id="l${i}" data-k="limiteFs">${LIMITES.map(x => `<option ${x === (lim || 0) ? 'selected' : ''} value="${x}">${x ? x + ' minutos' : 'Sin límite'}</option>`).join('')}</select></div></div>
      ${linea === 'no' ? '<p>Partidas en línea: no permitidas. Solo la familia puede permitirlas.</p>' : `<label class="check"><input type="checkbox" data-k="online"> Quitar las partidas en línea (ahora: ${LINEA[linea]})</label>`}
      <p class="fila"><button class="si" data-guarda="${i}">Guardar ajustes</button></p></details><p role="status" data-m="${i}"></p></section>`;
}
// Solo lo que se ha tocado
export function cambiosDe(campos) {
  const o = {}; for (const c of campos) { const v = c.type === 'checkbox' ? c.checked : c.value.trim(), antes = c.type === 'checkbox' ? false : c.dataset.antes; if (v === antes || v === '') continue; o[c.dataset.k] = c.dataset.k === 'online' ? 'no' : c.dataset.k === 'limiteFs' ? +v : v; }
  return o;
}
async function familia(id, aviso = '') {
  const f = await pide('lp_admin_familia', { cual: id }), hecho = async t => { await familia(id, t); };
  pon(`<div class="fila cab"><button id="ad-v">◀ Familias</button><span role="status" id="ad-msg">${esc(aviso)}</span></div><h1 style="overflow-wrap:anywhere">${esc(f.correo)}</h1>
    <p class="gris">Alta: ${esc(dia(f.creada))} · última entrada con la cuenta: ${esc(dia(f.entrada))}${f.admin ? ' · administra' : ''}</p>
    ${f.jugadores.length ? f.jugadores.map(jugadorHtml).join('') : '<div class="caja"><p>Aún no ha guardado ningún jugador. Puede que haya entrado sin tocar «Usar esta cuenta» en Familia, Ajustes.</p></div>'}
    <div class="caja"><h2>Escribir a la familia</h2>${f.buzon ? `<p class="gris">Lo verán en su buzón, dentro de Familia.</p><label for="ad-t">Título</label><input id="ad-t" maxlength="80"><label for="ad-x">Mensaje</label><textarea id="ad-x" maxlength="2000"></textarea><p class="fila"><button id="ad-e" class="si">Enviar mensaje</button></p><p id="ad-em" role="status"></p>` : '<p>El buzón de familia aún no está instalado.</p>'}</div>
    <div class="caja"><h2>Tus notas</h2><p class="gris">Solo las ves tú. No apuntes datos de salud ni nada que no haga falta para ayudarles.</p><label for="ad-n">Nota</label><textarea id="ad-n" maxlength="1000">${esc(f.nota)}</textarea><label class="check"><input id="ad-p" type="checkbox" ${f.pendiente ? 'checked' : ''}> Pendiente de resolver</label><p class="fila"><button id="ad-ng" class="si">Guardar nota</button></p><p id="ad-nm" role="status"></p></div>
    ${f.registro.length ? `<details><summary>Lo que has hecho en esta familia</summary><ul class="simple">${f.registro.map(x => `<li>${esc(dia(x.d))}. ${ACCIONES[x.a] || esc(x.a)}: ${esc(x.t)}</li>`).join('')}</ul></details>` : ''}
    ${f.admin ? '' : `<details><summary>Borrar esta familia</summary><p>Hazlo solo si te lo piden. Borra su cuenta y todo lo guardado en internet, y no se puede deshacer. Lo que tengan en sus dispositivos se queda.</p><label for="ad-c">Escribe su correo para confirmarlo</label><input id="ad-c" autocomplete="off" autocapitalize="off"><p class="fila"><button id="ad-d" class="peligro">Borrar para siempre</button></p><p id="ad-dm" role="status"></p></details>`}`);
  app.querySelectorAll('[data-k]').forEach(c => { c.dataset.antes = c.value.trim(); });
  acc('#ad-v', () => inicio(id));
  f.jugadores.forEach((j, i) => acc(`[data-guarda="${i}"]`, async () => {
    const cambios = cambiosDe(app.querySelectorAll(`[data-j="${i}"] [data-k]`)); if (!Object.keys(cambios).length) return msg('No has cambiado nada.', `[data-m="${i}"]`);
    const r = await pide('lp_admin_ajusta', { cual: id, jugador: j.uid, version: j.v, cambios });
    await hecho({ bien: 'Ajustes guardados.', cambiado: 'La familia ha guardado algo mientras tanto. Estos son sus datos de ahora: repite el cambio.' }[r] || 'No había nada que cambiar.');
  }, `[data-m="${i}"]`));
  acc('#ad-e', async () => { const titulo = $('#ad-t').value.trim(), texto = $('#ad-x').value.trim(); if (!titulo || !texto) return msg('Escribe el título y el mensaje.', '#ad-em'); if (await pide('lp_admin_escribe', { cual: id, titulo, texto })) await hecho('Mensaje enviado.'); else msg('No se ha podido enviar.', '#ad-em'); }, '#ad-em');
  acc('#ad-ng', async () => { await pide('lp_admin_nota', { cual: id, texto: $('#ad-n').value.trim(), pendiente: $('#ad-p').checked }); msg('Nota guardada.', '#ad-nm'); }, '#ad-nm');
  acc('#ad-d', async () => { const correo = $('#ad-c').value.trim(); if (correo.toLowerCase() !== f.correo.toLowerCase()) return msg('Ese no es su correo.', '#ad-dm'); if (!await pide('lp_admin_borra', { cual: id, correo })) return msg('No se ha borrado.', '#ad-dm'); await inicio(); msg('Familia borrada.'); }, '#ad-dm');
}

// En un dispositivo de la familia, los niños no entran sin el código de adultos. Es una barrera más, no el permiso
if (app) {
  const v = await N.vuelta().catch(() => null);
  if (!(v && v.mia && !v.error) && window.LPPadres.hayCodigo() && !await window.LPPadres.pedir('Vas a abrir el panel de administración.')) location.replace('./');
  else await empieza().catch(e => puerta(errorTexto(e)));
}
