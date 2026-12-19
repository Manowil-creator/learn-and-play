const KEY = 'learn-and-play-progress';
const defaults = () => ({ stars: 0, played: {}, sessions: 0, badges: [], bestSession: 0, lastSessionDay: '', streak: 0, fsGames: 0, lastFsDay: '', comboDays: 0, lastComboDay: '' });
export function load() {
  try { return { ...defaults(), ...(JSON.parse(localStorage.getItem(KEY)) || {}) }; }
  catch { return defaults(); }
}
export function save(p) { localStorage.setItem(KEY, JSON.stringify(p)); }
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
  let coins = 0;
  try { const fs = JSON.parse(localStorage.getItem('fs_save') || 'null'); if (fs) { coins = score * 2; fs.coins = (fs.coins || 0) + coins; localStorage.setItem('fs_save', JSON.stringify(fs)); } } catch {}
  if (p.lastFsDay === today && p.lastComboDay !== today) { p.comboDays += 1; p.lastComboDay = today; p.stars += 10; earned.push('🌈 Día completo: inglés + Friends Stars (+10 ⭐)'); }
  save(p);
  return { progress: p, earned, coins };
}
