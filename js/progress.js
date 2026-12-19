const KEY = () => 'learn-and-play-progress' + (localStorage.getItem('learn-and-play-profile') ? '-' + localStorage.getItem('learn-and-play-profile') : '');
const defaults = () => ({ stars: 0, played: {}, sessions: 0, badges: [], bestSession: 0, lastSessionDay: '', streak: 0, fsGames: 0, lastFsDay: '', comboDays: 0, lastComboDay: '', mastery: {}, minutesToday: 0, playDay: '', playMinutes: 5, creditsEarned: 0 });
export function load() {
  try { return { ...defaults(), ...(JSON.parse(localStorage.getItem(KEY())) || {}) }; }
  catch { return defaults(); }
}
export function save(p) { localStorage.setItem(KEY(), JSON.stringify(p)); }
export function addStars(n, game) { const p = load(); p.stars += n; p.played[game] = (p.played[game] || 0) + 1; save(p); return p; }
export function completeSession(score, total) {
  const p = load();
  const today = new Date().toISOString().slice(0, 10);
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  p.streak = p.lastSessionDay === today ? p.streak : p.lastSessionDay === yesterday ? p.streak + 1 : 1;
  p.lastSessionDay = today;
  p.sessions += 1;
  p.bestSession = Math.max(p.bestSession, score);
  p.stars += score;
  const earned = [];
  const award = (id, label, condition) => { if (condition && !p.badges.includes(id)) { p.badges.push(id); earned.push(label); } };
  award('first-mission', '🚀 Primera misión', p.sessions >= 1);
  award('perfect', '🏆 Sesión perfecta', score === total);
  award('hero-50', '🦸 Héroe de 50 estrellas', p.stars >= 50);
  award('streak-3', '🔥 Racha de 3 días', p.streak >= 3);
  award('explorer', '🗺️ Explorador de temas', p.sessions >= 3);
  // Objetivo fusionado: las estrellas de inglés se convierten en monedas de Friends Stars (1 estrella = 2 monedas)
  let coins = 0; const minutes = Math.min(12, score); p.playMinutes = (p.playMinutes || 0) + minutes;
  try { const fs = JSON.parse(localStorage.getItem('fs_save') || 'null'); if (fs) { coins = score * 2; fs.coins = (fs.coins || 0) + coins; localStorage.setItem('fs_save', JSON.stringify(fs)); } } catch {}
  if (p.lastFsDay === today && p.lastComboDay !== today) { p.comboDays += 1; p.lastComboDay = today; p.stars += 10; earned.push('🌈 Día completo: inglés + Friends Stars (+10 ⭐)'); }
  save(p);
  p.creditsEarned = (p.creditsEarned || 0) + coins; save(p); return { progress: p, earned, coins, minutes };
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
