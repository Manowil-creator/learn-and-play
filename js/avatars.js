// Rivales de la Copa Estrella en SVG, estilo cómic: contorno grueso, color plano, sombra dura y fondo de explosión con trama de puntos.
const INK = '#1d1440', S = `stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`;
const EARS = {
  none: () => '',
  round: (c, i) => `<circle cx="50" cy="62" r="24" fill="${c}" ${S}/><circle cx="150" cy="62" r="24" fill="${c}" ${S}/><circle cx="50" cy="62" r="11" fill="${i}"/><circle cx="150" cy="62" r="11" fill="${i}"/>`,
  point: (c, i) => `<path d="M40 86 L52 26 L90 64Z" fill="${c}" ${S}/><path d="M160 86 L148 26 L110 64Z" fill="${c}" ${S}/><path d="M55 66 L57 44 L74 60Z" fill="${i}"/><path d="M145 66 L143 44 L126 60Z" fill="${i}"/>`,
  tuft: (c, i) => `<path d="M40 86 L48 22 L90 64Z" fill="${c}" ${S}/><path d="M160 86 L152 22 L110 64Z" fill="${c}" ${S}/><path d="M48 22 l-4 -10 M152 22 l4 -10" ${S} fill="none"/><path d="M55 66 L56 42 L74 60Z" fill="${i}"/><path d="M145 66 L144 42 L126 60Z" fill="${i}"/>`,
  long: (c, i) => `<ellipse cx="68" cy="34" rx="16" ry="38" fill="${c}" ${S}/><ellipse cx="132" cy="34" rx="16" ry="38" fill="${c}" ${S}/><ellipse cx="68" cy="38" rx="7" ry="25" fill="${i}"/><ellipse cx="132" cy="38" rx="7" ry="25" fill="${i}"/>`,
};
const teeth = '<rect x="92" y="148" width="16" height="16" rx="3" fill="#fff" ' + S + '/>';
const A = {
  fruit: { n: 'Pipo el Mapache', bg: '#ff6b6b', c: '#8d99a6', c2: '#f1f3f5', ears: 'round',
    pre: `<path d="M38 96 Q100 76 162 96 L160 120 Q100 102 40 120Z" fill="${INK}"/>`,
    post: `<path d="M44 84 Q100 46 156 84 Q100 66 44 84Z" fill="#e63946" ${S}/><path d="M150 80 l24 -8 l-6 22Z" fill="#e63946" ${S}/>` },
  bubbles: { n: 'Lola la Lince', bg: '#4cc9f0', c: '#f4a259', c2: '#fff3e0', ears: 'tuft',
    pre: '<circle cx="84" cy="76" r="4" fill="#8a4b14"/><circle cx="100" cy="70" r="4" fill="#8a4b14"/><circle cx="116" cy="76" r="4" fill="#8a4b14"/>',
    post: `<path d="M96 60 l-24 -14 v28Z M104 60 l24 -14 v28Z" fill="#ff4d8d" ${S}/><path d="M60 140 l-30 -6 M60 148 l-30 6 M140 140 l30 -6 M140 148 l30 6" ${S} fill="none" stroke-width="3"/>` },
  memory: { n: 'Búho Memorión', bg: '#9b5de5', c: '#a47148', c2: '#f5deb3', ears: 'tuft', big: true,
    nose: `<path d="M91 124 L109 124 L100 146Z" fill="#ffb703" ${S}/>`, mouth: ' ',
    post: `<path d="M48 72 L100 46 L152 72 L100 94Z" fill="${INK}"/><path d="M150 72 v26" stroke="#ffd23f" stroke-width="5" fill="none"/><circle cx="150" cy="100" r="5" fill="#ffd23f"/>` },
  simon: { n: 'DJ Grillo', bg: '#06d6a0', c: '#7bd35a', c2: '#d8f5c7', ears: 'none',
    back: `<path d="M78 62 Q64 20 38 22 M122 62 Q136 20 162 22" fill="none" ${S}/><circle cx="38" cy="22" r="6" fill="${INK}"/><circle cx="162" cy="22" r="6" fill="${INK}"/>`,
    post: `<path d="M44 112 Q100 18 156 112" fill="none" stroke="${INK}" stroke-width="10"/><rect x="28" y="96" width="26" height="42" rx="11" fill="#ff4d6d" ${S}/><rect x="146" y="96" width="26" height="42" rx="11" fill="#ff4d6d" ${S}/>` },
  rope: { n: 'Pulpo Nudos', bg: '#ffd166', c: '#9b5de5', c2: '#d8c2fb', ears: 'none',
    back: `<path d="M44 150 Q22 184 50 190 Q70 192 66 164Z M78 160 Q68 196 92 192 Q106 188 98 166Z M122 160 Q132 196 108 192 Q94 188 102 166Z M156 150 Q178 184 150 190 Q130 192 134 164Z" fill="#9b5de5" ${S}/>`,
    post: `<path d="M100 172 l-20 -12 v26Z M100 172 l20 -12 v26Z" fill="#ffd23f" ${S}/>` },
  sort: { n: 'Ardilla Orden', bg: '#ff9f1c', c: '#c1783a', c2: '#ffe8cc', ears: 'round',
    back: `<path d="M148 160 Q206 130 178 50 Q150 80 142 126Z" fill="#c1783a" ${S}/>`,
    mouth: teeth, post: `<path d="M68 70 Q100 34 132 70Z" fill="#7a4a21" ${S}/><rect x="97" y="40" width="6" height="14" fill="#7a4a21"/>` },
  g2048: { n: 'Profesor Tortuga', bg: '#4361ee', c: '#6bbf59', c2: '#d3f0c2', ears: 'none',
    back: `<ellipse cx="100" cy="74" rx="86" ry="58" fill="#2f7d32" ${S}/><path d="M60 40 L84 66 M140 40 L116 66 M100 20 V60" fill="none" stroke="${INK}" stroke-width="4"/>`,
    post: `<circle cx="76" cy="100" r="21" fill="#fff" fill-opacity=".35" ${S}/><circle cx="124" cy="100" r="21" fill="#fff" fill-opacity=".35" ${S}/><path d="M97 100 h6" ${S} fill="none"/><path d="M100 176 l-22 -12 v26Z M100 176 l22 -12 v26Z" fill="#e63946" ${S}/>` },
  penalties: { n: 'Capitán Zorro', bg: '#2d6a4f', c: '#f77f00', c2: '#ffffff', ears: 'point',
    pre: `<path d="M38 126 Q64 108 100 142 Q64 160 42 154Z M162 126 Q136 108 100 142 Q136 160 158 154Z" fill="#fff"/>`,
    post: `<path d="M52 78 Q100 26 148 78Z" fill="#1d4ed8" ${S}/><rect x="48" y="72" width="104" height="13" rx="6" fill="#fff" ${S}/><path d="M100 46 l5 10 11 1 -8 8 2 11 -10 -6 -10 6 2 -11 -8 -8 11 -1Z" fill="#ffd23f"/>` },
  moto: { n: 'Rayo Conejo', bg: '#ef476f', c: '#e9ecef', c2: '#ffffff', ears: 'long', i: '#ffb3c6',
    mouth: teeth,
    post: `<path d="M46 92 Q100 30 154 92Z" fill="#ffd23f" ${S}/><path d="M106 48 L88 80 h14 l-6 24 l26 -34 h-14 l8 -22Z" fill="#e63946" ${S}/>` },
  traffic: { n: 'Lobo Bocina', bg: '#ffd23f', c: '#6c757d', c2: '#ced4da', ears: 'point',
    mouth: `<path d="M72 142 Q100 172 128 142Z" fill="${INK}"/><path d="M82 144 l7 12 l7 -12 M104 144 l7 12 l7 -12" fill="#fff"/>`,
    post: `<path d="M54 94 h92 v12 q-8 22 -30 16 q-16 -8 -16 -16 q0 8 -16 16 q-22 6 -30 -16Z" fill="${INK}"/>` },
  bridge: { n: 'Rey Águila', bg: '#7209b7', c: '#ffffff', c2: '#f1f3f5', ears: 'none', muzzle: false,
    nose: `<path d="M76 120 Q100 108 124 120 L100 164Z" fill="#ffb703" ${S}/><path d="M100 128 v34" ${S} fill="none" stroke-width="3"/>`, mouth: ' ',
    post: `<path d="M54 84 L92 100 M146 84 L108 100" ${S} fill="none" stroke-width="9"/><path d="M62 76 L72 38 L88 60 L100 30 L112 60 L128 38 L138 76Z" fill="#ffd23f" ${S}/>` },
};
const eyes = big => { const r = big ? 19 : 14; return [76, 124].map(x => `<circle cx="${x}" cy="102" r="${r}" fill="#fff" ${S}/><circle cx="${x + 3}" cy="104" r="${r * .46}" fill="${INK}"/><circle cx="${x + 6}" cy="99" r="3" fill="#fff"/>`).join(''); };

export const AVATAR_KEYS = Object.keys(A);
export function avatar(key, size = 120) {
  const a = A[key]; if (!a) return '';
  const id = 'av-' + key, N = 16;
  const pts = Array.from({ length: N * 2 }, (_, i) => { const r = i % 2 ? 80 : 98, t = Math.PI * i / N; return (100 + r * Math.cos(t)).toFixed(1) + ',' + (100 + r * Math.sin(t)).toFixed(1); }).join(' ');
  return `<svg class="avatar" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="${size}" height="${size}" role="img" aria-label="${a.n}"><defs><pattern id="${id}" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4.5" cy="4.5" r="1.8" fill="#fff" opacity=".4"/></pattern></defs>`
    + `<polygon points="${pts}" fill="${a.bg}" ${S}/><polygon points="${pts}" fill="url(#${id})"/>${a.back || ''}${EARS[a.ears](a.c, a.i || '#f7a8b8')}`
    + `<ellipse cx="100" cy="116" rx="62" ry="54" fill="${a.c}" ${S}/><path d="M150 84 Q170 118 148 160 Q128 170 112 166 Q146 140 150 84Z" fill="#000" opacity=".14"/>${a.pre || ''}`
    + `${a.muzzle === false ? '' : `<ellipse cx="100" cy="136" rx="32" ry="24" fill="${a.c2}" ${S}/>`}${eyes(a.big)}${a.nose || `<ellipse cx="100" cy="128" rx="9" ry="6" fill="${INK}"/>`}${a.mouth || `<path d="M86 146 Q100 158 114 146" fill="none" ${S}/>`}${a.post || ''}</svg>`;
}
