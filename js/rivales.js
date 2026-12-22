// Ilustraciones de los rivales de la Copa Estrella (SVG, estilo cómic: contorno grueso, trama de puntos y expresiones).
// rivalSVG(id, tamaño, ánimo): id = clave de ronda de copa.js; ánimo = 'mad' (reto), 'smirk' (gana el rival) o 'sad' (pierde).
let uid = 0;
const K = '#1d1440';
const st = w => `stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`, S = st(6);
const EARS = {
  round: (c, i) => `<circle cx="52" cy="58" r="20" fill="${c}" ${S}/><circle cx="148" cy="58" r="20" fill="${c}" ${S}/><circle cx="52" cy="60" r="9" fill="${i}"/><circle cx="148" cy="60" r="9" fill="${i}"/>`,
  point: (c, i) => `<path d="M40 86 L46 24 L88 56Z" fill="${c}" ${S}/><path d="M160 86 L154 24 L112 56Z" fill="${c}" ${S}/><path d="M50 70 L52 40 L72 58Z" fill="${i}"/><path d="M150 70 L148 40 L128 58Z" fill="${i}"/>`,
  long: (c, i) => `<ellipse cx="68" cy="46" rx="15" ry="42" transform="rotate(-8 68 46)" fill="${c}" ${S}/><ellipse cx="132" cy="46" rx="15" ry="42" transform="rotate(8 132 46)" fill="${c}" ${S}/><ellipse cx="68" cy="48" rx="7" ry="28" transform="rotate(-8 68 46)" fill="${i}"/><ellipse cx="132" cy="48" rx="7" ry="28" transform="rotate(8 132 46)" fill="${i}"/>`,
  none: () => '',
};
const R = {
  fruit: { n: 'Pipo el Mapache', c: '#adb5bd', f: '#f1f3f5', ear: 'round', ei: '#2b2d42', nose: 'mam',
    mid: `<path d="M42 92 Q100 68 158 92 Q152 120 126 116 Q100 106 74 116 Q48 120 42 92Z" fill="#2b2d42"/>` },
  bubbles: { n: 'Lola la Lince', c: '#e9a35c', f: '#fff3d6', ear: 'point', ei: '#ffb4a2', nose: 'mam',
    mid: `<path d="M92 62 L92 74 M100 58 L100 74 M108 62 L108 74" ${st(5)} fill="none"/>`,
    over: `<path d="M46 26 L42 8 M46 26 L56 10 M154 26 L158 8 M154 26 L144 10" ${st(5)} fill="none"/><path d="M52 128 L18 120 M52 138 L16 140 M148 128 L182 120 M148 138 L184 140" stroke="${K}" stroke-width="4" stroke-linecap="round"/>` },
  memory: { n: 'Búho Memorión', c: '#8d6e63', f: '#ffe0b2', ear: 'point', ei: '#ffe0b2', nose: 'beak',
    over: `<circle cx="76" cy="98" r="24" fill="none" ${S}/><circle cx="124" cy="98" r="24" fill="none" ${S}/><path d="M99 96 L101 96" ${S}/>` },
  simon: { n: 'DJ Grillo', c: '#70e000', f: '#ccff47', ear: 'none', nose: 'none',
    back: `<path d="M78 56 Q70 22 40 16 M122 56 Q130 22 160 16" ${S} fill="none"/><circle cx="40" cy="16" r="8" fill="#70e000" ${S}/><circle cx="160" cy="16" r="8" fill="#70e000" ${S}/>`,
    over: `<path d="M38 104 Q36 36 100 36 Q164 36 162 104" fill="none" stroke="${K}" stroke-width="14" stroke-linecap="round"/><rect x="26" y="88" width="24" height="44" rx="11" fill="#ff4d6d" ${S}/><rect x="150" y="88" width="24" height="44" rx="11" fill="#ff4d6d" ${S}/>` },
  rope: { n: 'Pulpo Nudos', c: '#9d4edd', f: '#d0a2f7', ear: 'none', nose: 'none',
    back: [48, 82, 118, 152].map((x, i) => `<ellipse cx="${x}" cy="${168 + (i % 2) * 6}" rx="15" ry="24" fill="#9d4edd" ${S}/>`).join(''),
    over: `<path d="M40 76 Q100 40 160 76" fill="none" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M40 76 Q100 40 160 76" fill="none" stroke="#ffd23f" stroke-width="9" stroke-linecap="round"/>` },
  sort: { n: 'Ardilla Orden', c: '#f4a259', f: '#ffe8d6', ear: 'round', ei: '#ffb4a2', nose: 'mam',
    back: `<path d="M144 164 Q204 146 190 76 Q164 98 132 120Z" fill="#f4a259" ${S}/>`,
    over: `<rect x="93" y="134" width="14" height="16" rx="3" fill="#fff" ${st(4)}/>` },
  g2048: { n: 'Profesor Tortuga', c: '#74c69d', f: '#d8f3dc', ear: 'none', nose: 'none',
    back: `<path d="M26 92 Q100 -14 174 92Z" fill="#40916c" ${S}/><path d="M100 14 L100 56 M60 40 L80 62 M140 40 L120 62" ${st(4)} fill="none"/>`,
    over: `<circle cx="76" cy="98" r="22" fill="none" ${st(5)}/><circle cx="124" cy="98" r="22" fill="none" ${st(5)}/><path d="M98 98 L102 98" ${st(5)}/><path d="M52 52 L100 30 L148 52 L100 72Z" fill="${K}" ${S}/><path d="M142 54 L142 76" ${st(4)}/><path d="M82 170 L100 180 L82 192Z M118 170 L100 180 L118 192Z" fill="#ef476f" ${st(4)}/>` },
  penalties: { n: 'Capitán Zorro', c: '#f77f00', f: '#ffffff', ear: 'point', ei: '#2b2d42', nose: 'mam',
    mid: `<path d="M40 120 L56 146 L80 130Z M160 120 L144 146 L120 130Z" fill="#fff" ${st(4)}/>`,
    over: `<path d="M48 70 Q100 14 152 70Z" fill="#023e8a" ${S}/><rect x="46" y="64" width="108" height="14" rx="7" fill="#ffd23f" ${S}/><path d="M100 36 L104 46 L115 46 L106 52 L109 62 L100 56 L91 62 L94 52 L85 46 L96 46Z" fill="#ffd23f" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>` },
  moto: { n: 'Rayo Conejo', c: '#f1f3f5', f: '#ffffff', ear: 'long', ei: '#ffb4c2', nose: 'mam',
    over: `<path d="M42 76 Q100 54 158 76" fill="none" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M42 76 Q100 54 158 76" fill="none" stroke="#ffd23f" stroke-width="9" stroke-linecap="round"/><path d="M104 48 L92 70 L100 70 L96 86 L113 62 L104 62Z" fill="#ffd23f" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><rect x="93" y="134" width="14" height="16" rx="3" fill="#fff" ${st(4)}/>` },
  traffic: { n: 'Lobo Bocina', c: '#6c757d', f: '#dee2e6', ear: 'point', ei: '#343a40', nose: 'snout',
    over: `<path d="M150 164 L186 152 L186 190 L150 178Z" fill="#ffd23f" ${S}/><circle cx="146" cy="171" r="13" fill="#ef476f" ${S}/>` },
  bridge: { n: 'Rey Águila', c: '#f8f9fa', f: '#f8f9fa', ear: 'none', nose: 'beak', mad: 1,
    back: `<path d="M24 176 Q100 122 176 176 L176 200 L24 200Z" fill="#6f4518" ${S}/>`,
    over: `<path d="M60 58 L68 22 L87 44 L100 14 L113 44 L132 22 L140 58Z" fill="#ffd23f" ${S}/><circle cx="100" cy="46" r="5" fill="#ef476f"/><circle cx="76" cy="48" r="4" fill="#4cc9f0"/><circle cx="124" cy="48" r="4" fill="#4cc9f0"/>` },
};
export const RIVALES = Object.keys(R);
export function rivalSVG(id, size = 160, mood = 'mad') {
  const r = R[id]; if (!r) return '';
  const n = ++uid, brows = mood === 'sad' ? 'M58 94 L90 80 M142 94 L110 80' : mood === 'smirk' ? 'M58 84 L90 88 M142 76 L110 90' : (r.mad ? 'M56 74 L92 92 M144 74 L108 92' : 'M58 80 L90 90 M142 80 L110 90');
  const mouth = mood === 'sad' ? 'M84 150 Q104 132 122 148' : 'M82 140 Q104 156 124 134';
  const nose = r.nose === 'mam' ? `<ellipse cx="100" cy="124" rx="10" ry="7" fill="${K}"/>` : r.nose === 'beak' ? `<path d="M82 116 L118 116 L100 148Z" fill="#ffb703" ${S}/>`
    : r.nose === 'snout' ? `<path d="M72 120 Q100 104 128 120 L116 152 Q100 160 84 152Z" fill="${r.f}" ${S}/><ellipse cx="100" cy="120" rx="11" ry="8" fill="${K}"/><path d="M92 152 L96 164 L101 152 M99 152 L104 164 L109 152" fill="#fff" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>` : '';
  const mou = (r.nose === 'beak' || r.nose === 'snout') ? '' : `<path d="${mouth}" ${S} fill="none"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="${size}" height="${size}" role="img" aria-label="${r.n}"><defs><pattern id="rv${n}" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.7" fill="${K}" opacity=".38"/></pattern></defs>`
    + `${r.back || ''}${EARS[r.ear](r.c, r.ei || '#ffb4a2')}<ellipse cx="100" cy="106" rx="64" ry="58" fill="${r.c}" ${S}/><ellipse cx="100" cy="126" rx="38" ry="28" fill="${r.f}"/><path d="M100 164 Q160 152 163 104 Q144 146 100 164Z" fill="url(#rv${n})"/>${r.mid || ''}`
    + `<g ${S}><ellipse cx="76" cy="98" rx="14" ry="17" fill="#fff"/><ellipse cx="124" cy="98" rx="14" ry="17" fill="#fff"/></g><circle cx="${mood === 'sad' ? 79 : 80}" cy="${mood === 'sad' ? 105 : 101}" r="7" fill="${K}"/><circle cx="${mood === 'sad' ? 121 : 120}" cy="${mood === 'sad' ? 105 : 101}" r="7" fill="${K}"/><circle cx="83" cy="97" r="2.6" fill="#fff"/><circle cx="123" cy="97" r="2.6" fill="#fff"/>`
    + `<path d="${brows}" ${S} fill="none"/>${nose}${mou}${r.over || ''}</svg>`;
}
