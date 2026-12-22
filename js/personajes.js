// Rivales de la Copa Estrella y mascota, en SVG con estilo cómic: trazo grueso, colores planos y sombreado de puntos (trama).
const O = '#1d1440';
const P = (d, f, w = 6) => `<path d="${d}" fill="${f}" stroke="${O}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const E = (x, y, rx, ry, f, w = 6) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${O}" stroke-width="${w}"/>`;
const L = (d, w = 6, c = O) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const eye = (x, y, r = 12, dx = 0) => E(x, y, r, r * 1.1, '#fff', 4) + `<circle cx="${x + dx}" cy="${y + 2}" r="${r * .5}" fill="${O}"/><circle cx="${x + dx + 2.5}" cy="${y - 1}" r="2.4" fill="#fff"/>`;
const brow = (x1, y1, x2, y2) => L(`M${x1} ${y1}L${x2} ${y2}`, 7);
const grin = (x, y, w, h = 10) => `<path d="M${x - w} ${y}Q${x} ${y + h * 2} ${x + w} ${y}Z" fill="#fff" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>`;
const nose = (x, y, r = 7, f = O) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .75}" fill="${f}"/>`;
const shade = (d = 'M100 176C152 176 178 140 172 100C162 148 132 168 100 176Z') => `<path d="${d}" fill="url(#ht)"/>`;
const wrap = body => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><pattern id="ht" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.5" fill="${O}" opacity=".25"/></pattern></defs>${body}</svg>`;

const R = {
  fruit: () => P('M40 66L48 24L84 50Z', '#8d99ae') + P('M160 66L152 24L116 50Z', '#8d99ae') + E(100, 110, 72, 62, '#adb5bd') + shade() +
    P('M32 98Q100 66 168 98Q164 130 128 126Q100 112 72 126Q36 130 32 98Z', '#343a40') + eye(72, 102, 11) + eye(128, 102, 11) + E(100, 138, 30, 22, '#f8f9fa') + nose(100, 128, 8) + grin(100, 144, 15, 7) + brow(58, 86, 84, 94) + brow(142, 86, 116, 94),
  bubbles: () => P('M38 74L30 16L88 52Z', '#f4a259') + P('M30 16L24 0L46 10Z', O) + P('M162 74L170 16L112 52Z', '#f4a259') + P('M170 16L176 0L154 10Z', O) +
    P('M30 116L6 128L34 140Z', '#f4a259') + P('M170 116L194 128L166 140Z', '#f4a259') + E(100, 110, 70, 60, '#f4a259') + shade() + L('M92 56L96 74M108 56L104 74M80 62L84 76M120 62L116 76', 5) +
    eye(72, 104, 12) + eye(128, 104, 12) + E(100, 138, 26, 18, '#ffe8d6') + nose(100, 126, 8, '#e5989b') + L('M100 134V142M86 146Q100 152 114 146', 4) + L('M64 134L30 126M64 142L28 146M136 134L170 126M136 142L172 146', 3),
  memory: () => E(100, 122, 68, 70, '#8d6e63') + P('M46 66L38 22L84 54Z', '#6d4c41') + P('M154 66L162 22L116 54Z', '#6d4c41') + E(100, 156, 38, 30, '#d7ccc8') + shade('M100 190C156 190 176 150 170 112C164 160 134 184 100 190Z') +
    E(70, 100, 28, 28, '#fff') + E(130, 100, 28, 28, '#fff') + `<circle cx="74" cy="102" r="12" fill="${O}"/><circle cx="126" cy="102" r="12" fill="${O}"/><circle cx="78" cy="97" r="4" fill="#fff"/><circle cx="130" cy="97" r="4" fill="#fff"/>` +
    L('M98 100H102', 5) + E(70, 100, 30, 30, 'none', 5) + E(130, 100, 30, 30, 'none', 5) + P('M90 116L110 116L100 140Z', '#ffb703') + L('M58 70Q72 62 84 72M142 70Q128 62 116 72', 6),
  simon: () => L('M70 60Q52 24 24 18', 6) + `<circle cx="22" cy="18" r="8" fill="#ffd23f" stroke="${O}" stroke-width="5"/>` + L('M130 60Q148 24 176 18', 6) + `<circle cx="178" cy="18" r="8" fill="#ffd23f" stroke="${O}" stroke-width="5"/>` +
    E(100, 114, 62, 58, '#80b918') + shade() + L('M34 112Q34 38 100 38Q166 38 166 112', 12) + L('M34 112Q34 40 100 40Q166 40 166 112', 5, '#4361ee') + E(34, 118, 14, 24, '#ff4d6d') + E(166, 118, 14, 24, '#ff4d6d') +
    P('M52 92H148V112Q148 126 130 126H118Q106 126 104 112H96Q94 126 82 126H70Q52 126 52 112Z', O) + L('M62 98L76 98M122 98L136 98', 4, '#90e0ef') + grin(100, 142, 22, 9),
  rope: () => ['48', '74', '100', '126', '152'].map((x, i) => { const s = i % 2 ? 1 : -1; return L(`M${x} 120Q${+x + 22 * s} 152 ${+x + 4 * s} 180`, 22) + L(`M${x} 120Q${+x + 22 * s} 152 ${+x + 4 * s} 180`, 12, '#9b5de5'); }).join('') +
    P('M28 124Q28 22 100 22Q172 22 172 124Z', '#9b5de5') + shade('M100 124C150 124 172 90 168 56C160 100 134 118 100 124Z') + `<circle cx="64" cy="48" r="7" fill="#c77dff"/><circle cx="140" cy="40" r="5" fill="#c77dff"/><circle cx="118" cy="62" r="4" fill="#c77dff"/>` +
    eye(74, 94, 15) + eye(126, 94, 15) + brow(54, 70, 88, 78) + brow(146, 70, 112, 78) + L('M82 124Q100 138 118 124', 6),
  sort: () => P('M148 160C204 146 214 60 158 38C176 88 150 104 126 112Z', '#b5651d') + L('M162 60C176 84 168 108 140 124', 4, '#e09f3e') + P('M52 72L44 32L82 58Z', '#c9893b') + P('M142 72L150 32L112 58Z', '#c9893b') + E(96, 114, 62, 56, '#c9893b') + shade('M96 170C146 170 156 136 152 104C146 148 124 164 96 170Z') +
    E(96, 136, 28, 20, '#f1d6a8') + eye(72, 104, 11) + eye(120, 104, 11) + nose(96, 128, 7) + `<rect x="87" y="140" width="18" height="20" rx="4" fill="#fff" stroke="${O}" stroke-width="5"/>` + L('M96 142V158', 3) + E(160, 168, 16, 14, '#8d5524') + P('M142 162Q160 140 178 162Z', '#5e3a1a'),
  g2048: () => E(100, 122, 80, 66, '#2d6a4f') + L('M60 104L82 84H118L140 104M82 84V62M118 84V62M60 104L50 134M140 104L150 134', 5, '#1b4332') + shade('M100 188C168 188 184 140 176 112C170 160 140 184 100 188Z') +
    E(100, 116, 46, 42, '#95d5b2') + eye(82, 110, 9) + eye(118, 110, 9) + E(82, 110, 20, 20, 'none', 5) + E(118, 110, 20, 20, 'none', 5) + L('M102 110H98', 4) + L('M82 136Q100 150 118 136', 5) +
    P('M44 66L100 42L156 66L100 86Z', O) + L('M156 66V92', 5, '#ffd23f') + `<circle cx="156" cy="96" r="6" fill="#ffd23f" stroke="${O}" stroke-width="3"/>`,
  penalties: () => P('M24 36L68 68Q100 60 132 68L176 36L168 112Q150 172 100 178Q50 172 32 112Z', '#f77f00') + P('M32 112Q50 172 100 178Q150 172 168 112Q140 144 100 136Q60 144 32 112Z', '#fff') + shade() + P('M30 42L58 64L38 88Z', O) + P('M170 42L142 64L162 88Z', O) +
    eye(74, 98, 11, 2) + eye(126, 98, 11, -2) + brow(56, 78, 88, 92) + brow(144, 78, 112, 92) + nose(100, 140, 9) + grin(100, 152, 18, 7) +
    P('M46 56Q100 -4 154 56Z', '#1d3557') + P('M40 58Q100 74 160 58L156 50Q100 62 44 50Z', '#14213d') + `<circle cx="100" cy="36" r="11" fill="#ffd23f" stroke="${O}" stroke-width="4"/>`,
  moto: () => `<g transform="rotate(-9 72 36)">${E(72, 34, 16, 44, '#f8f9fa')}${E(72, 38, 8, 30, '#ffafcc', 0)}</g><g transform="rotate(9 128 36)">${E(128, 34, 16, 44, '#f8f9fa')}${E(128, 38, 8, 30, '#ffafcc', 0)}</g>` +
    E(100, 122, 60, 54, '#f8f9fa') + shade('M100 176C150 176 164 144 158 112C152 152 130 170 100 176Z') + eye(76, 122, 11) + eye(124, 122, 11) + nose(100, 140, 7, '#ff6b9d') + `<rect x="92" y="150" width="16" height="16" rx="3" fill="#fff" stroke="${O}" stroke-width="4"/>` + L('M100 150V166', 3) +
    P('M42 100Q100 30 158 100Z', '#ef476f') + P('M104 44L90 74H104L96 102L122 66H108Z', '#ffd23f', 4) + E(60, 100, 14, 11, '#90e0ef', 4) + E(140, 100, 14, 11, '#90e0ef', 4),
  traffic: () => P('M22 24L66 66Q100 54 134 66L178 24L178 112Q170 170 100 180Q30 170 22 112Z', '#6c757d') + P('M34 44L58 66L36 92Z', '#ced4da') + P('M166 44L142 66L164 92Z', '#ced4da') + shade() +
    P('M60 118Q100 98 140 118Q134 170 100 172Q66 170 60 118Z', '#dee2e6') + eye(74, 92, 11) + eye(126, 92, 11) + `<circle cx="74" cy="94" r="5" fill="#ffd23f"/><circle cx="126" cy="94" r="5" fill="#ffd23f"/>` + brow(54, 70, 90, 86) + brow(146, 70, 110, 86) + nose(100, 124, 9) +
    grin(100, 140, 24, 11) + `<path d="M84 142L90 154L96 142M104 142L110 154L116 142" fill="#fff" stroke="${O}" stroke-width="3"/>` + P('M40 182Q100 198 160 182L160 194Q100 210 40 194Z', '#2b2d42', 5),
  bridge: () => P('M28 196Q38 150 70 148H130Q162 150 172 196Z', '#7f5539') + P('M60 148L70 178L100 160L130 178L140 148Z', '#f8f9fa', 5) + E(100, 104, 60, 58, '#f8f9fa') + shade() +
    P('M84 108Q100 96 116 108L112 150Q100 178 88 150Z', '#ffb703') + L('M100 112V146', 3) + eye(76, 96, 11, 3) + eye(124, 96, 11, -3) + `<circle cx="76" cy="98" r="5" fill="#ffd23f"/><circle cx="124" cy="98" r="5" fill="#ffd23f"/>` + brow(54, 70, 90, 88) + brow(146, 70, 110, 88) +
    P('M50 58L60 20L80 42L100 10L120 42L140 20L150 58Z', '#ffd23f') + `<circle cx="100" cy="42" r="6" fill="#ef476f" stroke="${O}" stroke-width="3"/><circle cx="72" cy="48" r="4" fill="#4361ee"/><circle cx="128" cy="48" r="4" fill="#4361ee"/>`,
  estrella: () => P('M100 12L125 68L188 74L140 116L156 178L100 144L44 178L60 116L12 74L75 68Z', '#ffd166', 7) + shade('M100 144L156 178L140 116L188 74L150 80C146 120 130 138 100 144Z') + eye(80, 96, 10) + eye(120, 96, 10) + `<circle cx="64" cy="118" r="8" fill="#ff8fa3"/><circle cx="136" cy="118" r="8" fill="#ff8fa3"/>` + L('M82 120Q100 140 118 120', 6),
};
export const PERSONAJES = Object.keys(R);
// retrato('fruit', 96, 'Pipo el Mapache') -> <svg> listo para insertar en HTML
export function retrato(key, size = 96, alt = '') {
  const f = R[key]; if (!f) return '';
  return wrap(f()).replace('<svg ', `<svg width="${size}" height="${size}" role="img" aria-label="${String(alt).replace(/[&<>"']/g, ' ')}" `);
}
