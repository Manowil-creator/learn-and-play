import { cobra, minutosDe } from './practica.js';
const KEY = () => 'learn-and-play-progress' + (localStorage.getItem('learn-and-play-profile') ? '-' + localStorage.getItem('learn-and-play-profile') : '');
export const SCHEMA = 1; // sube este número y añade una migración en sanitize() si cambia la forma de los datos
const defaults = () => ({ v: SCHEMA, stars: 0, played: {}, sessions: 0, badges: [], bestSession: 0, lastSessionDay: '', lastLearnDay: '', streak: 0, bestStreak: 0, fsGames: 0, lastFsDay: '', comboDays: 0, lastComboDay: '', mastery: {}, minutesToday: 0, playDay: '', playMinutes: 5, creditsEarned: 0 });
// Cartera de Friends Stars por perfil. Niño 1 (perfil '') conserva la clave de siempre, 'fs_save',
// así que no hace falta migrar nada; Niño 2 y 3 usan 'fs_save-perfil-2' y 'fs_save-perfil-3'.
export function fsSaveKey() {
  const p = localStorage.getItem('learn-and-play-profile');
  return 'fs_save' + (p ? '-' + p : '');
}

// Día local (AAAA-MM-DD). toISOString() devuelve UTC y en España el día cambiaba a la 1:00/2:00.
export function localDay(offsetDays = 0, now = new Date()) {
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offsetDays);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

// Validación del progreso: se aplica al cargar y al importar. Conserva claves desconocidas (otros módulos
// pueden guardar las suyas) pero fuerza tipos y rangos de las conocidas.
const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
const BAD_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
const num = (v, fallback = 0, max = 1e12) => (typeof v === 'number' && Number.isFinite(v)) ? Math.min(max, Math.max(0, v)) : fallback;
const day = v => (typeof v === 'string' && DAY_RE.test(v)) ? v : '';
export function sanitize(raw) {
  const d = defaults();
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return d;
  const p = { ...d };
  for (const [k, v] of Object.entries(raw)) if (!(k in d) && !BAD_KEYS.has(k)) p[k] = v;
  for (const k of ['stars', 'sessions', 'bestSession', 'streak', 'bestStreak', 'fsGames', 'comboDays', 'minutesToday', 'creditsEarned', 'playMinutes']) p[k] = num(raw[k], d[k]);
  for (const k of ['lastSessionDay', 'lastFsDay', 'lastComboDay', 'playDay']) p[k] = day(raw[k]);
  p.lastLearnDay = day(raw.lastLearnDay) || p.lastSessionDay; // antes la racha solo contaba las sesiones de inglés
  p.badges = Array.isArray(raw.badges) ? raw.badges.filter(b => typeof b === 'string' && /^[\w-]{1,40}$/.test(b)).slice(0, 100) : [];
  p.played = {};
  if (raw.played && typeof raw.played === 'object') {
    for (const [k, v] of Object.entries(raw.played)) if (!BAD_KEYS.has(k) && k.length <= 40) p.played[k] = num(v);
  }
  if (!limiteFs(raw)) delete p.limiteFs;
  if (raw.primero !== true) delete p.primero;
  if (!day(raw.libre)) delete p.libre;
  if ('regalo' in raw) p.regalo = num(raw.regalo, 0, TOPE_REGALO);
  if ('regalos' in raw) p.regalos = regalos(raw);
  if (!retoDe(raw)) delete p.reto;
  if (!day(raw.retoDia)) delete p.retoDia;
  if (typeof raw.codigo !== 'string' || !/^[a-z0-9]{1,8}$/.test(raw.codigo)) delete p.codigo; // la huella del código para entrar (js/cerrojo.js)
  p.alias = limpiaNombre(raw.alias); if (!p.alias) delete p.alias;
  if (!EN_LINEA.includes(raw.online)) delete p.online;
  p.mastery = {};
  if (raw.mastery && typeof raw.mastery === 'object') {
    for (const [k, m] of Object.entries(raw.mastery)) {
      if (BAD_KEYS.has(k) || k.length > 60 || !m || typeof m !== 'object') continue;
      p.mastery[k] = { level: Math.min(5, Math.floor(num(m.level))), ok: num(m.ok), ko: num(m.ko), due: num(m.due, 0, 1e14) };
      const c = Math.min(DIAS_PALABRA, Math.floor(num(m.c))); if (c) Object.assign(p.mastery[k], { c, cd: day(m.cd) });
    }
  }
  return p;
}
// Para importar un archivo: lanza error si no es JSON, es demasiado grande o no es un objeto.
export function parseProgress(text) {
  if (typeof text !== 'string' || text.length > 500000) throw new Error('Archivo demasiado grande');
  const raw = JSON.parse(text);
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) throw new Error('Formato no válido');
  if (Number.isFinite(raw.v) && raw.v > SCHEMA) throw new Error('Archivo de una versión más nueva de la app');
  return sanitize(raw);
}

// Curso (1-6) de cada perfil. Antes era uno para todos: los perfiles que aún no lo han elegido parten de ese.
const cursoKey = (id = localStorage.getItem('learn-and-play-profile')) => 'learn-and-play-curso' + (id ? '-' + id : '');
export const cursoActual = () => cursoDe();
export function cursoDe(id) {
  const c = localStorage.getItem(cursoKey(id)) || localStorage.getItem('learn-and-play-curso') || '';
  return /^[1-6]$/.test(c) ? c : ({ '7-8': '2', '9-10': '4', '11-12': '6' }[localStorage.getItem('learn-and-play-age')] || '4');
}
export const guardarCurso = c => localStorage.setItem(cursoKey(), c);

// Los jugadores del dispositivo, seis como mucho. El apodo y el personaje van dentro del progreso: se exportan y se borran con él.
export const PERFILES = ['', 'perfil-2', 'perfil-3', 'perfil-4', 'perfil-5', 'perfil-6'];
export const perfilActual = () => { const p = localStorage.getItem('learn-and-play-profile') || ''; return PERFILES.includes(p) ? p : ''; };
export const elegirPerfil = id => localStorage.setItem('learn-and-play-profile', id);
export const limpiaNombre = v => typeof v === 'string' ? v.replace(/[<>&"'`\u0000-\u001f]/g, '').replace(/\s+/g, ' ').trim().slice(0, 14) : '';
export function perfiles() {
  return PERFILES.map((id, i) => {
    let raw = null; try { raw = JSON.parse(localStorage.getItem('learn-and-play-progress' + (id && '-' + id))); } catch {}
    const p = sanitize(raw);
    return { id, p, nombre: limpiaNombre(p.nombre) || `Jugador ${i + 1}`, conNombre: !!limpiaNombre(p.nombre), usado: !!(p.listo || p.nombre || p.stars || p.sessions || Object.keys(p.played).length) };
  });
}

export function load() {
  try { return sanitize(JSON.parse(localStorage.getItem(KEY()))); }
  catch { return defaults(); }
}
export function save(p) { localStorage.setItem(KEY(), JSON.stringify(p)); }
// El de otro jugador, sin elegirlo
export const saveDe = (id, p) => localStorage.setItem('learn-and-play-progress' + (id && '-' + id), JSON.stringify(p));
export function addStars(n, game) { const p = load(); p.stars += n; p.played[game] = (p.played[game] || 0) + 1; save(p); return p; }
// Días en los que ha aprendido algo: los últimos (para «Esta semana») y el total (para su medalla). Un día sin entrar no quita nada.
// Hasta la v3.23 se guardaba una racha: de ella y del historial salen los primeros días.
export function diasDe(p) {
  if (Array.isArray(p.dias)) return [...new Set(p.dias.filter(d => day(d)))].sort().slice(-28);
  const l = new Set(Object.entries((p.learn && p.learn.hist) || {}).filter(([d, n]) => day(d) && n > 0).map(([d]) => d)), ult = day(p.lastLearnDay);
  if (ult) { const [a, m, d] = ult.split('-').map(Number), n = Math.min(28, Math.max(1, num(p.streak))); for (let i = 0; i < n; i++) l.add(localDay(-i, new Date(a, m - 1, d))); }
  return [...l].sort().slice(-28);
}
export const totalDias = p => Math.max(Math.floor(num(p.diasTotal)), num(p.streak), num(p.bestStreak), diasDe(p).length);
// Cuenta el día con un repaso, una misión o una lección. Cambia p; quien llama lo guarda.
export function marcarDia(p) {
  const hoy = localDay(), dias = diasDe(p), total = totalDias(p), nuevo = !dias.includes(hoy);
  p.dias = nuevo ? [...dias, hoy].slice(-28) : dias;
  p.diasTotal = total + (nuevo ? 1 : 0);
  p.lastLearnDay = hoy;
}
// De lunes a domingo: [letra, si ese día aprendió algo, si es hoy]
export function semana(p) {
  const hoy = localDay(), lunes = -((new Date().getDay() + 6) % 7), dias = diasDe(p);
  return [...'LMXJVSD'].map((l, i) => { const d = localDay(lunes + i); return [l, dias.includes(d), d === hoy]; });
}
// ---- Diario: qué ha hecho cada día, para el resumen de la familia (v3.26) ----
// { 'AAAA-MM-DD': { mision, repaso, entre, taller, programar, dinero, enigmas, internet, inventos, musica, <materia>: veces, fs: minutos de juego (hasta la v4.62, solo los de Friends Stars), rg: cuántos de ellos eran de regalo, plan: sesión acabada } }. Se guardan 14 días y p.desde dice cuándo empezó
const CLAVES = ['mision', 'repaso', 'entre', 'taller', 'programar', 'dinero', 'enigmas', 'internet', 'inventos', 'musica', 'ingles', 'maths', 'lengua', 'natura', 'sociales', 'fs', 'rg', 'plan'], DIAS_DIARIO = 14;
export function diario(p) {
  const o = p.diario && typeof p.diario === 'object' ? p.diario : {}, r = {};
  for (const d of Object.keys(o).filter(day).sort().slice(-DIAS_DIARIO)) if (o[d] && typeof o[d] === 'object') { r[d] = {}; for (const k of CLAVES) { const v = num(o[d][k], 0, 1440); if (v) r[d][k] = v; } }
  return r;
}
// Cambia p; quien llama lo guarda
export function anota(p, clave, n = 1) {
  const hoy = localDay(), d = diario(p);
  d[hoy] = d[hoy] || {}; d[hoy][clave] = (d[hoy][clave] || 0) + n;
  p.diario = diario({ diario: d }); p.desde = day(p.desde) || hoy;
}

// Preguntas acertadas en lecciones, repasos, misiones y entre partidas (las de los juegos van en p.juegos). Para la medalla «Cerebro rápido»
export function sumaAciertos(p, n) { p.aciertos = Math.floor(num(p.aciertos)) + n; }

// ---- Tiempo de juego (v4.63: vale para todo lo de la pestaña Jugar; antes, solo Friends Stars): los minutos ganados y el límite diario que haya puesto la familia (0: sin límite) ----
export const LIMITES = [0, 10, 15, 20, 30, 45, 60];
// Partidas en línea de Friends Stars, por jugador. Las permite un adulto en Familia: 'no' (de serie), 'sala' (solo con el código de una sala) o 'todas'.
// p.alias es el nombre que ven los demás. friends-stars/index.html lee los dos.
export const EN_LINEA = ['no', 'sala', 'todas'];
export const enLinea = p => p.alias && EN_LINEA.includes(p.online) ? p.online : 'no';
export const limiteFs = p => LIMITES.includes(p.limiteFs) ? p.limiteFs : 0;
// guardados: los que ha ganado; regalo: los que le ha dado la familia, que se gastan después y no cuentan para el límite;
// hoy: los que puede gastar hoy, con los de regalo; tope: si lo que le para es el límite y no la falta de minutos
export function tiempoFs(p) {
  const limpio = n => n < .01 ? 0 : n, guardados = limpio(num(p.playMinutes)), limite = limiteFs(p), hoy = diario(p)[localDay()] || {}, jugados = hoy.fs || 0, regalo = limpio(num(p.regalo));
  const cabe = limite ? limpio(limite - (jugados - (hoy.rg || 0))) : Infinity;
  return { guardados, limite, jugados, regalo, hoy: Math.min(guardados, cabe) + regalo, tope: cabe === 0 && !regalo };
}
// Gasta minutos jugando: primero los ganados que quepan en el límite y después los de regalo. Cambia p; quien llama lo guarda
export function gastaFs(p, min) {
  const t = tiempoFs(p), r = Math.min(t.regalo, Math.max(0, min - (t.hoy - t.regalo)));
  if (r) { p.regalo = num(p.regalo) - r; anota(p, 'rg', r); }
  p.playMinutes = Math.max(0, num(p.playMinutes) - (min - r)); anota(p, 'fs', min);
}
// ---- Premios de la familia (v4.67) ----
// p.regalo: minutos de regalo que le quedan. p.regalos: { id: { m: minutos, q: motivo, d: día, v: 1 si el niño ya lo ha abierto } }. Los minutos valen aunque no lo haya abierto
export const MIN_REGALO = [5, 10, 15, 30, 60], MOTIVOS = ['bien', 'animo', 'ayuda', 'finde', 'fiesta', 'si', 'reto'];
const TOPE_REGALO = 600, GUARDA_REGALOS = 12;
export function regalos(p) {
  const o = p.regalos && typeof p.regalos === 'object' && !Array.isArray(p.regalos) ? p.regalos : {};
  return Object.fromEntries(Object.entries(o).filter(([k, x]) => /^[\w-]{1,30}$/.test(k) && !BAD_KEYS.has(k) && x && typeof x === 'object' && num(x.m, 0, 60) && day(x.d) && MOTIVOS.includes(x.q))
    .sort((a, b) => a[1].d < b[1].d ? -1 : a[1].d > b[1].d ? 1 : a[0] < b[0] ? -1 : 1).slice(-GUARDA_REGALOS).map(([k, x]) => [k, { m: num(x.m, 0, 60), q: x.q, d: x.d, ...(x.v ? { v: 1 } : {}) }]));
}
export function regala(p, m, q, id = `r${Date.now().toString(36)}${Math.floor(Math.random() * 1296).toString(36)}`) {
  p.regalo = Math.min(TOPE_REGALO, num(p.regalo) + m); p.regalos = regalos({ regalos: { ...regalos(p), [id]: { m, q, d: localDay() } } });
}
// Solo se quita el que aún no ha abierto, y nunca más minutos de los que le quedan
export function quitaRegalo(p, id) { const l = regalos(p), x = l[id]; if (!x || x.v) return false; delete l[id]; p.regalos = l; p.regalo = Math.max(0, num(p.regalo) - x.m); return true; }
export const sinAbrir = p => Object.values(regalos(p)).filter(x => !x.v);
export function abreRegalos(p) { const l = regalos(p); for (const x of Object.values(l)) x.v = 1; p.regalos = l; }
// Reto de la semana: { n: sesiones acabadas de lunes a domingo, m: minutos de premio }. Se repite cada semana; p.retoDia es el lunes de la última que ganó
export const RETO_N = [3, 4, 5, 7], RETO_M = [15, 30, 60];
export const retoDe = p => p.reto && RETO_N.includes(p.reto.n) && RETO_M.includes(p.reto.m) ? { n: p.reto.n, m: p.reto.m } : null;
export function estadoReto(p) {
  const r = retoDe(p), D = diario(p); if (!r) return null;
  const lunes = localDay(-((new Date().getDay() + 6) % 7)), l = new Set(Object.keys(D).filter(d => d >= lunes && D[d].plan)); if (p.lastComboDay >= lunes) l.add(p.lastComboDay);
  return { ...r, lunes, van: Math.min(r.n, l.size), ganado: p.retoDia === lunes };
}
// Da el premio si ya lo ha conseguido, una vez por semana. Cambia p; quien llama lo guarda
export function revisaReto(p) { const r = estadoReto(p); if (!r || r.ganado || r.van < r.n) return false; p.retoDia = r.lunes; regala(p, r.m, 'reto', 'reto-' + r.lunes); return true; }
// p.libre: el día en que la familia le deja jugar sin hacer antes la sesión
export const diaLibre = p => p.libre === localDay();
// p.primero: la familia ha decidido que no se juega hasta acabar la sesión del día
export const primero = p => p.primero === true;
// Por qué no puede jugar ahora: 'sesion' (falta la de hoy), 'tope' (ya ha jugado lo de hoy), 'tiempo' (no le quedan minutos) o '' si puede
export function noPuede(p) { if (primero(p) && !diaLibre(p) && !planHoy(p).hecho) return 'sesion'; const t = tiempoFs(p); return t.hoy > 0 ? '' : t.tope ? 'tope' : 'tiempo'; }
// Lo que se gana en los talleres: algo nuevo, lo que haya tardado, de uno a tres minutos; repetir algo ya superado, uno, una vez al día cada cosa y cinco como mucho
export const MIN_NUEVO = 3, MIN_REPITE = 1, REPITE_DIA = 5;
// que: nombre único de lo que ha hecho. Cambia p; quien llama lo guarda. Dice los minutos que da
export function ganaTiempo(p, que, nuevo) {
  const x = p.extra && p.extra.dia === localDay() ? p.extra : {}, l = Array.isArray(x.l) ? x.l.filter(y => typeof y === 'string') : [], r = Math.floor(num(x.r));
  if (!nuevo && (l.includes(que) || r >= REPITE_DIA)) return 0;
  const m = Math.round(cobra()), n = nuevo ? Math.max(1, Math.min(MIN_NUEVO, m)) : MIN_REPITE;
  p.extra = { dia: localDay(), l: [...l, que].slice(-60), r: r + (nuevo ? 0 : 1) }; p.playMinutes = num(p.playMinutes) + n; return n;
}
// Un jugador nuevo se crea sin código de adultos: empieza con el límite más corto de los demás, para que no sirva para saltárselo
export function limiteHeredado() { const l = perfiles().map(x => limiteFs(x.p)).filter(Boolean); return l.length ? Math.min(...l) : 0; }
export const primeroHeredado = () => perfiles().some(x => primero(x.p));

// Créditos de Friends Stars. Si aún no se ha abierto el juego no hay cartera: quedan apuntados y el juego los suma al arrancar.
export const pendientesKey = () => fsSaveKey().replace('fs_save', 'fs_pendiente');
export function sumarCreditos(n) {
  if (!(n > 0)) return 0;
  try {
    const fs = JSON.parse(localStorage.getItem(fsSaveKey()) || 'null');
    if (fs) { fs.coins = (fs.coins || 0) + n; localStorage.setItem(fsSaveKey(), JSON.stringify(fs)); }
    else localStorage.setItem(pendientesKey(), String(num(Number(localStorage.getItem(pendientesKey()))) + n));
    return n;
  } catch { return 0; }
}
// Plan de hoy, la única meta diaria: la sesión, que es la misión de inglés y después la parte de Mates o la de Lectura, un día cada una, con lo que toque repasar (js/sesion.js y js/lectura.js).
// Una lección suelta de cualquier materia, con el repaso al día, vale igual que esa segunda parte.
// Lo que toca repasar lo sabe subjects.js, que lo deja dicho aquí al cargarse
let repasoDe = () => ({ toca: false, hecho: false });
export const usaRepaso = f => { repasoDe = f; };
// Qué toca (o qué se ha hecho) hoy: lo contrario de la última vez, y la primera, Mates
export function parteHoy(p) { const L = p.learn || {}, fue = L.sque === 'lectura' ? 'lectura' : 'mates'; return !L.sdia || L.sdia === localDay() ? fue : fue === 'mates' ? 'lectura' : 'mates'; }
export function planHoy(p) {
  const hoy = localDay(), mision = p.lastSessionDay === hoy, leccion = (p.learn && p.learn.hist && p.learn.hist[hoy]) > 0, r = repasoDe(p);
  const repaso = r.hecho || !r.toca, sesion = !!(p.learn && p.learn.sdia === hoy) || (leccion && repaso);
  return { conRepaso: r.toca, repaso, mision, leccion, sesion, hecho: p.lastComboDay === hoy || (mision && sesion) };
}
// La última vez hizo la misión y le faltó la segunda parte: se sigue por ella, y la misión de hoy va después. Pasados tres días se empieza de nuevo
export function faltoParte(p) { const d = p.lastSessionDay, L = p.learn || {}; return !!d && d < localDay() && d >= localDay(-3) && p.lastComboDay < d && !(day(L.sdia) >= d); }
export const PREMIO_PLAN = 10;
// Da el premio del plan una vez al día. Cambia p; quien llama lo guarda. Dice si se acaba de completar.
export function cierraPlan(p) {
  if (!planHoy(p).hecho || p.lastComboDay === localDay()) return false;
  p.comboDays = (p.comboDays || 0) + 1; p.lastComboDay = localDay(); p.stars += PREMIO_PLAN; anota(p, 'plan'); revisaReto(p);
  return true;
}
export const textoPlan = p => { const { mision, sesion, hecho } = planHoy(p); return hecho ? '¡Sesión de hoy hecha!' : `Para acabar la sesión de hoy, haz ${[!mision && 'la misión de inglés', !sesion && `la parte de ${parteHoy(p) === 'lectura' ? 'Lectura' : 'Mates'}`].filter(Boolean).join(' y ')}.`; };
// Final de una misión o lección: primero lo aprendido, sin nota
export const resumen = (hechas, bien) => bien >= hechas ? `Hoy has practicado ${hechas} y te han salido todas.` : bien ? `Hoy has practicado ${hechas}. Ya ${bien === 1 ? 'te sale 1' : `te salen ${bien}`} y otro día repasamos ${hechas - bien === 1 ? 'la otra' : 'las otras'}.` : `Hoy has practicado ${hechas}. Otro día las repasamos.`;
export function completeSession(score, total) {
  const p = load();
  const today = localDay();
  marcarDia(p);
  p.lastSessionDay = today; anota(p, 'mision'); sumaAciertos(p, score);
  p.sessions += 1;
  p.bestSession = Math.max(p.bestSession, score);
  p.stars += score;
  // Objetivo fusionado: las estrellas de inglés se convierten en monedas de Friends Stars (1 estrella = 2 monedas)
  const coins = sumarCreditos(score * 2), minutes = minutosDe(score, 12); p.playMinutes = (p.playMinutes || 0) + minutes;
  const plan = cierraPlan(p);
  save(p);
  p.creditsEarned = (p.creditsEarned || 0) + coins; save(p); return { progress: p, coins, minutes, plan };
}

// Dominio por palabra: nivel 0-5 y fecha de repaso (repetición espaciada sencilla). c: en cuántos días distintos se ha acertado; cd: el último.
// Desde el nivel 4 está aprendida, y para llegar hay que acertarla en dos días distintos: repetirla muchas veces la misma tarde no lo demuestra
const DIAS_PALABRA = 2;
export function recordAnswer(en, ok) {
  const p = load(); const m = p.mastery[en] || { level: 0, ok: 0, ko: 0, due: 0 };
  if (ok) {
    const hoy = localDay(); m.ok++;
    if (m.cd !== hoy) { m.c = Math.min(DIAS_PALABRA, (m.c || 0) + 1); m.cd = hoy; }
    m.level = Math.max(m.level, Math.min(m.c >= DIAS_PALABRA ? 5 : 3, m.level + 1));
  } else { m.ko++; m.level = Math.max(0, m.level - 1); }
  const days = [0, 1, 2, 4, 7, 14][m.level];
  m.due = Date.now() + days * 86400000;
  p.mastery[en] = m; save(p); return m;
}
// Decir una palabra en voz alta sin que nada lo compruebe es práctica: la palabra ya no es nueva, pero no sube
export function recordPractice(en) { const p = load(); if (!p.mastery[en]) { p.mastery[en] = { level: 0, ok: 0, ko: 0, due: Date.now() }; save(p); } }
export function masteryStats() {
  const p = load(); const vals = Object.values(p.mastery);
  // Las que ya estaban aprendidas antes de la v3.26 pudieron subir sin comprobarse: cuentan aparte hasta que las acierte una vez
  const sabe = vals.filter(m => m.level >= 4);
  return { seen: vals.length, mastered: sabe.filter(m => m.c).length, porConfirmar: sabe.filter(m => !m.c).length, due: vals.filter(m => m.due <= Date.now()).length };
}
