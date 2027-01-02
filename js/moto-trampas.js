// La pelea entre pilotos (v4.86), sin DOM: empujones y jugadas. Las cajas del camino llevan dentro un charco, que se deja detrás, o un
// globo de agua, que se tira al de delante. Nada de esto tira a nadie: solo frena, y nunca cerca de una rampa, para que el salto siga siendo de quien conduce.
import { HB, tramoEn, groundH } from './moto.js';

export const CERCA = 95, ENFRIA = 4, ALCANCE = 1300, PAGA = 2;
export const JUGADAS = { empujon: '¡EMPUJA!', charco: 'CHARCO', globo: 'GLOBO' };
const DURA = 14, VUELO = .5, ESCUDO = 2.5, CADUCA = 5, LLANO = 430;

// ¿Está en un sitio donde frenar no le estropea el salto?
export const seguro = s => { if (s.air || s.crash || s.meta || s.over || s.inv > 0 || s.x < 300 || s.x > s.metaX - 150) return false; const k = tramoEn(s.x); return s.x > k.from && k.r - s.x > LLANO; };
// ¿Cabe un charco aquí? En llano, a la vista y con carrerilla después
export const cabeCharco = x => { const k = tramoEn(x); return x > k.from + 120 && k.r - x > 500 && !(k.zona && x > k.zona.a - 60 && x < k.zona.b + 20); };

// yo: quien juega en este móvil; rivales: los demás, con id. Cada uno decide lo que le pasa a su moto
export function creaPelea(s, rivales, { id = 'yo', azar = Math.random, maquina = false } = {}) {
  s.cajas = true; s.suerte = Math.floor(azar() * 1e6); let ultimo = -9;
  const P = { s, rivales, charcos: [], globos: [], id };
  const de = q => q === id ? s : rivales.find(r => r.id === q)?.s;
  // Lo que se puede hacer ahora: { q, a (a quién), x }, o null
  P.puede = t => {
    if (t < 2.5 || s.crash || s.meta) return null;
    if (t - ultimo > ENFRIA && s.v > 100 && seguro(s)) { const r = rivales.find(r => Math.abs(r.s.x - s.x) < CERCA && seguro(r.s) && !r.s.escudo); if (r) return { q: 'empujon', a: r.id }; }
    if (s.caja === 'charco') return !s.air && cabeCharco(s.x - 110) ? { q: 'charco', x: Math.round(s.x - 110) } : { q: 'charco', no: true };
    if (s.caja === 'globo') { let m = null; for (const r of rivales) { const d = r.s.x - s.x; if (d > 60 && d < ALCANCE && !r.s.meta && (!m || d < m.s.x - s.x)) m = r; } return m ? { q: 'globo', a: m.id } : { q: 'globo', no: true }; }
    return null;
  };
  P.haz = t => { const j = P.puede(t); if (!j || j.no) return null; if (j.q === 'empujon') { ultimo = t; s.v = Math.min(s.vmax * 1.06, s.v + 50); } else s.caja = ''; const a = { ...j, de: id, peso: s.peso }; P.aplica(a, t); return a; };
  // Una jugada, mía o de otro. Lo que llega por la red ya viene limpio (moto-linea.js)
  P.aplica = (a, t) => {
    if (a.q === 'charco') { if (!cabeCharco(a.x)) return false; P.charcos.push({ x: a.x, de: a.de, t, oy: 60, ox: a.x + 60, h: 0, ya: {} }); if (P.charcos.length > 12) P.charcos.shift(); return true; }
    const v = de(a.a); if (!v || a.a === a.de) return false;
    if (a.q === 'globo') P.globos.push({ de: de(a.de) || v, a: v, t });
    v.golpes.push({ q: a.q, de: a.de, peso: a.peso || 1, t: t + (a.q === 'globo' ? VUELO : 0) }); if (v.golpes.length > 6) v.golpes.shift(); return true;
  };
  // Lo que le pasa a una moto en este momento. Devuelve 'empujado', 'mojado', 'trampa-mal' o 'trampa-bien'
  P.sufre = (v, q, t) => {
    const ev = [];
    v.golpes = v.golpes.filter(g => { if (t < g.t) return true; if (t > g.t + CADUCA || v.escudo > 0) return false; if (!seguro(v)) return true;
      if (g.q === 'empujon') { v.v = Math.max(120, v.v - 130 * g.peso / v.peso); v.relV += .7; } else v.v = Math.max(130, v.v * .6);
      v.shake = .3; v.squash = .6; v.escudo = ESCUDO; ev.push(g.q === 'empujon' ? 'empujado' : 'mojado'); return false; });
    for (const c of P.charcos) { if (c.de === q || c.ya[q] || t - c.t < .4) continue; const f = v.x + HB - c.x; if (f < -34) continue; c.ya[q] = 1;
      if (f > 70 || v.air || v.crash || v.inv > 0) continue;
      if (v.rel > .1) { v.coins += PAGA; v.turbo = Math.min(100, v.turbo + 20); ev.push('trampa-bien'); }
      else if (!v.escudo) { v.v = Math.max(Math.min(v.v, 130), v.v * Math.max(.35, .85 - .35 * v.agarre)); // con buen agarre, el charco frena menos
        v.shake = .35; v.squash = .7; v.escudo = ESCUDO; ev.push('trampa-mal'); } }
    return ev;
  };
  // Un paso: caduca lo viejo y, contra la máquina, sus pilotos también juegan
  P.pasa = (t, dt) => {
    P.charcos = P.charcos.filter(c => t - c.t < DURA); P.globos = P.globos.filter(g => t - g.t < VUELO); const ev = [], lejos = P.charcos.find(c => c.de !== id && !c.ya[id] && !c.dicho && !s.air && !s.crash && c.x - s.x > 0 && c.x - s.x < 560);
    if (lejos) { lejos.dicho = true; ev.push({ e: 'avisa' }); }
    for (const e of P.sufre(s, id, t)) ev.push({ e });
    if (maquina) for (const r of rivales) {
      for (const e of P.sufre(r.s, r.id, t)) ev.push({ r, e }); if (r.s.meta || t < 6) continue; const d = r.s.x - s.x;
      if (!r.charcos && d > 420 && d < 1000 && !r.s.air && cabeCharco(r.s.x - 110) && azar() < .5 * dt) { r.charcos = 1; P.aplica({ q: 'charco', x: r.s.x - 110, de: r.id }, t); ev.push({ r, e: 'tira' }); }
      else if (Math.abs(d) < CERCA && !s.escudo && t - (r.empujo ?? -9) > 9 && seguro(s) && seguro(r.s) && azar() < .5 * dt) { r.empujo = t; P.aplica({ q: 'empujon', a: id, de: r.id, peso: r.s.peso }, t); ev.push({ r, e: 'empuja' }); } }
    return ev;
  };
  // Para el dibujo: por dónde va un globo (0 a 1)
  P.vuela = (g, t) => { const q = Math.min(1, Math.max(0, (t - g.t) / VUELO)), a = g.de, b = g.a; return { x: a.x + (b.x - a.x) * q, y: a.y + (b.y - a.y) * q + 110 + 200 * q * (1 - q), q }; };
  return P;
}
export const alturaCharco = c => groundH(c.x);
// Una jugada que llega por la red: solo lo que se entiende
export function limpiaJugada(a, de) {
  if (!a || typeof a !== 'object' || !Object.hasOwn(JUGADAS, a.q)) return null; const o = { q: a.q, de };
  if (a.q === 'charco') { if (!Number.isFinite(a.x) || a.x < 0 || a.x > 90000) return null; o.x = Math.round(a.x); } else { if (typeof a.a !== 'string') return null; o.a = a.a; o.peso = Number.isFinite(a.peso) ? Math.max(.85, Math.min(1.35, a.peso)) : 1; }
  return o;
}
