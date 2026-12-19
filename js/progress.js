const KEY = 'learn-and-play-progress';
export function load() { try { return JSON.parse(localStorage.getItem(KEY)) || { stars: 0, played: {} }; } catch { return { stars: 0, played: {} }; } }
export function save(p) { localStorage.setItem(KEY, JSON.stringify(p)); }
export function addStars(n, game) { const p = load(); p.stars += n; p.played[game] = (p.played[game] || 0) + 1; save(p); return p; }
