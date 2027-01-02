// La cuenta de familia (v4.0): guarda el progreso de los jugadores en el mismo Supabase que Friends Stars y con la misma sesión.
// No se carga ni se conecta nada hasta que un adulto entra desde Familia. Cada jugador es una fila de lp_jugadores (supabase/cuenta-familia.sql).
// Suben el nombre de cada jugador, para reconocerlo en todos los dispositivos (v4.39), y su alias. No suben los textos del taller.
import { PERFILES, perfiles, sanitize, limpiaNombre } from './progress.js';
import { fusion, igual } from './fusion.js';

import { SUPA } from './nube-datos.js';
export { SUPA };
const TABLA = 'lp_jugadores', CLAVE = 'lp-nube', SESION = 'fs_auth', IDA = 'lp-nube-ida', MAX = 450000, CADA = 25000;
const suf = id => id ? '-' + id : '', lee = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, obj = x => x && typeof x === 'object' && !Array.isArray(x) ? x : null;
// { si: activada, u: usuario, j: { perfil: { uid, v, ep } }, borrar: [uid], ultima }. ep: sube al cambiar el progreso por una copia, y entonces no se une: manda el mayor
const estado = () => { const e = obj(lee(CLAVE)) || {}; return { ...e, j: obj(e.j) || {}, borrar: Array.isArray(e.borrar) ? e.borrar : [] }; };
const guarda = e => localStorage.setItem(CLAVE, JSON.stringify(e));
const baseKey = uid => 'lp-nube-base-' + uid, envioKey = uid => baseKey(uid) + '-envio'; // envio: lo último que se mandó, por si se guardó pero no llegó la respuesta
const quitaBases = () => Object.keys(localStorage).filter(k => k.startsWith('lp-nube-base-')).forEach(k => localStorage.removeItem(k));
const nuevoUid = () => [...crypto.getRandomValues(new Uint8Array(12))].map(x => x.toString(16).padStart(2, '0')).join('');

// ---- Un jugador de este dispositivo, tal como viaja ----
const K = { p: 'learn-and-play-progress', curso: 'learn-and-play-curso', voz: 'lp-voz', fs: 'fs_save', pend: 'fs_pendiente', moto: 'learn-and-play-moto', coches: 'learn-and-play-coches' };
export function foto(id) {
  const s = suf(id), t = k => localStorage.getItem(K[k] + s), o = {}, p = sanitize(lee(K.p + s));
  if (limpiaNombre(p.nombre)) p.nombre = limpiaNombre(p.nombre); else delete p.nombre; if (obj(p.taller)) { p.taller = { ...p.taller }; delete p.taller.textos; }
  o.p = p; if (t('curso')) o.curso = t('curso'); if (t('voz')) o.voz = t('voz'); if (+t('pend') > 0) o.pend = +t('pend');
  const fs = obj(lee(K.fs + s)); if (fs) { delete fs.name; delete fs.timeOff; o.fs = fs; }
  const m = obj(lee(K.moto + s)); if (m) o.moto = m;
  const co = obj(lee(K.coches + s)); if (co) o.coches = co;
  return JSON.parse(JSON.stringify(o));
}
// Escribe lo unido y conserva lo que no viaja: los textos y el nombre y el reloj de Friends Stars
export function pon(id, o) {
  const s = suf(id), antes = obj(lee(K.p + s)) || {}, p = sanitize(o.p);
  p.nombre = limpiaNombre(p.nombre) || antes.nombre || p.alias; if (!p.nombre) delete p.nombre; // si la cuenta aún no tiene el nombre, se le reconoce por su alias
  if (obj(antes.taller) && antes.taller.textos) p.taller = { ...(obj(p.taller) || {}), textos: antes.taller.textos };
  p.listo = true;
  localStorage.setItem(K.p + s, JSON.stringify(p));
  if (/^[1-6]$/.test(o.curso)) localStorage.setItem(K.curso + s, o.curso);
  if (/^[013t]$/.test(o.voz)) localStorage.setItem(K.voz + s, o.voz);
  if (obj(o.fs)) { const f = obj(lee(K.fs + s)) || {}; localStorage.setItem(K.fs + s, JSON.stringify({ ...o.fs, ...(f.name ? { name: f.name } : {}), ...(f.timeOff ? { timeOff: f.timeOff } : {}), giftLast: Math.max(+o.fs.giftLast || 0, +f.giftLast || 0) })); }
  if (o.pend > 0) localStorage.setItem(K.pend + s, String(+o.pend)); else localStorage.removeItem(K.pend + s);
  if (obj(o.moto)) localStorage.setItem(K.moto + s, JSON.stringify(o.moto));
  if (obj(o.coches)) localStorage.setItem(K.coches + s, JSON.stringify(o.coches));
}
// Quita de este dispositivo todo lo de un jugador
export const vacia = id => { for (const k of Object.values(K)) localStorage.removeItem(k + suf(id)); for (const k of ['lp-pausa', 'lp-sesion-t']) localStorage.removeItem(k + suf(id)); localStorage.removeItem('lp-luces-' + id); };

// ---- Sesión ----
let sb = null, sbP = null;
export const usaCliente = c => { sb = c; }; // para las pruebas
const script = src => new Promise((si, no) => { const s = document.createElement('script'); s.src = src; s.onload = si; s.onerror = no; document.head.append(s); });
export function cliente() {
  if (sb) return Promise.resolve(sb);
  return sbP = sbP || (async () => {
    if (!window.supabase) await script(new URL('../friends-stars/vendor/supabase.js', import.meta.url).href);
    return sb = window.supabase.createClient(SUPA.url, SUPA.key, { realtime: { params: { eventsPerSecond: 20 } }, auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'pkce', storageKey: SESION } });
  })().catch(e => { sbP = null; throw e; });
}
// La cuenta que hay en este dispositivo, sin conectarse: también vale la que se abrió desde Friends Stars. La de invitado no cuenta
export const sesion = () => { const s = obj(lee(SESION)), u = s && obj(s.user); return u && !u.is_anonymous && u.email ? { id: u.id, correo: u.email } : null; };
export const activada = () => !!estado().si && !!sesion();
export const info = () => { const e = estado(); return { ultima: e.ultima || 0, error: e.error || '' }; };
export const destino = () => location.origin + location.pathname;
const ida = () => sessionStorage.setItem(IDA, String(Date.now())); // al volver de Google, Familia se abre sin pedir otra vez el código
export async function conGoogle() { if (navigator.onLine === false) throw new Error('network'); ida(); const c = await cliente(), { error } = await c.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: destino() } }); if (error) throw error; }
export async function conCorreo(email, password) { const c = await cliente(), { error } = await c.auth.signInWithPassword({ email, password }); if (error) throw error; }
// Devuelve true si ya ha entrado y false si falta confirmar el correo
export async function creaCuenta(email, password) {
  const c = await cliente(), { data, error } = await c.auth.signUp({ email, password, options: { emailRedirectTo: destino() } }); if (error) throw error;
  if (data.user && Array.isArray(data.user.identities) && !data.user.identities.length) throw new Error('already registered');
  return !!data.session;
}
export async function olvidada(email) { const c = await cliente(), { error } = await c.auth.resetPasswordForEmail(email, { redirectTo: destino() }); if (error) throw error; localStorage.setItem('lp-nube-clave', String(Date.now())); }
export async function ponClave(password) { const c = await cliente(), { error } = await c.auth.updateUser({ password }); if (error) throw error; localStorage.removeItem('lp-nube-clave'); }
export const pideClave = () => Date.now() - (+localStorage.getItem('lp-nube-clave') || 0) < 3600000;
// Al abrir la app: si se vuelve de Google o de un correo, termina de entrar. Devuelve null si no es el caso
export async function vuelta() {
  const q = new URLSearchParams(location.search + '&' + location.hash.replace(/^#/, ''));
  if (!q.get('code') && !q.get('error') && !q.get('error_code')) return null;
  const mia = Date.now() - (+sessionStorage.getItem(IDA) || 0) < 1200000; sessionStorage.removeItem(IDA);
  let error = q.get('error_description') || q.get('error') || '';
  if (!error) try { const c = await cliente(), r = await c.auth.getSession(); if (r.error) error = r.error.message; else if (!r.data.session) error = 'sin sesión'; } catch (e) { error = String(e && e.message || e); }
  history.replaceState(null, '', location.pathname);
  return { error, mia };
}
export async function cierra() { try { await (await cliente()).auth.signOut({ scope: 'local' }); } catch {} localStorage.removeItem(SESION); localStorage.removeItem(CLAVE); localStorage.removeItem(BUZON); localStorage.removeItem('lp-nube-correo'); quitaBases(); }
// ---- Mensajes del buzón (supabase/buzon-familia.sql). Se guarda una copia para verlos sin conexión ----
const BUZON = 'lp-nube-buzon', TB = 'lp_buzon', copia = l => localStorage.setItem(BUZON, JSON.stringify({ u: sesion().id, l }));
export function mensajes() {
  const b = obj(lee(BUZON)), s = sesion(); if (!activada() || !b || b.u !== s.id || !Array.isArray(b.l)) return [];
  return b.l.filter(m => obj(m) && typeof m.id === 'string' && typeof m.titulo === 'string' && typeof m.texto === 'string' && !Number.isNaN(Date.parse(m.creado)));
}
// Devuelve si ha cambiado algo. Si la tabla aún no está en el servidor, el buzón solo lleva los informes
export async function traeMensajes() {
  if (!activada()) return false; const c = await cliente(), { data, error } = await c.from(TB).select('id,titulo,texto,creado,leido').order('creado', { ascending: false }).limit(50);
  if (error) { if (/PGRST205|42P01/.test(error.code || '')) return false; throw error; }
  if (!activada() || igual(data || [], mensajes())) return false; copia(data || []); return true;
}
export async function mensajeLeido(id) {
  const leido = new Date().toISOString(); copia(mensajes().map(m => m.id === id ? { ...m, leido } : m));
  const c = await cliente(), { error } = await c.from(TB).update({ leido }).eq('id', id); if (error) throw error;
}
export async function borraMensaje(id) { const c = await cliente(), { error } = await c.from(TB).delete().eq('id', id); if (error) throw error; copia(mensajes().filter(m => m.id !== id)); }

// Antes de borrar la cuenta: baja lo último, para que aquí no falte nada. Si había otra sincronización en marcha, espera y la repite entera
export async function traeTodo() { if (enCurso) await enCurso; return sincroniza(); }
export async function esAdmin() { try { return (await (await cliente()).rpc('lp_admin_soy')).data === true; } catch { return false; } }
// Borra la cuenta y todo lo guardado en la nube. Lo de este dispositivo se queda
export async function borraCuenta() { const c = await cliente(), { error } = await c.rpc('lp_borrar_cuenta'); if (error) throw error; await cierra(); }

// ---- Jugadores ----
const usados = () => perfiles().filter(x => x.usado).map(x => x.id);
async function filas(campos) { const c = await cliente(), { data, error } = await c.from(TABLA).select(campos); if (error) throw error; return data || []; }
// Lo que hay a cada lado antes de juntarlos por primera vez en este dispositivo
export async function porJuntar() {
  const l = await filas('uid,v,ep,borrado,datos');
  return { nube: l.filter(x => !x.borrado && x.datos).map(x => ({ uid: x.uid, curso: x.datos.curso || '', stars: x.datos.p && x.datos.p.stars || 0, personaje: x.datos.p && x.datos.p.personaje || 'captain', alias: limpiaNombre(x.datos.p && x.datos.p.alias), nombre: limpiaNombre(x.datos.p && x.datos.p.nombre) })), aqui: usados() };
}
// Antes de la 4.0, Friends Stars guardaba en la nube la partida del primer jugador (tabla saves). La primera vez que se usa la cuenta se recupera, si va más adelantada
export async function traeFs() {
  try {
    const s = sesion(), c = await cliente(), { data } = await c.from('saves').select('data').eq('user_id', s.id), fs = obj(data && data[0] && data[0].data); if (!fs) return false;
    const aqui = obj(lee(K.fs)), { fs: mejor } = fusion(undefined, { p: {}, fs: aqui || undefined }, { p: {}, fs }); if (mejor !== fs) return false;
    delete fs.name; localStorage.setItem(K.fs, JSON.stringify({ ...fs, ...(aqui && aqui.timeOff ? { timeOff: aqui.timeOff } : {}), giftLast: Math.max(+fs.giftLast || 0, +(aqui && aqui.giftLast) || 0) })); return true;
  } catch { return false; } // si esa tabla no está, no pasa nada
}
export const CABEN = PERFILES.length;
// quien: { perfil: uid de la nube o '' si es otro jugador }. Dice si caben
export const caben = (quien, nube) => nube.length + Object.values(quien).filter(x => !x).length <= CABEN && new Set(Object.values(quien).filter(Boolean)).size === Object.values(quien).filter(Boolean).length;
export function junta(quien) {
  const s = sesion(); if (!s) throw new Error('sin sesión');
  quitaBases(); guarda({ si: 1, u: s.id, j: Object.fromEntries(Object.entries(quien).map(([id, uid]) => [id, { uid: uid || nuevoUid(), v: 0, ep: 0 }])), borrar: [] });
}
// Se ha abierto una copia: lo que diga manda sobre la nube y los demás dispositivos
export function reemplazado(id) { const e = estado(); if (!e.j[id]) return; e.j[id].ep++; guarda(e); }
// Se han borrado los datos de un jugador: también de la nube, en cuanto haya conexión
export function borrado(id) { const e = estado(); if (!e.j[id]) return; e.borrar.push(e.j[id].uid); localStorage.removeItem(baseKey(e.j[id].uid)); localStorage.removeItem(envioKey(e.j[id].uid)); delete e.j[id]; guarda(e); }

const LUEGO = Symbol('luego'); let enCurso = null;
const sucio = e => usados().some(id => !e.j[id] || !e.j[id].v || !igual(foto(id), lee(baseKey(e.j[id].uid)))) || e.borrar.length > 0;
// Sube y baja lo que haya cambiado. puede(): si ahora se puede escribir el progreso (no en mitad de un juego).
// Devuelve { cambia: si ha cambiado algo aquí, sobran: jugadores de la nube que no caben, buzon: si hay cambios en los mensajes }
export function sincroniza(puede = () => true) { return enCurso = enCurso || hazlo(puede).finally(() => { enCurso = null; }); }
async function hazlo(puede) {
  const s = sesion(); let e = estado(); if (!e.si || !s) return { cambia: false, sobran: 0 };
  if (e.u !== s.id) { localStorage.removeItem(CLAVE); quitaBases(); return { cambia: false, sobran: 0 }; } // en Friends Stars han entrado con otra cuenta: hay que decidir de nuevo quién es quién
  try {
    const c = await cliente(); let cambia = false, sobran = 0;
    const tabla = () => c.from(TABLA), bien = r => { if (r.error) throw r.error; return r.data; };
    for (const uid of e.borrar) { bien(await tabla().upsert({ user_id: s.id, uid, v: 1e6, borrado: true, datos: null })); const x = estado(); x.borrar = x.borrar.filter(y => y !== uid); guarda(x); }
    const nube = new Map((await filas('uid,v,ep,borrado')).map(x => [x.uid, x])), baja = async uid => (bien(await tabla().select('uid,v,ep,borrado,datos').eq('uid', uid)) || [])[0];
    const ahora = () => { if (!puede()) throw LUEGO; e = estado(); };
    // Los de aquí que aún no están en la cuenta y los de la cuenta que aún no están aquí
    ahora(); for (const id of usados()) if (!e.j[id]) e.j[id] = { uid: nuevoUid(), v: 0, ep: 0 }; guarda(e);
    for (const x of nube.values()) {
      if (x.borrado || Object.values(estado().j).some(y => y.uid === x.uid)) continue;
      const fila = await baja(x.uid); ahora(); const u = usados(), libre = PERFILES.find(id => !u.includes(id) && !e.j[id]);
      if (libre === undefined) { sobran++; continue; } if (!fila || !fila.datos) continue;
      vacia(libre); pon(libre, fila.datos); e.j[libre] = { uid: x.uid, v: fila.v, ep: fila.ep }; localStorage.setItem(baseKey(x.uid), JSON.stringify(fila.datos)); guarda(e); cambia = true;
    }
    for (const id of Object.keys(estado().j)) for (let intento = 0; intento < 4; intento++) {
      ahora(); const j = e.j[id]; if (!j) break;
      let fila = intento ? await baja(j.uid) : nube.get(j.uid), v = fila ? fila.v : 0;
      if (fila && fila.borrado) { ahora(); if (!e.j[id]) break; vacia(id); localStorage.removeItem(baseKey(j.uid)); delete e.j[id]; guarda(e); cambia = true; break; }
      if (fila && (fila.v !== j.v || fila.ep !== j.ep)) {
        if (!fila.datos) fila = await baja(j.uid);
        if (!fila || !fila.datos) continue;
        ahora(); if (!e.j[id]) break; // desde aquí hasta guardar, sin esperas: nada puede cambiar el progreso a la vez
        const aqui = foto(id), J = e.j[id], envio = lee(envioKey(J.uid)), base = envio && igual(envio, fila.datos) ? envio : lee(baseKey(J.uid)) || undefined, uno = J.ep > fila.ep ? aqui : J.ep < fila.ep ? fila.datos : fusion(base, aqui, fila.datos);
        if (!igual(uno, aqui)) { pon(id, uno); cambia = true; }
        localStorage.setItem(baseKey(J.uid), JSON.stringify(fila.datos)); J.v = v = fila.v; J.ep = Math.max(J.ep, fila.ep); guarda(e);
      }
      const datos = foto(id), J = estado().j[id]; if (fila && J.ep === fila.ep && igual(datos, lee(baseKey(J.uid)))) break;
      if (JSON.stringify(datos).length > MAX) throw new Error('demasiado grande');
      const nueva = { v: v + 1, ep: J.ep, datos, borrado: false };
      localStorage.setItem(envioKey(J.uid), JSON.stringify(datos));
      let sube; if (fila) sube = bien(await tabla().update(nueva).eq('uid', J.uid).eq('v', v).select('v')).length > 0;
      else { const r = await tabla().insert({ user_id: s.id, uid: J.uid, ...nueva }); if (r.error && r.error.code !== '23505') throw r.error; sube = !r.error; }
      if (!sube) continue; // otro dispositivo ha guardado a la vez: se baja lo suyo y se une
      const x = estado(); if (x.j[id] && x.j[id].uid === J.uid) { x.j[id].v = v + 1; localStorage.setItem(baseKey(J.uid), JSON.stringify(datos)); localStorage.removeItem(envioKey(J.uid)); guarda(x); }
      break;
    }
    e = estado(); e.ultima = Date.now(); delete e.error; guarda(e);
    const buzon = await traeMensajes().catch(() => false); // es un extra: si falla, el progreso ya está guardado
    return { cambia, sobran, buzon };
  } catch (x) {
    if (x === LUEGO) return { cambia: false, sobran: 0 };
    if (x && x.code === '23503') { await cierra(); return { cambia: false, sobran: 0, sinCuenta: true }; } // la cuenta se borró desde otro dispositivo: aquí se sigue sin ella
    const y = estado(); if (y.si) { y.error = String(x && x.message || x).slice(0, 200); guarda(y); }
    return { cambia: false, sobran: 0, error: x };
  }
}
// Lo de aquí que aún no está en la cuenta
export const sinEnviar = () => activada() && sucio(estado());
// Al llegar a un menú, cada poco mientras está en él y tras cada cambio en Familia: solo si hay algo que subir o hace un rato que no se mira.
// Si ya hay otra en marcha, puede haber pasado de largo lo que se acaba de cambiar: se espera y se vuelve a mirar
export async function alLlegar(puede) {
  if (!activada() || (typeof navigator !== 'undefined' && navigator.onLine === false)) return null;
  const antes = enCurso ? await enCurso : null; if (enCurso) return sincroniza(puede);
  const e = estado(); if (!sucio(e) && Date.now() - (e.ultima || 0) < CADA) return antes;
  const r = await sincroniza(puede); return antes && antes.cambia ? { ...r, cambia: true } : r;
}
