// El buzón de la familia (v4.53): el informe de cada semana y los mensajes que llegan a la cuenta (supabase/buzon-familia.sql).
// El informe va dentro del progreso de cada jugador, así que funciona sin cuenta y, con ella, llega a todos los dispositivos:
// p.buzon = { s: { lunes: resumen de esa semana, de lunes a domingo }, v: { lunes: 1 si ya se ha leído } }
// La semana en curso se va apuntando y no se enseña hasta que acaba: así no se pierde aunque pasen semanas sin abrir la app.
import { localDay, diario, diasDe, perfiles, saveDe } from './progress.js';
import { learnState } from './subjects.js';
import { sesiones } from './sesion.js';
import { aprendidosDesde } from './dominio.js';
import { casaDe } from './guias/casa.js';
import { SUBJ, leCuesta, lista } from './familia.js';
import { mensajes } from './nube.js';
import { icon } from './art.js';

const GUARDA = 26, TEMAS = 12, VISTOS = 3, DIA = /^\d{4}-\d{2}-\d{2}$/, obj = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {};
const nat = (x, max) => Number.isFinite(x) && x > 0 ? Math.min(max, Math.round(x)) : 0, clave = x => `${x.mat}:${x.id}`;
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const fechaDe = d => { const [a, m, x] = d.split('-').map(Number); return new Date(a, m - 1, x); }, mas = (d, n) => localDay(n, fechaDe(d));
export const lunesDe = (d = localDay()) => mas(d, -((fechaDe(d).getDay() + 6) % 7));

// Lo guardado, limpio: también puede venir de una copia. d: los siete días · l lecciones y misiones · f minutos de Friends Stars · t minutos de sesión · b a la primera, de n · a aprendido · x le cuesta
export function informes(p) {
  const s = obj(obj(p.buzon).s), v = obj(obj(p.buzon).v), temas = (l, n) => (Array.isArray(l) ? l : []).filter(k => typeof k === 'string' && casaDe(...k.split(':'))).slice(0, n);
  return Object.fromEntries(Object.keys(s).filter(d => DIA.test(d) && lunesDe(d) === d && /^[01]{7}$/.test(obj(s[d]).d)).sort().slice(-GUARDA).map(d => {
    const x = s[d], n = nat(x.n, 999); return [d, { d: x.d, l: nat(x.l, 999), f: nat(x.f, 9999), t: nat(x.t, 9999), b: Math.min(n, nat(x.b, 999)), n, a: temas(x.a, TEMAS), x: temas(x.x, VISTOS), ...(v[d] ? { visto: 1 } : {}) }];
  }));
}
export function resumen(p, lunes) {
  const dias = [...Array(7)].map((_, i) => mas(lunes, i)), L = learnState(p), D = diario(p), S = sesiones(p), hechos = diasDe(p), suma = f => dias.reduce((s, d) => s + (f(d) || 0), 0);
  const a = [...new Set(SUBJ.flatMap(([mat]) => aprendidosDesde(L.dom, mat, lunes, dias[6]).filter(x => casaDe(mat, x.id)).map(x => clave({ mat, id: x.id }))))];
  return { d: dias.map(d => hechos.includes(d) ? 1 : 0).join(''), l: suma(d => L.hist[d]) + suma(d => obj(D[d]).mision), f: Math.round(suma(d => obj(D[d]).fs)), t: Math.round(suma(d => obj(S[d]).t) / 60), b: suma(d => obj(S[d]).b), n: suma(d => obj(S[d]).n), a: a.slice(0, TEMAS), x: leCuesta(L, new Set(a.map(k => k.replace(':', '')))).slice(0, VISTOS).map(clave) };
}
const dias = r => r.d.split('1').length - 1, puntos = r => dias(r) * 1000 + r.l;
// Apunta esta semana y la anterior. Lo que ya se guardó solo se cambia si ahora hay más: de una semana acabada, algún día puede haberse olvidado ya. Devuelve si ha cambiado p
export function apunta(p) {
  const I = informes(p), este = lunesDe(); let cambia = false;
  for (const lunes of [mas(este, -7), este]) {
    const r = resumen(p, lunes), antes = I[lunes]; if (!dias(r)) continue;
    if (antes && (puntos(r) < puntos(antes) || (puntos(r) === puntos(antes) && lunes !== este))) continue;
    const { visto, ...sin } = antes || {}; if (JSON.stringify(sin) === JSON.stringify(r)) continue;
    I[lunes] = { ...r, ...(visto ? { visto } : {}) }; cambia = true;
  }
  if (cambia) pon(p, I);
  return cambia;
}
function pon(p, I) { const l = Object.keys(I).sort().slice(-GUARDA); p.buzon = { s: {}, v: {} }; for (const d of l) { const { visto, ...r } = I[d]; p.buzon.s[d] = r; if (visto) p.buzon.v[d] = 1; } }
// Todos los jugadores del dispositivo, sin repetir el trabajo con los que no han cambiado
const hecho = new Map();
export function apuntaTodos() {
  for (const x of perfiles()) { if (!x.usado) continue; const k = localDay() + JSON.stringify(x.p); if (hecho.get(x.id) === k) continue; if (apunta(x.p)) saveDe(x.id, x.p); hecho.set(x.id, localDay() + JSON.stringify(x.p)); }
}

// Las semanas acabadas, de la más nueva a la más antigua: { lunes, nueva, l: [{ nombre, r }] }. r falta si ese jugador ya estaba y no practicó
export function cartas() {
  const este = lunesDe(), l = perfiles().filter(x => x.usado).map(x => ({ nombre: x.nombre, I: informes(x.p) })), semanas = [...new Set(l.flatMap(x => Object.keys(x.I)))].filter(d => d < este).sort().reverse();
  return semanas.map(lunes => ({ lunes, nueva: l.some(x => x.I[lunes] && !x.I[lunes].visto), l: l.filter(x => Object.keys(x.I).some(d => d <= lunes)).map(x => ({ nombre: x.nombre, r: x.I[lunes], antes: x.I[mas(lunes, -7)] })) }));
}
export function leida(lunes) { for (const x of perfiles()) { const I = informes(x.p); if (!x.usado || !I[lunes] || I[lunes].visto) continue; I[lunes].visto = 1; pon(x.p, I); saveDe(x.id, x.p); } }
export const sinLeer = () => cartas().filter(x => x.nueva).length + mensajes().filter(x => !x.leido).length;
export const punto = (n = sinLeer()) => n ? `<i class="punto" aria-label="${n} sin leer">${n}</i>` : '';

// ---- En pantalla ----
const larga = d => fechaDe(d).toLocaleDateString('es-ES', { day: 'numeric', month: 'long' });
export function titulo(lunes) { const fin = mas(lunes, 6), a = fechaDe(lunes), b = fechaDe(fin); return `Semana del ${a.getMonth() === b.getMonth() ? a.getDate() : larga(lunes)} al ${larga(fin)}`; }
const n = (x, uno, varios) => `${x} ${x === 1 ? uno : varios}`, tema = k => { const [mat, id] = k.split(':'); return { mat, id, ...casaDe(mat, id) }; };
function jugador({ nombre, r, antes }) {
  if (!r) return `<section class="bz-uno"><h4>${esc(nombre)}</h4><p>No practicó esta semana. Con un rato corto basta para volver a coger el ritmo.</p></section>`;
  const d = dias(r), dif = antes ? d - dias(antes) : 0, a = r.a.map(tema), x = r.x.map(tema), ayuda = x[0] || a[0];
  return `<section class="bz-uno"><h4>${esc(nombre)}</h4><p class="bz-dias" role="img" aria-label="Practicó ${n(d, 'día', 'días')} de 7">${[...'LMXJVSD'].map((l, i) => `<span class="${r.d[i] === '1' ? 'si' : ''}">${l}</span>`).join('')}</p>
    <p>Practicó <b>${n(d, 'día', 'días')}</b>${r.l ? `, con ${n(r.l, 'lección o misión', 'lecciones y misiones')}` : ''}.${dif ? ` La semana anterior, ${n(d - dif, 'día', 'días')}.` : ''}${r.n >= 10 ? ` En los ejercicios de su sesión acertó a la primera el <b>${Math.round(100 * r.b / r.n)} %</b>.` : ''}${r.f ? ` Jugó ${n(r.f, 'minuto', 'minutos')} a Friends Stars.` : ''}</p>
    ${a.length ? `<h5>Aprendió</h5>${lista(a.slice(0, VISTOS))}${a.length > VISTOS ? `<p class="hint">Y ${a.length - VISTOS} más.</p>` : ''}` : ''}${x.length ? `<h5>Le costó</h5>${lista(x)}` : ''}${ayuda ? `<h5>En casa</h5><p>${ayuda.idea}</p>` : ''}</section>`;
}
const nuevo = '<em class="bz-nuevo">Nuevo</em>';
export function buzonHtml(conCuenta) {
  const l = [...cartas().map(c => ({ dia: mas(c.lunes, 7), h: `<details class="bz" data-d="s${c.lunes}" data-semana="${c.lunes}"><summary>${icon('calendar')} <span><b>${titulo(c.lunes)}</b><small>${c.l.map(x => esc(x.nombre)).join(', ')}</small></span>${c.nueva ? nuevo : ''}</summary>${c.l.map(jugador).join('')}</details>` })),
    ...mensajes().map(m => ({ dia: localDay(0, new Date(m.creado)), h: `<details class="bz" data-d="m${esc(m.id)}" data-mensaje="${esc(m.id)}"><summary>${icon('buzon')} <span><b>${esc(m.titulo)}</b><small>Learn and Play · ${larga(localDay(0, new Date(m.creado)))}</small></span>${m.leido ? '' : nuevo}</summary><p class="bz-texto">${esc(m.texto)}</p><p class="row"><button class="ghost" data-borra="${esc(m.id)}">${icon('trash')} Borrar</button></p></details>` }))].sort((a, b) => a.dia < b.dia ? 1 : a.dia > b.dia ? -1 : 0);
  return `<section aria-labelledby="bz-t"><h3 id="bz-t">Buzón de la familia</h3><p class="hint">Cada lunes llega el informe de la semana anterior. Se guardan los de los últimos seis meses.</p>
    ${l.length ? l.map(x => x.h).join('') : `<p class="bz-vacio">${icon('buzon')} Aún no hay nada. El primer informe llegará el lunes, si esta semana practica alguien.</p>`}<p id="bz-msg" role="status" aria-live="polite"></p>
    ${conCuenta ? '' : '<p class="nota">Con la cuenta de familia, en Ajustes, lo veréis en todos los dispositivos.</p>'}</section>`;
}
