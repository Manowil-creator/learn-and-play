// Código de familia: una sola puerta para lo que decide un adulto (online, cuenta y micrófono).
// Script clásico, sin módulos, porque también lo usa Friends Stars. Es una barrera para niños, no una medida de seguridad fuerte:
// todo vive en este navegador. Si se olvida el código, se puede cambiar 24 horas después de pedirlo.
(function () {
  const KEY = 'lp-padres', DIA = 86400000, ESPERA = 300000, MAX = 5;
  const leer = () => { try { const o = JSON.parse(localStorage.getItem(KEY) || '{}'); return o && typeof o === 'object' ? o : {}; } catch { return {}; } };
  const guardar = o => localStorage.setItem(KEY, JSON.stringify(o));
  const huella = s => { let h = 2166136261; for (const c of 'lp·' + s) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; return h.toString(36); };
  const cuando = t => new Date(t).toLocaleString('es-ES', { weekday: 'long', hour: '2-digit', minute: '2-digit' });
  let abierta = null;

  // pedir('para qué') -> Promise<boolean>. nuevo: tras decir el código de ahora, se pone otro
  function pedir(motivo, nuevo = false) {
    if (abierta) return abierta;
    abierta = new Promise(fin => {
      const d = document.createElement('div');
      d.id = 'lp-padres'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', 'Zona de adultos');
      d.style.cssText = "position:fixed;inset:0;z-index:100001;background:rgba(23,32,79,.92);display:flex;overflow:auto;padding:12px;font-family:'Nunito',system-ui,sans-serif";
      d.onkeydown = e => { e.stopPropagation(); if (e.key === 'Escape') cerrar(false); };
      document.body.appendChild(d);
      const cerrar = ok => { d.remove(); abierta = null; fin(ok); };
      const campo = (id, texto, tipo) => `<label style="display:block;margin:.5rem 0;font-weight:700">${texto}<br><input id="${id}" type="${tipo}" inputmode="numeric" autocomplete="off" maxlength="4" style="font-size:1.4rem;width:7rem;text-align:center;padding:.35rem;margin-top:.25rem;border:3px solid #1d1440;border-radius:.75rem;color:#1d1440;background:#fff"></label>`;
      const boton = (id, texto, fuerte) => `<button type="button" id="${id}" style="font:800 1.1rem 'Nunito',system-ui,sans-serif;padding:.65rem 1.1rem;margin:.25rem;min-height:56px;border:3px solid #1d1440;border-radius:1.25rem;background:${fuerte ? '#4361ee' : '#e6ebff'};color:${fuerte ? '#fff' : '#1d1440'}">${texto}</button>`;
      const pinta = html => { d.innerHTML = `<div style="margin:auto;background:#fff;color:#1d1440;border:3px solid #1d1440;border-radius:1.25rem;padding:1rem 1.3rem;max-width:460px;width:100%;text-align:center;line-height:1.4"><h2 style="margin:.2rem 0;font:400 1.5rem 'Lilita One',system-ui,sans-serif;color:#1d1440;text-shadow:none">Zona de adultos</h2>${html}<p id="pd-msg" role="alert" style="min-height:1.3em;margin:.4rem 0;font-weight:700;color:#b3261e"></p></div>`; };
      const $ = id => d.querySelector('#' + id), msg = t => { $('pd-msg').textContent = t; };
      const intro = document.createElement('p'); intro.textContent = motivo;

      function crear() {
        const a = 12 + Math.floor(Math.random() * 8), b = 13 + Math.floor(Math.random() * 7);
        pinta(`${intro.outerHTML}<p>${nuevo ? 'Pon' : 'Crea'} un código de 4 números que solo sepan los adultos.</p>${nuevo ? '' : campo('pd-c', `Para empezar: ¿cuánto es ${a} × ${b}?`, 'text')}${campo('pd-n', 'Código nuevo', 'password')}${campo('pd-r', 'Repite el código', 'password')}${boton('pd-no', 'Cancelar')}${boton('pd-ok', 'Guardar código', true)}`);
        $('pd-no').onclick = () => cerrar(false);
        $('pd-ok').onclick = () => {
          const n = $('pd-n').value.trim();
          if (!nuevo && Number($('pd-c').value) !== a * b) return msg('La cuenta no es correcta.');
          if (!/^\d{4}$/.test(n)) return msg('El código debe tener 4 números.');
          if (n !== $('pd-r').value.trim()) return msg('Los dos códigos no coinciden.');
          guardar({ h: huella(n) }); cerrar(true);
        };
        $(nuevo ? 'pd-n' : 'pd-c').focus();
      }
      function entrar() {
        pinta(`${intro.outerHTML}${campo('pd-n', 'Código de adultos', 'password')}${boton('pd-no', 'Cancelar')}${boton('pd-ok', 'Entrar', true)}<br>${boton('pd-olv', 'He olvidado el código')}`);
        $('pd-no').onclick = () => cerrar(false);
        const ok = () => {
          const o = leer();
          if (o.hasta > Date.now()) return msg('Demasiados intentos. Espera 5 minutos.');
          if (huella($('pd-n').value.trim()) === o.h) { guardar({ h: o.h }); return nuevo ? crear() : cerrar(true); }
          o.f = (o.f || 0) + 1; if (o.f >= MAX) { o.f = 0; o.hasta = Date.now() + ESPERA; }
          guardar(o); $('pd-n').value = ''; msg('Ese no es el código.');
        };
        $('pd-ok').onclick = ok; $('pd-n').onkeydown = e => { if (e.key === 'Enter') ok(); };
        $('pd-olv').onclick = () => {
          const o = leer(); if (!o.olvido) { o.olvido = Date.now(); guardar(o); }
          msg(`Podrás crear un código nuevo a partir del ${cuando(o.olvido + DIA)}.`);
        };
        $('pd-n').focus();
      }
      const o = leer();
      if (!o.h || (o.olvido && Date.now() - o.olvido >= DIA)) crear(); else entrar();
    });
    return abierta;
  }
  window.LPPadres = { pedir, cambiar: () => pedir('Para cambiarlo, di primero el código de ahora.', true), hayCodigo: () => !!leer().h, es: s => huella(s) === leer().h };
})();
