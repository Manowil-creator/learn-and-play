// Zona de familias (v3.26): la semana de cada niño en un vistazo y el tiempo de juego. Todo local: no sale nada del dispositivo.
import { localDay, diario, diasDe, tiempoFs, limiteFs, LIMITES, primero, EN_LINEA, enLinea, limpiaNombre } from './progress.js';
import { conCodigo, LARGO } from './cerrojo.js';
import { learnState, temaDe } from './subjects.js';
import { sesiones } from './sesion.js';
import { resumenLectura } from './lectura.js';
import { resumenMente } from './mente.js';
import { aprendidosDesde, enMarcha } from './dominio.js';
import { idGuia } from './guias/index.js';
import { casaDe } from './guias/casa.js';
import { interpreta, FRASES } from './ritmo.js';
import { icon } from './art.js';

export const SUBJ = [['ingles', 'ingles', 'Inglés'], ['maths', 'mates', 'Mates'], ['lengua', 'lengua', 'Lengua'], ['natura', 'natura', 'Naturaleza'], ['sociales', 'sociales', 'Sociales']];
const MATERIA = Object.fromEntries(SUBJ.map(([id, , n]) => [id, n]));
const min = n => `${n} ${n === 1 ? 'minuto' : 'minutos'}`, suma = (l, f) => l.reduce((s, x) => s + f(x), 0);
const CUESTA = 2; // un fallo suelto no es una dificultad: hacen falta dos señales

// Temas que cuestan, del que más al que menos: { mat, id, que, idea }. Señales: preguntas falladas que aún no ha recordado y temas que lleva flojos
export function leCuesta(L, menos = new Set()) {
  const n = new Map(), pon = (mat, id, v) => { if (casaDe(mat, id) && !menos.has(mat + id)) n.set(`${mat}:${id}`, (n.get(`${mat}:${id}`) || 0) + v); };
  for (const [mat] of SUBJ) {
    const enRepaso = new Set();
    for (const q of L.rep[mat] || []) { const id = idGuia(mat, q); pon(mat, id, 1); enRepaso.add(id); }
    for (const x of L.miss[mat] || []) { const id = idGuia(mat, { tema: temaDe(mat, x) }); if (!enRepaso.has(id)) pon(mat, id, 1); } // lo apuntado antes de guardar las preguntas enteras
    for (const t of enMarcha(L.dom, mat)) if (t.flojo) pon(mat, t.id, 2);
  }
  return [...n].filter(([, v]) => v >= CUESTA).sort((a, b) => b[1] - a[1]).map(([k]) => { const [mat, id] = k.split(':'); return { mat, id, ...casaDe(mat, id) }; });
}

// Los últimos siete días, contando hoy
export function semanaDe(p) {
  const dias = [...Array(7)].map((_, i) => localDay(i - 6)), L = learnState(p), D = diario(p), suyos = dias.map(d => D[d] || {});
  const sinRepetir = l => l.filter((x, i) => l.findIndex(y => y.mat === x.mat && y.id === x.id) === i);
  const aprendidos = sinRepetir(SUBJ.flatMap(([mat]) => aprendidosDesde(L.dom, mat, dias[0]).map(x => ({ mat, id: x.id, ...casaDe(mat, x.id) }))));
  const cuesta = leCuesta(L, new Set(aprendidos.map(x => x.mat + x.id)));
  const casi = SUBJ.flatMap(([mat]) => enMarcha(L.dom, mat).filter(t => t.avance >= 50 && !cuesta.some(c => c.mat === mat && c.id === t.id)).map(t => ({ mat, ...t, ...casaDe(mat, t.id) }))).sort((a, b) => b.avance - a.avance)[0] || null;
  const misiones = Math.max(suma(suyos, x => x.mision || 0), p.lastSessionDay >= dias[0] ? 1 : 0);
  return {
    desde: dias[0], dias: diasDe(p).filter(d => d >= dias[0]).length, lecciones: suma(dias, d => L.hist[d] || 0), misiones, fs: Math.round(suma(suyos, x => x.fs || 0)), robot: suma(suyos, x => x.programar || 0), tienda: suma(suyos, x => x.dinero || 0), enigmas: suma(suyos, x => x.enigmas || 0), internet: suma(suyos, x => x.internet || 0), inventos: suma(suyos, x => x.inventos || 0), musica: suma(suyos, x => x.musica || 0),
    materias: Object.fromEntries(SUBJ.map(([m]) => [m, suma(suyos, x => x[m] || 0)])), aprendidos, cuesta, casi,
    parcial: p.desde > dias[0] && diasDe(p).some(d => d < p.desde) ? p.desde : '', // actualizó hace menos de una semana: faltan los minutos de antes
  };
}

const fecha = d => { const [a, m, x] = d.split('-').map(Number); return new Date(a, m - 1, x).toLocaleDateString('es-ES', { day: 'numeric', month: 'long' }); };
export const lista = l => `<ul>${l.map(x => `<li>${x.que[0].toUpperCase() + x.que.slice(1)}${/ingl[eé]s/i.test(x.que) ? '' : ` <small>${MATERIA[x.mat]}</small>`}</li>`).join('')}</ul>`;
const VISTOS = 3;
const y = l => l.join(', ').replace(/, ([^,]*)$/, ' y $1');
// A qué ritmo responde: una frase con lo que significa, las materias que se salen de su ritmo y los temas que acierta despacio
export function ritmoHtml(p) {
  const r = interpreta(p);
  if (r.faltan) return `<p>Aún es pronto para saberlo: ${r.faltan === 1 ? 'falta 1 respuesta' : `faltan ${r.faltan} respuestas`}.</p>`;
  const de = k => r.materias.filter(x => x.ritmo === k).map(x => MATERIA[x.mat]), rap = de('rapido'), len = de('lento'), temas = r.despacio.map(x => casaDe(x.mat, x.id)).filter(Boolean).slice(0, VISTOS).map(c => c.que);
  const difieren = [rap.length && `más rápido en ${y(rap)}`, len.length && `más despacio en ${y(len)}`].filter(Boolean);
  return `<p><b>${{ rapido: 'Rápido', normal: 'A buen ritmo', lento: 'Con calma' }[r.ritmo]}.</b> ${FRASES[r.ritmo][r.acierto]}</p>${difieren.length ? `<p>Comparado con su propio ritmo, va ${y(difieren)}.</p>` : ''}${temas.length ? `<p>Acierta, pero aún despacio: ${temas.join('; ')}. Con un poco más de práctica le saldrá solo.</p>` : ''}<p class="hint">Es orientativo. No cambia sus estrellas ni su nivel, y no ve ningún reloj.</p>`;
}
// La sesión diaria: cuántas, cuánto duran y si los ejercicios le van a su medida (se busca que acierte a la primera 8 de cada 10)
export function sesionHtml(p, desde) {
  const l = Object.entries(sesiones(p)).filter(([d]) => d >= desde).map(x => x[1]), n = suma(l, x => x.n); if (!l.length) return '';
  const pct = Math.round(100 * suma(l, x => x.b) / n), min = Math.max(1, Math.round(suma(l, x => x.t) / l.length / 60));
  const como = n < 10 ? 'Con unos días más se verá si van a su medida.' : pct < 65 ? 'Le están costando: la app le pondrá otros más fáciles.' : pct > 92 ? 'Le resultan fáciles: la app irá subiendo.' : 'Van a su medida: cuestan un poco, pero salen.';
  return `<p>${l.length === 1 ? 'Ha acabado una' : `Ha acabado ${l.length}`}, de ${min === 1 ? 'un minuto' : `unos ${min} minutos`}. En los ejercicios de Mates, Lengua y repaso acierta a la primera el <b>${pct} %</b>. ${como}</p>`;
}
// La lectura: textos, lo que entiende y su velocidad, comparada solo con la suya de antes
export function lecturaHtml(p, desde) {
  const r = resumenLectura(p, desde); if (!r) return '';
  const pct = r.de ? Math.round(100 * r.bien / r.de) : 0, cambio = r.antes && Math.abs(r.ppm - r.antes) >= 5 ? ` Al principio eran ${r.antes}.` : '';
  return `<p>Ha leído ${r.textos === 1 ? 'un texto' : `${r.textos} textos`} y ha acertado a la primera el <b>${pct} %</b> de sus preguntas.${r.ppm ? ` En silencio lee unas <b>${r.ppm} palabras por minuto</b>.${cambio}` : ''}</p><p class="hint">${pct < 60 ? 'Aún le cuesta entender lo que lee. En casa, leed un rato por turnos y pedidle que os cuente qué ha pasado.' : 'Entender importa más que correr. En casa, dejad que elija qué leer.'}</p>`;
}
// Memoria visual y lógica
export function menteHtml(p, desde) {
  const r = resumenMente(p, desde); if (!r) return '';
  const parte = (x, que) => x.n ? `${que}, <b>${x.bien} de ${x.n}</b>` : '', l = [parte(r.m, 'En memoria'), parte(r.l, 'en lógica')].filter(Boolean).join('; '), t = l[0].toUpperCase() + l.slice(1);
  return `<p>${t} a la primera. Ahora practica recordando ${r.cosas} cosas a la vez.</p><p class="hint">La dificultad sube y baja sola. En casa, jugad a tapar cosas de la mesa y adivinar cuál falta.</p>`;
}
// consejo: lo que se dice en «En casa» si no hay un tema concreto con el que ayudar
export function semanaHtml(p, nombre, consejo) {
  const s = semanaDe(p), n = s.lecciones + s.misiones, ayuda = s.dias ? s.cuesta[0] || s.casi || s.aprendidos[0] : null;
  const fila = (ic, t, cuerpo) => `<div class="sem-fila">${icon(ic)}<div><h4>${t}</h4>${cuerpo}</div></div>`;
  const nada = `<p>Aún no ha terminado de aprender un tema nuevo.${s.casi ? ` El que tiene más cerca: <b>${s.casi.que}</b>.` : ''}</p>`;
  return `<section class="semana-fam" aria-labelledby="sem-t"><h3 id="sem-t">La semana de ${nombre}</h3><p class="hint">Del ${fecha(s.desde)} al ${fecha(localDay())}</p>
    <div class="fam-grid"><div><b>${s.dias}</b><small>${s.dias === 1 ? 'día' : 'días'} de 7</small></div><div><b>${n}</b><small>${n === 1 ? 'lección o misión' : 'lecciones y misiones'}</small></div><div><b>${s.fs}</b><small>min de juego</small></div></div>
    ${s.parcial ? `<p class="hint">Los minutos y las misiones se cuentan desde el ${fecha(s.parcial)}.</p>` : ''}
    ${s.dias || s.aprendidos.length ? fila('check', 'Ha aprendido', s.aprendidos.length ? lista(s.aprendidos.slice(0, VISTOS)) + (s.aprendidos.length > VISTOS ? `<p class="hint">Y ${s.aprendidos.length - VISTOS} más.</p>` : '') : nada) : ''}
    ${s.cuesta.length ? fila('target', 'Le cuesta', lista(s.cuesta.slice(0, VISTOS))) : s.dias ? fila('target', 'Le cuesta', '<p>Por ahora, nada en especial.</p>') : ''}
    ${fila('home', 'En casa', ayuda ? `<p>${ayuda.idea}</p>${ayuda === s.cuesta[0] ? `<p class="hint">Para practicar ${ayuda.que}.</p>` : `<p class="hint">Para ${ayuda === s.casi ? 'acabar de aprender' : 'que no se le olvide'}: ${ayuda.que}.</p>`}` : `<p>${consejo}</p>`)}
    ${s.dias ? `<details data-d="semana"><summary>Más sobre su semana</summary>
    ${(x => x ? fila('hoy', 'Su sesión diaria', x) : '')(sesionHtml(p, s.desde))}
    ${(x => x ? fila('book', 'Leyendo', x) : '')(lecturaHtml(p, s.desde))}
    ${(x => x ? fila('brain', 'Memoria y lógica', x) : '')(menteHtml(p, s.desde))}
    ${s.dias ? fila('stopwatch', 'A qué ritmo responde', ritmoHtml(p)) : ''}
    ${s.robot ? fila('robot', 'Programando', `<p>Ha superado ${s.robot} ${s.robot === 1 ? 'nivel' : 'niveles'} del robot Tuerca. En casa, haced de robot por turnos: uno da las órdenes («dos pasos, gira a la derecha») y el otro las cumple al pie de la letra.</p>`) : ''}
    ${s.tienda ? fila('tienda', 'Con el dinero', `<p>Ha llevado su tienda ${s.tienda} ${s.tienda === 1 ? 'día' : 'días'} de juego. En casa, dejad que pague algo pequeño y cuente el cambio, o que compare dos precios en el supermercado.</p>`) : ''}
    ${s.enigmas ? fila('enigmas', 'Con los enigmas', `<p>Ha resuelto ${s.enigmas} ${s.enigmas === 1 ? 'enigma' : 'enigmas'}. En casa, pedidle que os cuente cómo lo ha pensado, o jugad a adivinar un objeto con preguntas de sí o no.</p>`) : ''}
    ${s.internet ? fila('escudo', 'Con la seguridad en internet', `<p>Ha superado ${s.internet} ${s.internet === 1 ? 'nivel' : 'niveles'}. En casa, acordad una palabra secreta de la familia para comprobar que sois vosotros, y que sepa que puede contaros cualquier cosa sin que le riñáis. Si tenéis un problema, el 017 de INCIBE es gratuito y confidencial.</p>`) : ''}
    ${s.inventos ? fila('toolbox', 'En el taller de inventos', `<p>Ha hecho funcionar ${s.inventos} ${s.inventos === 1 ? 'máquina' : 'máquinas'}. En casa, montad una con cajas, libros y una canica, y dejad que falle: cada fallo le dice qué cambiar. Con los enchufes, nunca.</p>`) : ''}
    ${s.musica ? fila('musica', 'Con la música', `<p>Ha superado ${s.musica} ${s.musica === 1 ? 'nivel o canción' : 'niveles o canciones'} de música. En casa, pedidle un concierto de una sola canción. Cinco minutos de flauta al día valen más que una hora el domingo, y si chilla, casi siempre es que sopla fuerte o que un dedo no tapa del todo.</p>`) : ''}</details>` : ''}</section>`;
}

// Un ajuste en una fila: qué es, cómo está ahora y «Cambiar»
export const filaAjuste = (ic, que, ahora, boton = 'Cambiar') => `<summary class="aj">${icon(ic)}<span class="aj-t"><small>${que}</small><b>${ahora}</b></span><span class="aj-c">${boton}</span></summary>`;
// Límite diario: lo que hay puesto, lo que ha jugado hoy y los botones para cambiarlo
// otros: cuántos jugadores más hay, para poder ponerles el mismo
export function limiteHtml(p, nombre, otros = 0) {
  const t = tiempoFs(p), hoy = Math.round(t.jugados), g = Math.ceil(t.guardados);
  return `<details id="limite" class="age-picker">${filaAjuste('stopwatch', 'Tiempo de juego al día', t.limite ? min(t.limite) : 'Sin límite')}
    <p>Hoy ha jugado ${min(hoy)}. Tiene ${min(g)} ${g === 1 ? 'ganado' : 'ganados'} por aprender${t.regalo ? ` y ${min(Math.ceil(t.regalo))} de regalo, que no cuentan para el límite` : ''}.</p>
    <div class="row limites" role="group" aria-label="Límite diario de juego">${LIMITES.map(n => `<button class="age ${n === t.limite ? 'selected' : ''}" data-limite="${n}" aria-pressed="${n === t.limite}"><strong>${n || 'Sin límite'}</strong>${n ? '<span>min</span>' : ''}</button>`).join('')}</div>
    ${otros ? '<p class="row"><button id="limite-todos" class="ghost">Poner el mismo a todos</button></p><p id="limite-msg" role="status" aria-live="polite"></p>' : ''}<p class="nota">Vale para todos los juegos, también Friends Stars. El tiempo se gana con la sesión, las lecciones y los talleres: más o menos, un minuto de juego por cada minuto de práctica con aciertos. Lo que no usa se guarda para otro día. Al acabarse, puede terminar la partida, con tres minutos como mucho.</p></details>`;
}
// Jugar antes de la sesión del día: lo decide la familia para cada jugador
export function primeroHtml(p, nombre, otros = 0) {
  const si = primero(p), op = [[0, 'Sí, puede jugar', 'Con el tiempo que tenga ganado'], [1, 'No, primero la sesión', 'Los juegos se abren al acabar la sesión de hoy']];
  return `<details id="primero" class="age-picker">${filaAjuste('hoy', 'Jugar antes de la sesión', si ? 'No, primero la sesión' : 'Sí, puede jugar')}
    <div class="linea-o" role="group" aria-label="¿Puede jugar ${nombre} antes de hacer su sesión?">${op.map(([v, t, q]) => `<button data-primero="${v}" aria-pressed="${!!v === si}"><b>${t}</b><small>${q}</small></button>`).join('')}</div>
    ${otros ? '<p class="row"><button id="primero-todos" class="ghost">Poner lo mismo a todos</button></p><p id="primero-msg" role="status" aria-live="polite"></p>' : ''}<p class="nota">La sesión son unos 15 minutos: inglés y, después, Mates o Lectura. Las lecciones y los talleres están siempre abiertos.</p></details>`;
}
// Código para entrar en este jugador: es opcional
export function codigoHtml(p, nombre) {
  const si = conCodigo(p);
  return `<details id="codigo-j" class="age-picker">${filaAjuste('lock', 'Código para entrar', si ? 'Con código' : 'Sin código')}
    <p>${si ? `Al elegir a ${nombre} en «¿Quién juega?» hay que poner su código. Si no os acordáis, escribid otro aquí.` : `Si queréis que nadie más entre en el sitio de ${nombre}, ponedle un código de ${LARGO} números.`}</p>
    <label for="codigo-n">${si ? 'Código nuevo' : 'Código'} de ${nombre}</label><div class="row alias-f"><input id="codigo-n" class="spell-input" type="text" inputmode="numeric" maxlength="${LARGO}" autocomplete="off"><button id="codigo-ok" class="ghost">${si ? 'Cambiar código' : 'Poner código'}</button></div>
    <p id="codigo-j-msg" role="status" aria-live="polite"></p>${si ? '<p class="row"><button id="codigo-no" class="ghost">Quitar el código</button></p>' : ''}
    <p class="nota">Que sea distinto del código de adultos, que también sirve para abrirlo. Se pide al cambiar de jugador, al abrir la app y tras un cuarto de hora sin usarla. Evita líos entre hermanos, pero no es una contraseña segura: no uséis la del móvil ni la del banco.</p></details>`;
}
export function ponPrimero(p, si) { if (si) p.primero = true; else delete p.primero; return primero(p); }
// Partidas en línea: quién las permite es un adulto, y los demás jugadores solo ven el alias
const LINEA = { no: ['No', 'Juega solo contra la máquina'], sala: ['Con código', 'Solo en salas privadas, con quien tenga el código'], todas: ['Todas', 'También en salas públicas, con gente que no conoce'] };
export function enLineaHtml(p, nombre) {
  const m = enLinea(p);
  return `<details id="en-linea" class="age-picker">${filaAjuste('globe', 'Partidas en línea', m === 'no' ? 'No permitidas' : m === 'sala' ? 'Con código' : 'Todas')}
    <label for="alias">Alias de ${nombre} para jugar en línea</label><div class="row alias-f"><input id="alias" class="spell-input" maxlength="14" autocomplete="off" value="${p.alias || limpiaNombre(p.nombre)}"><button id="alias-ok" class="ghost">Guardar alias</button></div>
    <p class="nota">Es lo que ven los demás en las partidas en línea de Friends Stars y de las motos. Mejor que no sea su nombre y apellidos. En las salas con código también ven el casco que haya diseñado en las motos, con su texto corto, y pueden jugárselo en una copa.</p>
    <p>¿Puede jugar por internet con otras personas?</p>
    <div class="linea-o" role="group" aria-label="Partidas en línea de ${nombre}">${EN_LINEA.map(k => `<button data-linea="${k}" aria-pressed="${k === m}"><b>${LINEA[k][0]}</b><small>${LINEA[k][1]}</small></button>`).join('')}</div>
    <p id="linea-msg" role="status" aria-live="polite"></p><p class="nota">Es el permiso de ${nombre}: cada jugador tiene el suyo. No hay chat en ninguno de los dos juegos.</p></details>`;
}
// Devuelve false si falta el alias: sin él no se puede jugar en línea
export function ponEnLinea(p, alias, modo = p.online) {
  const a = limpiaNombre(alias); if (!a && modo && modo !== 'no') return false;
  if (a) p.alias = a; else delete p.alias;
  if (EN_LINEA.includes(modo)) p.online = modo; return true;
}
export function ponLimite(p, n) { if (LIMITES.includes(n) && n) p.limiteFs = n; else delete p.limiteFs; return limiteFs(p); }
