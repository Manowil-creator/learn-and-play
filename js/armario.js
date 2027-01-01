// Armario de cosas que se ganan jugando (v4.74): los gorros de la rana y los filos de la fruta. Se prueba tocando; lo que falta se puede mirar y dice cómo se gana.
import { ESTRELLA } from './moto-mapa.js';
import { sfx, haptic } from './audio.js';

// o: { titulo, que, medallas(), cosas: [{ id, n, m | como }], mias(), lleva(), pon(id) → si se ha podido, pinta(c, id, t, w, h, grande) }. La primera cosa es la de serie (id '')
export function armario(box, o) {
  const P = document.createElement('div'); P.className = 'garaje gorros'; let prueba = o.lleva();
  P.innerHTML = `<div class="g-cab"><button class="g-sale">◀ Volver</button><h3>${o.titulo}</h3><b class="g-saldo">${o.medallas()} ${ESTRELLA}</b></div>
  <div class="g-moto"><canvas role="img" aria-label="${o.que}"></canvas><p class="g-falta" role="status"></p></div><div class="g-lado"><div class="g-cosas"></div></div>`;
  box.appendChild(P); const q = s => P.querySelector(s), cv = q('.g-moto canvas'), l = q('.g-cosas');
  const lienzo = (c, id, t, grande) => { const d = Math.min(2, devicePixelRatio || 1), w = Math.round(c.clientWidth * d), h = Math.round(c.clientHeight * d); if (!w || !h) return; if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } const x = c.getContext('2d'); x.clearRect(0, 0, w, h); o.pinta(x, id, t, w, h, grande); };
  function todo() {
    const mias = o.mias(), lleva = o.lleva();
    l.innerHTML = o.cosas.map(g => `<button data-id="${g.id}" class="${lleva === g.id ? 'lleva' : ''}" aria-pressed="${prueba === g.id}"><canvas></canvas><span>${g.n}</span><small>${lleva === g.id ? 'Puesto' : !g.id ? '&nbsp;' : mias.includes(g.id) ? 'Es tuyo' : g.corto || `${g.m} ${ESTRELLA}`}</small></button>`).join('');
    l.querySelectorAll('button').forEach(b => { const id = b.dataset.id; lienzo(b.querySelector('canvas'), id, 0, false);
      b.onclick = () => { prueba = id; if (o.pon(id)) { sfx('pop'); haptic(12); } else sfx('click'); const y = l.scrollTop; todo(); l.scrollTop = y; }; });
    const g = o.cosas.find(x => x.id === prueba), falta = !g.id || mias.includes(g.id) ? 0 : g.como || g.m - o.medallas(); q('.g-falta').textContent = !falta ? g.n : g.como || `Te ${falta === 1 ? 'falta 1 medalla' : `faltan ${falta} medallas`}`;
  }
  const t0 = performance.now(), anima = () => { if (!P.isConnected) return; lienzo(cv, prueba, (performance.now() - t0) / 1000, true); requestAnimationFrame(anima); };
  q('.g-sale').onclick = () => { sfx('click'); P.remove(); }; P.onclick = e => e.stopPropagation(); todo(); l.querySelector('.lleva')?.scrollIntoView({ block: 'nearest' }); anima();
}
