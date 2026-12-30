// Panel de administración (v4.54, por partes desde la v4.55), solo para quien está en la tabla lp_admins. Esta página es pública y no guarda ningún secreto:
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
const LINEA = { no: 'No permitidas', sala: 'Solo con código', todas: 'Todas' };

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
// Lo que pasa se escribe junto al botón y también en #ad-di, que no se quita nunca de la página, para que lo diga el lector de pantalla
const di = t => { const d = document.getElementById('ad-di'); if (d) d.textContent = t; };
const msg = (t, s = '#ad-msg') => { const m = $(s); if (m) m.textContent = t; di(t); };
// Un botón que espera, sin poder tocarlo dos veces
const acc = (s, f, donde) => { const b = $(s); if (b) b.onclick = async () => { b.disabled = true; msg('Un momento…', donde); try { await f(b); } catch (e) { msg(errorTexto(e), donde); } if (b.isConnected) b.disabled = false; }; };
const pon = (titulo, h) => { document.title = `${titulo} — Administración`; app.innerHTML = h; window.scrollTo(0, 0); (app.querySelector('h1') || app).focus({ preventScroll: true }); };
const barra = cual => `<header class="tope"><nav aria-label="Administración">${[['resumen', 'Resumen'], ['familias', 'Familias']].map(([id, t]) => `<a href="#${id}"${id === cual ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav><a class="app" href="./">Ir a la app</a></header>`;

// ---- Entrar ----
function puerta(texto, correo) {
  dentro = false;
  pon('Entrar', `<div class="tope"><h1 tabindex="-1">Administración</h1><a class="app" href="./">Ir a la app</a></div><div class="caja"><p>${esc(texto)}</p>${correo ? `<p class="gris">Has entrado con ${esc(correo)}.</p>` : ''}<div class="fila"><button id="ad-g" class="si">${correo ? 'Entrar con otra cuenta de Google' : 'Entrar con Google'}</button>${correo ? '<button id="ad-r">Reintentar</button>' : ''}</div><p id="ad-msg" class="dicho"></p></div>`);
  acc('#ad-g', async () => { if (correo) await N.cierra(); await N.conGoogle(); }); acc('#ad-r', empieza);
}
async function empieza() {
  const s = N.sesion(); if (!s) return puerta('Entra con la cuenta de Google que administra la app.');
  let soy; try { soy = await pide('lp_admin_soy'); } catch (e) { return puerta(errorTexto(e), s.correo); }
  if (soy !== true) return puerta('Esta cuenta no tiene permiso de administración.', s.correo);
  dentro = true; await abre();
}

// ---- Dónde estamos: va en la dirección, para que el gesto de volver del móvil lleve a la pantalla anterior ----
let dentro = false, paso = 0, vengo = '', aviso = '';
export const rutaDe = h => { const m = /^#familia=([0-9a-f-]{36})$/i.exec(h); return m ? { que: 'familia', id: m[1] } : { que: h === '#familias' ? 'familias' : 'resumen' }; };
async function abre() {
  if (!dentro) return; const yo = ++paso, r = rutaDe(location.hash), sigo = () => yo === paso; di('Un momento…');
  try { await (r.que === 'familia' ? familia(r.id, sigo) : r.que === 'familias' ? familias(sigo) : resumen(sigo)); if (sigo()) { const t = aviso; aviso = ''; if (t) msg(t); else if (r.que !== 'familias') di(''); } }
  catch (e) { if (!sigo()) return; pon('No se ha podido', `${barra('')}<h1 tabindex="-1">No se ha podido abrir</h1><p id="ad-msg" class="dicho"></p><button id="ad-r" class="si">Reintentar</button>`); msg(errorTexto(e)); acc('#ad-r', abre); }
}

// ---- Resumen y lista ----
const vista = { busca: '', filtro: '', orden: 'uso' }; // se conserva al volver de una familia
export function columnasHtml(dias) {
  const l = (Array.isArray(dias) ? dias : []).map(x => ({ d: String(x.d), n: num(x.n) })), max = Math.max(1, ...l.map(x => x.n)), tope = Math.max(0, l.findIndex(x => x.n === max));
  const ult = l.at(-1), dicho = l.length ? `Últimos ${l.length} días. El día con más, ${dia(l[tope].d)}: ${n(l[tope].n, 'jugador', 'jugadores')}. El último, ${dia(ult.d)}: ${n(ult.n, 'jugador', 'jugadores')}. Todos los días están en la tabla de debajo.` : 'Sin datos';
  return `<div role="img" aria-label="${esc(dicho)}"><div class="cols">${l.map((x, i) => `<div class="col"><span>${esc(dia(x.d))}: ${n(x.n, 'jugador', 'jugadores')}</span>${x.n && (i === tope || i === l.length - 1) ? `<b>${x.n}</b>` : ''}<i style="height:${Math.round(100 * x.n / max)}px"></i></div>`).join('')}</div>
    <div class="eje">${l.map(x => `<small>${num(x.d.slice(8))}</small>`).join('')}</div></div>
    <details><summary>Ver en tabla</summary><table><tr><th scope="col">Día</th><th scope="col">Jugadores</th></tr>${l.map(x => `<tr><td>${esc(dia(x.d))}</td><td>${x.n}</td></tr>`).join('')}</table></details>`;
}
async function resumen(sigo) {
  const [r, av] = await Promise.all([pide('lp_admin_resumen'), pide('lp_admin_familias', { busca: '', filtro: 'avisos', orden: 'uso', salta: 0 })]); if (!sigo()) return;
  const cifra = (v, t, mas = '') => `<li><b>${num(v)}</b> ${t}${mas ? ` <small>${mas}</small>` : ''}</li>`, cursos = r.cursos || {}, ojo = (f, v, t) => num(v) ? `<li><a href="#familias" data-ve="${f}"><b>${num(v)}</b> <span>${t}</span></a></li>` : '';
  pon('Resumen', `${barra('resumen')}<h1 tabindex="-1">Resumen</h1><p id="ad-msg" class="dicho"></p>
    <section aria-labelledby="ad-h1"><h2 id="ad-h1">Necesitan tu atención</h2>${num(r.pendientes) + num(av.total) ? `<ul class="ojo">${ojo('pendiente', r.pendientes, num(r.pendientes) === 1 ? 'familia pendiente de resolver' : 'familias pendientes de resolver')}${ojo('avisos', av.total, num(av.total) === 1 ? 'familia con avisos' : 'familias con avisos')}</ul>` : '<p class="caja">Nada por ahora: no hay familias pendientes ni con avisos.</p>'}</section>
    <section aria-labelledby="ad-h2"><h2 id="ad-h2">Uso de la app</h2><ul class="cifras">${cifra(r.familias, num(r.familias) === 1 ? 'familia' : 'familias', `${n(r.nuevas, 'nueva', 'nuevas')} en 30 días`)}${cifra(r.activas, num(r.activas) === 1 ? 'familia activa' : 'familias activas', 'en los últimos 7 días')}${cifra(r.jugadores, num(r.jugadores) === 1 ? 'jugador' : 'jugadores', `${n(r.jugadores_activos, 'activo', 'activos')} en 7 días`)}${cifra(r.minutos, 'minutos', 'entre todos, en 7 días')}</ul>
    <div class="caja"><h3>Jugadores que practican cada día</h3>${columnasHtml(r.dias)}</div>
    <details><summary>Jugadores por curso</summary><table><tr><th scope="col">Curso</th><th scope="col">Jugadores</th></tr>${['1', '2', '3', '4', '5', '6', ''].filter(c => c || cursos[c]).map(c => `<tr><td>${c ? c + '.º' : 'Sin curso'}</td><td>${num(cursos[c])}</td></tr>`).join('')}</table></details>
    <p class="gris">Solo cuentan las familias con cuenta. Quien usa la app sin cuenta no aparece aquí. La base de datos ocupa ${num(r.megas)} MB.</p></section>`);
  app.querySelectorAll('[data-ve]').forEach(a => { a.onclick = () => { vista.filtro = a.dataset.ve; vista.busca = ''; }; });
}
async function familias(sigo) {
  pon('Familias', `${barra('familias')}<h1 tabindex="-1">Familias</h1><div role="search">
    <label for="ad-b">Buscar por correo</label><input id="ad-b" type="search" inputmode="email" autocomplete="off" autocapitalize="off" value="${esc(vista.busca)}">
    <div class="filtros" role="group" aria-label="Qué familias se ven">${[['', 'Todas'], ['pendiente', 'Pendientes'], ['avisos', 'Con avisos']].map(([f, t]) => `<button data-filtro="${f}" aria-pressed="${f === vista.filtro}">${t}</button>`).join('')}</div>
    <div class="orden"><label for="ad-o">Ordenar por</label><select id="ad-o"><option value="uso">Último uso</option><option value="nuevas">Más nuevas</option><option value="correo">Correo</option></select></div></div>
    <p id="ad-msg" class="dicho"></p><ul class="familias" id="ad-l"></ul><p id="ad-mas"></p>`);
  $('#ad-o').value = vista.orden;
  let t; $('#ad-b').oninput = e => { vista.busca = e.target.value; clearTimeout(t); t = setTimeout(lista, 300); };
  app.querySelectorAll('[data-filtro]').forEach(b => { b.onclick = () => { vista.filtro = b.dataset.filtro; app.querySelectorAll('[data-filtro]').forEach(x => x.setAttribute('aria-pressed', x === b)); lista(); }; });
  $('#ad-o').onchange = e => { vista.orden = e.target.value; lista(); };
  await lista(); const a = sigo() && vengo && $(`[data-f="${vengo}"]`); vengo = ''; if (a) a.focus();
}
export const filaHtml = f => `<li><a data-f="${esc(f.id)}" href="#familia=${esc(f.id)}"><b>${esc(f.correo)}</b><span>${n(f.jugadores, 'jugador', 'jugadores')} · última práctica: ${esc(dia(f.ultimo))}</span>${f.pendiente || (f.avisos || []).length ? `<span>${f.pendiente ? '<span class="marca">Pendiente</span> ' : ''}${(f.avisos || []).filter(a => Object.hasOwn(AVISOS, a)).map(a => `<span class="marca">${AVISOS[a]}</span>`).join(' ')}</span>` : ''}</a></li>`;
let turno = 0;
async function lista(salta = 0) {
  salta = num(salta); const yo = ++turno, ul = $('#ad-l'); if (!ul) return;
  try {
    const r = await pide('lp_admin_familias', { ...vista, salta }); if (yo !== turno || !ul.isConnected) return; // ya se ha pedido otra cosa
    const h = r.familias.map(filaHtml).join(''), antes = salta ? ul.children.length : 0; if (salta) ul.insertAdjacentHTML('beforeend', h); else ul.innerHTML = h;
    const van = ul.children.length, quedan = van < r.total;
    msg(!r.total ? 'No hay ninguna familia así.' : quedan ? `${n(r.total, 'familia', 'familias')}. Se ven ${van}.` : n(r.total, 'familia', 'familias'));
    $('#ad-mas').innerHTML = quedan ? '<button id="ad-m">Ver más</button>' : ''; if (quedan) $('#ad-m').onclick = () => lista(van);
    if (antes && ul.children[antes]) ul.children[antes].firstElementChild.focus(); // el botón ha cambiado: se sigue por la primera nueva
  } catch (e) { if (yo === turno) msg(errorTexto(e)); }
}

// ---- Una familia ----
const quien = j => j.nombre || j.alias || 'Sin nombre';
export function jugadorHtml(j, i) {
  let s = null, p = sanitize({}); try { p = sanitize(j.p); s = semanaDe(p); } catch { s = null; } // si sus datos están mal, el resto de la familia se ve igual
  const hechos = new Set((Array.isArray(p.dias) ? p.dias : []).filter(d => typeof d === 'string')), semana = [...Array(7)].map((_, k) => localDay(k - 6)), ultimo = [...hechos].filter(d => /^\d{4}-\d{2}-\d{2}$/.test(d) && d <= localDay()).sort().at(-1);
  const temas = l => l.length ? `<ul class="simple">${l.slice(0, 5).map(x => `<li>${esc(x.que)}</li>`).join('')}</ul>${l.length > 5 ? `<p class="gris">Y ${l.length - 5} más.</p>` : ''}` : '<p>Nada esta semana.</p>', lim = limiteFs(p), linea = enLinea(p);
  return `<section class="caja" data-j="${i}"><h2>${esc(quien(j))}</h2><p>${/^[1-6]$/.test(j.curso) ? j.curso + '.º' : 'Sin curso'} · ${n(p.stars, 'estrella', 'estrellas')}</p><p class="gris">Última práctica: ${esc(dia(ultimo))}. Guardado: ${esc(dia(j.guardado))}.</p>
    <h3>Su semana</h3>
    <div class="dias" role="img" aria-label="Ha practicado ${n(semana.filter(d => hechos.has(d)).length, 'día', 'días')} de los últimos 7">${semana.map(d => `<i class="${hechos.has(d) ? 'si' : ''}">${'DLMXJVS'[new Date(d + 'T12:00').getDay()]}</i>`).join('')}</div>
    ${s ? `<p>En 7 días: ${n(s.lecciones + s.misiones, 'lección o misión', 'lecciones y misiones')} y ${n(s.fs, 'minuto', 'minutos')} de Friends Stars.</p><div class="dos"><div><h4>Ha aprendido</h4>${temas(s.aprendidos)}</div><div><h4>Le cuesta</h4>${temas(s.cuesta)}</div></div>` : '<p>No se puede leer su semana: sus datos tienen algo raro.</p>'}
    ${num(j.bytes) > 400000 ? `<p class="marca">${AVISOS.llena}: ${num(j.bytes / 1000)} de 450 KB</p>` : ''}
    <h3>Sus ajustes</h3><dl><div><dt>Friends Stars al día</dt><dd>${lim ? lim + ' minutos' : 'Sin límite'}</dd></div><div><dt>Partidas en línea</dt><dd>${LINEA[linea] || LINEA.no}</dd></div><div><dt>Alias en línea</dt><dd>${esc(j.alias) || 'Sin alias'}</dd></div></dl>
    <details><summary>Cambiar sus ajustes</summary><p class="gris">Les llega al abrir la app con internet, y se les avisa en su buzón.</p><div class="dos">
      <div><label for="n${i}">Nombre</label><input id="n${i}" data-k="nombre" maxlength="14" autocomplete="off" value="${esc(j.nombre)}"></div>
      <div><label for="a${i}">Alias en línea</label><input id="a${i}" data-k="alias" maxlength="14" autocomplete="off" value="${esc(j.alias)}"></div>
      <div><label for="c${i}">Curso</label><select id="c${i}" data-k="curso">${/^[1-6]$/.test(j.curso) ? '' : '<option value="">Sin curso</option>'}${[1, 2, 3, 4, 5, 6].map(c => `<option ${String(c) === j.curso ? 'selected' : ''} value="${c}">${c}.º</option>`).join('')}</select></div>
      <div><label for="l${i}">Friends Stars al día</label><select id="l${i}" data-k="limiteFs">${LIMITES.map(x => `<option ${x === (lim || 0) ? 'selected' : ''} value="${x}">${x ? x + ' minutos' : 'Sin límite'}</option>`).join('')}</select></div></div>
      ${linea === 'no' ? '<p>Partidas en línea: no permitidas. Solo la familia puede permitirlas.</p>' : `<label class="check"><input type="checkbox" data-k="online"> Quitar las partidas en línea (ahora: ${LINEA[linea].toLowerCase()})</label>`}
      <p class="fila"><button class="si" data-guarda="${i}">Guardar los ajustes de ${esc(quien(j))}</button></p></details><p class="dicho" data-m="${i}"></p></section>`;
}
// Solo lo que se ha tocado
export function cambiosDe(campos) {
  const o = {}; for (const c of campos) { const v = c.type === 'checkbox' ? c.checked : c.value.trim(), antes = c.type === 'checkbox' ? false : c.dataset.antes; if (v === antes || v === '') continue; o[c.dataset.k] = c.dataset.k === 'online' ? 'no' : c.dataset.k === 'limiteFs' ? +v : v; }
  return o;
}
let parte = 'ninos'; const borrador = new Map(); // lo escrito y sin enviar no se pierde al cambiar de pantalla
const PARTES = [['ninos', 'Niños'], ['escribir', 'Escribir'], ['notas', 'Notas'], ['cuenta', 'Cuenta']];
async function familia(id, sigo) {
  const f = await pide('lp_admin_familia', { cual: id }); if (!sigo()) return; if (vengo !== id) parte = 'ninos'; vengo = id;
  const b = borrador.get(id) || {}, hecho = async t => { aviso = t; await abre(); }, panel = (p, h) => `<div role="tabpanel" id="p-${p}" aria-labelledby="t-${p}" ${p === parte ? '' : 'hidden'}>${h}</div>`, dato = (t, v) => `<div><dt>${t}</dt><dd>${v}</dd></div>`;
  pon(f.correo, `${barra('')}<a class="atras" href="#familias"><span aria-hidden="true">◀</span> Todas las familias</a><h1 tabindex="-1" class="correo">${esc(f.correo)}</h1>
    ${f.pendiente ? '<p><span class="marca">Pendiente</span></p>' : ''}<p id="ad-msg" class="dicho"></p>
    <div class="partes" role="tablist" aria-label="Partes de esta familia">${PARTES.map(([p, t]) => `<button role="tab" id="t-${p}" data-p="${p}" aria-controls="p-${p}" aria-selected="${p === parte}" tabindex="${p === parte ? 0 : -1}">${t}</button>`).join('')}</div>
    ${panel('ninos', f.jugadores.length ? f.jugadores.map(jugadorHtml).join('') : '<div class="caja"><p>Aún no ha guardado ningún jugador. Puede que haya entrado sin tocar «Usar esta cuenta» en Familia, Ajustes.</p></div>')}
    ${panel('escribir', `<div class="caja"><h2>Escribir a la familia</h2>${f.buzon ? `<p class="gris">Lo verán en su buzón, dentro de Familia.</p><label for="ad-t">Título</label><input id="ad-t" maxlength="80" value="${esc(b.t)}"><label for="ad-x">Mensaje</label><textarea id="ad-x" maxlength="2000">${esc(b.x)}</textarea><p class="fila"><button id="ad-e" class="si">Enviar mensaje</button></p><p id="ad-em" class="dicho"></p>` : '<p>El buzón de familia aún no está instalado: falta ejecutar buzon-familia.sql en Supabase.</p>'}</div>`)}
    ${panel('notas', `<div class="caja"><h2>Tus notas</h2><p class="gris">Solo las ves tú. No apuntes datos de salud ni nada que no haga falta para ayudarles.</p><label for="ad-n">Nota</label><textarea id="ad-n" maxlength="1000">${esc(b.n ?? f.nota)}</textarea><label class="check"><input id="ad-p" type="checkbox" ${b.p ?? f.pendiente ? 'checked' : ''}> Pendiente de resolver</label><p class="fila"><button id="ad-ng" class="si">Guardar nota</button></p><p id="ad-nm" class="dicho"></p></div>`)}
    ${panel('cuenta', `<div class="caja"><h2>Su cuenta</h2><dl>${dato('Alta', esc(dia(f.creada)))}${dato('Última entrada', esc(dia(f.entrada)))}${dato('Jugadores', num(f.jugadores.length))}${f.admin ? dato('Permiso', 'Administra la app') : ''}</dl></div>
    <div class="caja"><h2>Lo que has hecho aquí</h2>${f.registro.length ? `<ul class="simple">${f.registro.map(x => `<li>${esc(dia(x.d))}. ${Object.hasOwn(ACCIONES, x.a) ? ACCIONES[x.a] : esc(x.a)}: ${esc(x.t)}</li>`).join('')}</ul>` : '<p>Todavía nada.</p>'}</div>
    ${f.admin ? '' : `<details><summary>Borrar esta familia</summary><p>Hazlo solo si te lo piden. Borra su cuenta y todo lo guardado en internet, y no se puede deshacer. Lo que tengan en sus dispositivos se queda.</p><label for="ad-c">Escribe su correo para confirmarlo</label><input id="ad-c" autocomplete="off" autocapitalize="off"><p class="fila"><button id="ad-d" class="peligro">Borrar para siempre</button></p><p id="ad-dm" class="dicho"></p></details>`}`)}`);
  const tabs = [...app.querySelectorAll('[role=tab]')], ve = (t, foco) => { parte = t.dataset.p; msg(''); tabs.forEach(x => { const si = x === t; x.setAttribute('aria-selected', si); x.tabIndex = si ? 0 : -1; $('#p-' + x.dataset.p).hidden = !si; }); if (foco) t.focus(); };
  tabs.forEach((t, i) => { t.onclick = () => ve(t); t.onkeydown = e => { const k = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key]; if (k === undefined) return; e.preventDefault(); ve(tabs.at(k % tabs.length), true); }; });
  for (const [s, k] of [['#ad-t', 't'], ['#ad-x', 'x'], ['#ad-n', 'n'], ['#ad-p', 'p']]) { const c = $(s); if (c) c.oninput = () => borrador.set(id, { ...borrador.get(id), [k]: k === 'p' ? c.checked : c.value }); }
  const olvida = (...ks) => { const o = { ...borrador.get(id) }; ks.forEach(k => delete o[k]); borrador.set(id, o); };
  app.querySelectorAll('[data-k]').forEach(c => { c.dataset.antes = c.value.trim(); });
  f.jugadores.forEach((j, i) => acc(`[data-guarda="${i}"]`, async () => {
    const cambios = cambiosDe(app.querySelectorAll(`[data-j="${i}"] [data-k]`)); if (!Object.keys(cambios).length) return msg('No has cambiado nada.', `[data-m="${i}"]`);
    const r = await pide('lp_admin_ajusta', { cual: id, jugador: j.uid, version: j.v, cambios });
    await hecho({ bien: 'Ajustes guardados.', cambiado: 'La familia ha guardado algo mientras tanto. Estos son sus datos de ahora: repite el cambio.' }[r] || 'No había nada que cambiar.');
  }, `[data-m="${i}"]`));
  acc('#ad-e', async () => { const titulo = $('#ad-t').value.trim(), texto = $('#ad-x').value.trim(); if (!titulo || !texto) return msg('Escribe el título y el mensaje.', '#ad-em'); if (await pide('lp_admin_escribe', { cual: id, titulo, texto })) { olvida('t', 'x'); await hecho('Mensaje enviado.'); } else msg('No se ha podido enviar.', '#ad-em'); }, '#ad-em');
  acc('#ad-ng', async () => { await pide('lp_admin_nota', { cual: id, texto: $('#ad-n').value.trim(), pendiente: $('#ad-p').checked }); olvida('n', 'p'); await hecho('Nota guardada.'); }, '#ad-nm');
  acc('#ad-d', async () => { const correo = $('#ad-c').value.trim(); if (correo.toLowerCase() !== f.correo.toLowerCase()) return msg('Ese no es su correo.', '#ad-dm'); if (!await pide('lp_admin_borra', { cual: id, correo })) return msg('No se ha borrado.', '#ad-dm'); borrador.delete(id); aviso = 'Familia borrada.'; vengo = vista.busca = ''; history.replaceState(null, '', '#familias'); await abre(); }, '#ad-dm');
}

// En un dispositivo de la familia, los niños no entran sin el código de adultos. Es una barrera más, no el permiso
if (app) {
  addEventListener('hashchange', abre); document.addEventListener('touchstart', () => {}, { passive: true }); // en iPhone, tocar una columna enseña su dato
  const v = await N.vuelta().catch(() => null);
  if (!(v && v.mia && !v.error) && window.LPPadres.hayCodigo() && !await window.LPPadres.pedir('Vas a abrir el panel de administración.')) location.replace('./');
  else await empieza().catch(e => puerta(errorTexto(e)));
}
