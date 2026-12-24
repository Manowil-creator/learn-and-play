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
  p.mastery = {};
  if (raw.mastery && typeof raw.mastery === 'object') {
    for (const [k, m] of Object.entries(raw.mastery)) {
      if (BAD_KEYS.has(k) || k.length > 60 || !m || typeof m !== 'object') continue;
      p.mastery[k] = { level: Math.min(5, Math.floor(num(m.level))), ok: num(m.ok), ko: num(m.ko), due: num(m.due, 0, 1e14) };
    }
  }
  return p;
}
// Para importar un archivo: lanza error si no es JSON, es demasiado grande o no es un objeto.
export function parseProgress(text) {
  if (typeof text !== 'string' || text.length > 200000) throw new Error('Archivo demasiado grande');
  const raw = JSON.parse(text);
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) throw new Error('Formato no válido');
  if (Number.isFinite(raw.v) && raw.v > SCHEMA) throw new Error('Archivo de una versión más nueva de la app');
  return sanitize(raw);
}

// Curso (1-6) de cada perfil. Antes era uno para todos: los perfiles que aún no lo han elegido parten de ese.
const cursoKey = () => 'learn-and-play-curso' + (localStorage.getItem('learn-and-play-profile') ? '-' + localStorage.getItem('learn-and-play-profile') : '');
export function cursoActual() {
  const c = localStorage.getItem(cursoKey()) || localStorage.getItem('learn-and-play-curso') || '';
  return /^[1-6]$/.test(c) ? c : ({ '7-8': '2', '9-10': '4', '11-12': '6' }[localStorage.getItem('learn-and-play-age')] || '4');
}
export const guardarCurso = c => localStorage.setItem(cursoKey(), c);

// Los tres jugadores del dispositivo. El apodo y el personaje van dentro del progreso: se exportan y se borran con él.
export const PERFILES = ['', 'perfil-2', 'perfil-3'];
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
export function addStars(n, game) { const p = load(); p.stars += n; p.played[game] = (p.played[game] || 0) + 1; save(p); return p; }
// Racha: cuenta el día con una sesión de inglés o una lección de cualquier materia. Cambia p; quien llama lo guarda.
export function marcarDia(p) {
  const today = localDay();
  if (p.lastLearnDay !== today) p.streak = p.lastLearnDay === localDay(-1) ? p.streak + 1 : 1;
  p.lastLearnDay = today;
  p.bestStreak = Math.max(num(p.bestStreak), p.streak); // para la medalla de la racha
}
// Racha de verdad a día de hoy: si ayer no se hizo nada, ya se ha cortado aunque el número siga guardado
export const rachaActual = p => p.lastLearnDay && p.lastLearnDay >= localDay(-1) ? p.streak || 0 : 0;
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
// Plan de hoy, la única meta diaria: la misión de inglés y una lección de cualquier materia
export function planHoy(p) {
  const hoy = localDay(), mision = p.lastSessionDay === hoy, leccion = (p.learn && p.learn.hist && p.learn.hist[hoy]) > 0;
  return { mision, leccion, hecho: mision && leccion };
}
export const PREMIO_PLAN = 10;
// Da el premio del plan una vez al día. Cambia p; quien llama lo guarda. Dice si se acaba de completar.
export function cierraPlan(p) {
  if (!planHoy(p).hecho || p.lastComboDay === localDay()) return false;
  p.comboDays = (p.comboDays || 0) + 1; p.lastComboDay = localDay(); p.stars += PREMIO_PLAN;
  return true;
}
export const textoPlan = p => { const { mision, hecho } = planHoy(p); return hecho ? '¡Plan de hoy hecho!' : mision ? 'Para acabar el plan de hoy, haz una lección.' : 'Para acabar el plan de hoy, haz la misión de inglés.'; };
// Final de una misión o lección: primero lo aprendido, sin nota
export const resumen = (hechas, bien) => bien >= hechas ? `Hoy has practicado ${hechas} y te han salido todas.` : bien ? `Hoy has practicado ${hechas}. Ya ${bien === 1 ? 'te sale 1' : `te salen ${bien}`} y otro día repasamos ${hechas - bien === 1 ? 'la otra' : 'las otras'}.` : `Hoy has practicado ${hechas}. Otro día las repasamos.`;
export function completeSession(score, total) {
  const p = load();
  const today = localDay();
  marcarDia(p);
  p.lastSessionDay = today;
  p.sessions += 1;
  p.bestSession = Math.max(p.bestSession, score);
  p.stars += score;
  const earned = [];
  const award = (id, label, condition) => { if (condition && !p.badges.includes(id)) { p.badges.push(id); earned.push(label); } };
  award('first-mission', 'Primera misión', p.sessions >= 1);
  award('perfect', 'Sesión perfecta', score === total);
  award('hero-50', 'Héroe de 50 estrellas', p.stars >= 50);
  award('streak-3', 'Racha de 3 días', p.streak >= 3);
  award('explorer', 'Explorador de temas', p.sessions >= 3);
  // Objetivo fusionado: las estrellas de inglés se convierten en monedas de Friends Stars (1 estrella = 2 monedas)
  const coins = sumarCreditos(score * 2), minutes = Math.min(12, score); p.playMinutes = (p.playMinutes || 0) + minutes;
  const plan = cierraPlan(p);
  save(p);
  p.creditsEarned = (p.creditsEarned || 0) + coins; save(p); return { progress: p, earned, coins, minutes, plan };
}

// Dominio por palabra: nivel 0-5 y fecha de repaso (repetición espaciada sencilla)
export function recordAnswer(en, ok) {
  const p = load(); const m = p.mastery[en] || { level: 0, ok: 0, ko: 0, due: 0 };
  if (ok) { m.ok++; m.level = Math.min(5, m.level + 1); } else { m.ko++; m.level = Math.max(0, m.level - 1); }
  const days = [0, 1, 2, 4, 7, 14][m.level];
  m.due = Date.now() + days * 86400000;
  p.mastery[en] = m; save(p); return m;
}
export function masteryStats() {
  const p = load(); const vals = Object.values(p.mastery);
  return { seen: vals.length, mastered: vals.filter(m => m.level >= 4).length, due: vals.filter(m => m.due <= Date.now()).length };
}
