// Ilustraciones de los rivales de la Copa Estrella (SVG, estilo cómic: contorno grueso, trama de puntos y expresiones).
// rivalSVG(id, tamaño, ánimo): id = rival de campeonatos.js; ánimo = 'mad' (reto), 'smirk' (gana el rival), 'sad' (pierde) o 'feliz' (en los cuentos).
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

// ---------- Rivales de las demás copas ----------
// Además de lo anterior: cab = cabeza propia, ec = color de orejas, ojo = 'uno', bigotes.
const cab = (d, c) => `<path d="${d}" fill="${c}" ${S}/>`, el = (x, y, rx, ry, f, w = 6) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${w ? st(w) : ''}/>`, li = (d, w = 5, c = K) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const corona = (n, r1, r2, x, y, ky = 1) => 'M' + Array.from({ length: n * 2 }, (_, i) => { const a = i * Math.PI / n - Math.PI / 2, r = i % 2 ? r1 : r2; return `${(x + Math.cos(a) * r).toFixed(1)} ${(y + Math.sin(a) * r * ky).toFixed(1)}`; }).join('L') + 'Z';
const BIGOTES = li('M56 128L22 120M56 138L20 141M144 128L178 120M144 138L180 141', 4);
Object.assign(R, {
  // Copa del Gran Azul
  medusa: { n: 'Lumi la Medusa', c: '#f783ac', f: '#ffc2d6', nose: 'none',
    back: [52, 76, 100, 124, 148].map((x, i) => li(`M${x} 146Q${x + (i % 2 ? 14 : -14)} 166 ${x} 178T${x} 196`, 13) + li(`M${x} 146Q${x + (i % 2 ? 14 : -14)} 166 ${x} 178T${x} 196`, 5, '#ffc2d6')).join(''),
    cab: cab('M32 132Q26 30 100 30Q174 30 168 132Q166 160 146 154Q134 170 118 160Q100 174 82 160Q66 170 54 154Q34 160 32 132Z', '#f783ac') + el(68, 58, 9, 6, '#ffe3ec', 0) + el(138, 66, 6, 4, '#ffe3ec', 0) + el(118, 48, 5, 4, '#ffe3ec', 0) },
  erizo: { n: 'Púas el Erizo', c: '#7048e8', f: '#b197fc', nose: 'none', back: cab(corona(18, 66, 96, 100, 106, .95), '#4c2fb0') },
  ballena: { n: 'Ballena Cantora', c: '#339af0', f: '#e7f5ff', nose: 'none',
    back: li('M100 50Q100 22 76 18M100 50Q100 22 124 18', 14) + li('M100 50Q100 22 76 18M100 50Q100 22 124 18', 6, '#a5d8ff') + cab('M152 140Q186 132 184 100Q198 108 198 122Q200 156 154 164Z', '#1c7ed6'),
    cab: el(100, 108, 74, 58, '#339af0'), mid: el(100, 138, 56, 26, '#e7f5ff', 0) + li('M74 156L72 146M100 162V152M126 156L128 146', 4, '#74c0fc') },
  payaso: { n: 'Pepo Pez Payaso', c: '#ff7b00', f: '#ffb35c', nose: 'none',
    back: cab('M72 56Q92 14 134 34L122 62Z', '#ff9f43') + cab('M40 96Q2 78 8 116Q14 144 42 130Z', '#ff9f43') + cab('M160 96Q198 78 192 116Q186 144 158 130Z', '#ff9f43'),
    mid: `<path d="M86 50Q100 46 114 50L108 80H92Z" fill="#fff" ${st(4)}/><path d="M44 78Q34 106 46 136L60 146Q48 106 60 62Z" fill="#fff" ${st(4)}/><path d="M156 78Q166 106 154 136L140 146Q152 106 140 62Z" fill="#fff" ${st(4)}/>` },
  cangrejo: { n: 'Pinzas el Cangrejo', c: '#f03e3e', f: '#ff8787', nose: 'none',
    back: li('M50 140L22 160M54 152L32 180M150 140L178 160M146 152L168 180', 12) + li('M50 140L22 160M54 152L32 180M150 140L178 160M146 152L168 180', 4, '#f03e3e') + li('M48 96L30 66M152 96L170 66', 16) + li('M48 96L30 66M152 96L170 66', 6, '#f03e3e')
      + cab('M32 74Q-4 62 8 24Q14 8 32 8L28 34L50 16Q62 46 44 66Z', '#f03e3e') + cab('M168 74Q204 62 192 24Q186 8 168 8L172 34L150 16Q138 46 156 66Z', '#f03e3e'),
    cab: el(100, 110, 72, 52, '#f03e3e') },
  tiburon: { n: 'Turbo el Tiburón', c: '#74889c', f: '#f1f5f9', nose: 'none', back: cab('M76 62Q84 14 126 6Q116 34 130 62Z', '#74889c') + cab('M42 116L6 150L48 146Z', '#74889c') + cab('M158 116L194 150L152 146Z', '#74889c'),
    mid: el(100, 132, 50, 27, '#f1f5f9', 0) + li('M46 118L54 124M44 128L53 132M154 118L146 124M156 128L147 132', 4) + `<path d="M84 142L90 153L96 146L102 156L108 146L114 152L119 141Z" fill="#fff" ${st(3)}/>` },
  globo: { n: 'Don Pez Globo', c: '#ffd43b', f: '#fff9db', nose: 'none', back: cab(corona(13, 68, 90, 100, 106, .98), '#f59f00') + cab('M36 108L4 88L8 134Z', '#ff922b') + cab('M164 108L196 88L192 134Z', '#ff922b'),
    cab: el(100, 106, 70, 64, '#ffd43b'), over: el(60, 124, 9, 6, '#ffa8a8', 0) + el(140, 124, 9, 6, '#ffa8a8', 0) + li('M42 74Q100 46 158 74', 15) + li('M42 74Q100 46 158 74', 7, '#4dabf7') },
  orca: { n: 'Capitana Orca', c: '#2b3a55', f: '#ffffff', nose: 'none', mad: 1,
    mid: el(72, 92, 27, 29, '#fff', 0) + el(128, 92, 27, 29, '#fff', 0) + el(100, 138, 48, 24, '#fff', 0),
    over: `<path d="M26 66Q50 62 58 30Q100 -6 142 30Q150 62 174 66Q100 42 26 66Z" fill="#c92a2a" ${S}/><path d="M26 66Q100 42 174 66L168 76Q100 54 32 76Z" fill="#ffd43b" ${st(4)}/>` + el(100, 32, 12, 10, '#fff', 4) + el(96, 32, 2.5, 3, K, 0) + el(104, 32, 2.5, 3, K, 0) + `<rect x="94" y="39" width="12" height="7" rx="2" fill="#fff" ${st(3)}/>` },
  // Copa Aurora Polar
  zorra: { n: 'Nieves, Zorra Ártica', c: '#f1f5fb', f: '#ffffff', ear: 'point', ei: '#a5d8ff', nose: 'mam', mid: `<path d="M38 112L58 146L82 128Z M162 112L142 146L118 128Z" fill="#d0ebff" ${st(4)}/>`,
    over: `<path d="M46 158Q100 186 154 158L160 176Q100 206 40 176Z" fill="#f06595" ${S}/><path d="M126 176L148 200L124 200Z" fill="#f06595" ${st(5)}/>` },
  pinguino: { n: 'Patín el Pingüino', c: '#343a5e', f: '#ffffff', nose: 'beak', mid: el(76, 104, 31, 35, '#fff', 0) + el(124, 104, 31, 35, '#fff', 0) + el(100, 134, 44, 25, '#fff', 0),
    over: `<path d="M40 70Q46 12 100 12Q154 12 160 70Z" fill="#ff922b" ${S}/><path d="M66 24L60 66M100 14V64M134 24L140 66" ${st(4)} fill="none"/><rect x="32" y="60" width="136" height="18" rx="9" fill="#ffe066" ${S}/>` + el(100, 10, 13, 10, '#ffe066') + el(58, 128, 8, 5, '#ffa8a8', 0) + el(142, 128, 8, 5, '#ffa8a8', 0) },
  morsa: { n: 'Doña Morsa', c: '#a9745b', f: '#e8cdb5', nose: 'mam', cab: el(100, 108, 70, 60, '#a9745b'),
    over: `<path d="M74 140Q70 176 82 188Q92 170 91 142Z M126 140Q130 176 118 188Q108 170 109 142Z" fill="#fff" ${st(5)}/>` + el(80, 134, 23, 16, '#e8cdb5', 5) + el(120, 134, 23, 16, '#e8cdb5', 5) + el(100, 121, 11, 8, K, 0) + [70, 80, 90, 110, 120, 130].map(x => el(x, 135, 2, 2, K, 0)).join('') + `<path d="M66 52Q100 26 134 52Q146 34 124 26Q100 10 76 26Q54 34 66 52Z" fill="#845ef7" ${S}/>` },
  reno: { n: 'Trueno el Reno', c: '#a0673f', f: '#e6c49f', nose: 'none',
    back: li('M66 60Q44 44 40 8M50 40L22 34M44 24L62 10M134 60Q156 44 160 8M150 40L178 34M156 24L138 10', 15) + li('M66 60Q44 44 40 8M50 40L22 34M44 24L62 10M134 60Q156 44 160 8M150 40L178 34M156 24L138 10', 6, '#d9a066') + cab('M44 82Q4 68 10 92Q20 112 46 102Z', '#a0673f') + cab('M156 82Q196 68 190 92Q180 112 154 102Z', '#a0673f'),
    over: el(100, 120, 17, 14, '#f03e3e') + el(94, 115, 4, 3, '#fff', 0) },
  husky: { n: 'Kira la Husky', c: '#5c6f8f', f: '#ffffff', ear: 'point', ei: '#ffc9c9', nose: 'mam', mid: `<path d="M100 72Q84 62 62 80Q42 104 58 140Q80 164 100 162Q120 164 142 140Q158 104 138 80Q116 62 100 72Z" fill="#fff"/>`,
    over: li('M40 74Q100 40 160 74', 17) + li('M40 74Q100 40 160 74', 8, '#ff6b6b') + el(78, 58, 17, 13, '#74c0fc', 5) + el(122, 58, 17, 13, '#74c0fc', 5) + `<path d="M106 148Q118 150 118 160Q117 172 109 172Q102 171 103 154Z" fill="#ff8787" ${st(4)}/>` },
  oso: { n: 'Bruno el Oso Polar', c: '#f8f9fa', f: '#ffffff', ear: 'round', ei: '#ffc9c9', nose: 'mam', mid: el(100, 130, 36, 26, '#e9f3fb', 4),
    over: `<path d="M64 54Q48 24 74 20Q84 0 102 10Q124 0 130 20Q154 26 136 54Z" fill="#fff" ${S}/><rect x="62" y="48" width="76" height="16" rx="6" fill="#74c0fc" ${S}/>` + el(56, 124, 8, 5, '#ffa8a8', 0) + el(144, 124, 8, 5, '#ffa8a8', 0) },
  foca: { n: 'Flora la Foca', c: '#94a7bd', f: '#eef3f8', nose: 'mam', back: el(100, 26, 24, 23, '#fff') + `<path d="M100 14L111 22L107 35H93L89 22Z" fill="${K}"/>` + li('M100 14V4M111 22L122 18M107 35L114 46M93 35L86 46M89 22L78 18', 3),
    over: BIGOTES + el(62, 72, 6, 4, '#6b8098', 0) + el(134, 66, 7, 5, '#6b8098', 0) + el(148, 80, 4, 3, '#6b8098', 0) },
  yeti: { n: 'Rey Yeti', c: '#a5d8ff', f: '#e7f5ff', nose: 'none', mad: 1, back: cab('M52 66Q18 58 20 18Q42 44 72 46Z', '#ffe8b8') + cab('M148 66Q182 58 180 18Q158 44 128 46Z', '#ffe8b8'),
    cab: cab(corona(20, 66, 79, 100, 110, .88), '#a5d8ff') + el(100, 108, 50, 44, '#e7f5ff', 4), over: `<path d="M86 146L91 158L97 148ZM106 149L112 158L117 145Z" fill="#fff" ${st(3)}/><path d="M62 54L66 16L84 38L100 6L116 38L134 16L138 54Q100 42 62 54Z" fill="#4dabf7" ${S}/>` + el(100, 36, 5, 6, '#fff', 0) },
  // Copa de los Sabios
  elefanta: { n: 'Memo la Elefanta', c: '#a3b1c6', f: '#c9d3e2', nose: 'none', back: cab('M58 62Q0 34 4 92Q8 146 56 138Z', '#a3b1c6') + cab('M142 62Q200 34 196 92Q192 146 144 138Z', '#a3b1c6') + el(32, 94, 15, 26, '#ffc2d6', 0) + el(168, 94, 15, 26, '#ffc2d6', 0),
    over: `<path d="M84 118Q100 108 116 118Q118 148 130 160Q146 166 150 152L164 160Q156 190 126 184Q92 178 84 118Z" fill="#a3b1c6" ${S}/>` + li('M91 136L112 134M96 152L117 146', 4) + el(100, 54, 15, 11, '#ff8787', 5) + li('M100 44V38', 4) },
  camaleon: { n: 'Camaleón Camilo', c: '#51cf66', f: '#b2f2bb', nose: 'none', back: cab('M56 66Q70 4 128 18Q152 30 144 66Z', '#fcc419') + li('M84 26L88 54M110 20L108 52M132 30L124 56', 4),
    mid: `<path d="M40 88L58 100L38 112Z M160 88L142 100L162 112Z" fill="#ff6b6b" ${st(3)}/>` + el(76, 98, 24, 26, '#ffa94d', 5) + el(124, 98, 24, 26, '#4dabf7', 5) },
  loro: { n: 'Loro Repite', c: '#fa5252', f: '#ffffff', nose: 'beak', back: cab('M88 58Q58 30 74 4Q90 14 98 36Q98 8 120 0Q126 22 112 42Q126 24 146 28Q142 50 116 60Z', '#ffd43b') + cab('M44 124Q8 134 14 176Q44 178 66 156Z', '#4dabf7') + cab('M156 124Q192 134 186 176Q156 178 134 156Z', '#4dabf7'),
    mid: el(76, 102, 27, 29, '#fff', 0) + el(124, 102, 27, 29, '#fff', 0) },
  arana: { n: 'Tejedora la Araña', c: '#be4bdb', f: '#e5a8f2', nose: 'none', back: ['M46 84L14 50L4 74', 'M42 104L6 98L0 124', 'M44 124L12 140L12 166', 'M54 142L32 172L38 194', 'M154 84L186 50L196 74', 'M158 104L194 98L200 124', 'M156 124L188 140L188 166', 'M146 142L168 172L162 194'].map(d => li(d, 11) + li(d, 3, '#be4bdb')).join(''),
    over: el(82, 66, 7, 8, '#fff', 4) + el(118, 66, 7, 8, '#fff', 4) + el(83, 68, 3, 3, K, 0) + el(117, 68, 3, 3, K, 0) + `<path d="M90 146L94 158L98 148ZM103 148L108 158L112 145Z" fill="#fff" ${st(3)}/>` },
  panda: { n: 'Panda Ábaco', c: '#ffffff', f: '#f1f3f5', ear: 'round', ec: '#2b2d42', ei: '#495057', nose: 'mam', mid: `<ellipse cx="74" cy="102" rx="24" ry="28" transform="rotate(18 74 102)" fill="#495078"/><ellipse cx="126" cy="102" rx="24" ry="28" transform="rotate(-18 126 102)" fill="#495078"/>`,
    over: li('M54 176H146', 7) + [66, 82, 98].map(x => el(x, 176, 8, 11, '#ff922b', 4)).join('') + [122, 138].map(x => el(x, 176, 8, 11, '#4dabf7', 4)).join('') + li('M150 62Q176 40 170 18', 8) + li('M150 62Q176 40 170 18', 3, '#69db7c') + `<path d="M170 30Q190 20 194 34Q182 42 170 30Z" fill="#69db7c" ${st(3)}/>` },
  leon: { n: 'Maestro León', c: '#ffc078', f: '#fff4e6', ear: 'round', ei: '#ffa8a8', nose: 'mam', mad: 1, back: cab(corona(16, 78, 97, 100, 106, .95), '#d9480f'),
    over: BIGOTES + `<path d="M46 52L100 28L154 52L100 74Z" fill="#364fc7" ${S}/>` + li('M150 54V84', 4, '#ffd43b') + el(150, 88, 6, 7, '#ffd43b', 3) },
  // Copa Galaxia
  marciano: { n: 'Zas el Marciano', c: '#69db7c', f: '#b2f2bb', nose: 'none', ojo: 'uno', back: li('M70 62Q60 34 42 22M130 62Q140 34 158 22', 7) + el(40, 20, 11, 11, '#ffd43b') + el(160, 20, 11, 11, '#ffd43b') + cab('M42 92Q6 78 14 108Q24 126 44 118Z', '#69db7c') + cab('M158 92Q194 78 186 108Q176 126 156 118Z', '#69db7c') },
  gluon: { n: 'Gluón el Moco', c: '#ff87c3', f: '#ffc9e3', nose: 'none', cab: cab('M30 160Q24 48 82 44Q92 22 112 40Q174 44 170 158Q170 186 154 180Q146 166 134 176Q124 194 110 180Q98 168 86 182Q70 194 62 176Q48 166 44 178Q32 186 30 160Z', '#ff87c3'),
    mid: el(62, 66, 10, 7, '#ffe3f1', 0) + el(50, 82, 4, 5, '#ffe3f1', 0) + el(146, 142, 8, 8, '#ffc9e3', 3) + el(50, 144, 6, 6, '#ffc9e3', 3) },
  tuerca: { n: 'Robot Tuerca', c: '#a9b8c9', f: '#dbe4ee', nose: 'none', back: li('M100 48V24', 8) + el(100, 18, 11, 11, '#ff6b6b') + `<rect x="18" y="84" width="24" height="40" rx="7" fill="#ffd43b" ${S}/><rect x="158" y="84" width="24" height="40" rx="7" fill="#ffd43b" ${S}/>`,
    cab: `<rect x="36" y="46" width="128" height="122" rx="24" fill="#a9b8c9" ${S}/><rect x="50" y="72" width="100" height="50" rx="16" fill="#3b4a6b" ${st(5)}/><rect x="68" y="130" width="64" height="28" rx="9" fill="#dbe4ee" ${st(4)}/>` + [[48, 58], [152, 58], [48, 156], [152, 156]].map(([x, y]) => el(x, y, 4, 4, '#fff', 3)).join('') },
  gata: { n: 'Gata Cósmica', c: '#9775fa', f: '#e5dbff', ear: 'point', ei: '#ffc2d6', nose: 'mam', mid: `<path d="M100 54L104 64L115 65L107 72L109 82L100 77L91 82L93 72L85 65L96 64Z" fill="#ffd43b" ${st(3)}/>`,
    over: BIGOTES + `<ellipse cx="100" cy="100" rx="92" ry="88" fill="#d0ebff" fill-opacity=".2" ${st(5)}/>` + li('M30 66Q44 36 72 26', 7, '#fff') + `<path d="M40 172H160L168 196H32Z" fill="#ff922b" ${S}/>` },
  zum: { n: 'Piloto Zum', c: '#ffd43b', f: '#fff3bf', nose: 'none', back: `<path d="M34 156Q28 20 100 20Q172 20 166 156Z" fill="#c5f6fa" ${S}/>` + li('M54 74Q64 44 86 36', 6, '#fff'),
    cab: el(100, 108, 54, 52, '#ffd43b'), over: `<path d="M4 172Q18 150 60 154Q100 162 140 154Q182 150 196 172Q178 198 100 198Q22 198 4 172Z" fill="#748ffc" ${S}/>` + [40, 70, 100, 130, 160].map((x, i) => el(x, 178 + (i % 2 ? 2 : 0), 7, 6, i % 2 ? '#ff6b6b' : '#ffe066', 3)).join('') + li('M100 58Q104 42 118 40', 5) + el(120, 40, 5, 5, '#ff6b6b', 4) },
  planeta: { n: 'Planeta Gol', c: '#ff922b', f: '#ffc078', nose: 'none', back: `<ellipse cx="100" cy="112" rx="96" ry="26" transform="rotate(-12 100 112)" fill="none" stroke="${K}" stroke-width="22"/><ellipse cx="100" cy="112" rx="96" ry="26" transform="rotate(-12 100 112)" fill="none" stroke="#ffe066" stroke-width="12"/>`,
    cab: el(100, 104, 66, 66, '#ff922b'), mid: `<path d="M52 60Q100 76 148 60L156 72Q100 90 44 72Z" fill="#f76707"/><path d="M46 144Q100 164 154 144L142 156Q100 172 58 156Z" fill="#f76707"/>` + el(132, 126, 9, 6, '#e8590c', 0) + el(60, 128, 6, 4, '#e8590c', 0) },
  cometa: { n: 'Cometa Chispa', c: '#ffe066', f: '#fff9db', nose: 'none', back: cab('M48 146Q16 110 38 62Q42 78 54 78Q46 34 84 4Q82 34 98 42Q108 18 138 8Q128 34 146 54Q160 48 164 32Q188 92 152 146Z', '#ff6b35') + `<path d="M62 120Q42 84 66 56Q74 68 82 62Q82 40 96 50Q108 60 116 44Q124 62 138 72Q152 90 138 124Z" fill="#ffa94d"/>`,
    cab: el(100, 116, 60, 54, '#ffe066'), mid: el(58, 126, 9, 6, '#ff8787', 0) + el(142, 126, 9, 6, '#ff8787', 0) },
  dragon: { n: 'Dragón Nebulosa', c: '#7c5cfa', f: '#c5b5ff', nose: 'none', mad: 1, back: cab('M60 66Q30 50 34 8Q58 24 80 50Z', '#ffe8b8') + cab('M140 66Q170 50 166 8Q142 24 120 50Z', '#ffe8b8') + cab('M46 102L4 76L14 104L0 118L20 126L14 146L50 134Z', '#4dd4ff') + cab('M154 102L196 76L186 104L200 118L180 126L186 146L150 134Z', '#4dd4ff'),
    mid: el(100, 132, 44, 27, '#c5b5ff', 4) + el(88, 120, 4, 5, K, 0) + el(112, 120, 4, 5, K, 0) + `<path d="M84 142L89 155L95 146ZM107 148L113 157L119 143Z" fill="#fff" ${st(3)}/>`,
    over: `<path d="M100 24L108 42L128 44L113 56L118 74L100 64L82 74L87 56L72 44L92 42Z" fill="#ffd43b" ${S}/>` + [[52, 88], [146, 78], [150, 92], [58, 76]].map(([x, y]) => el(x, y, 2.5, 2.5, '#fff', 0)).join('') },
});
export const RIVALES = Object.keys(R);
export function rivalSVG(id, size = 160, mood = 'mad') {
  const r = R[id]; if (!r) return '';
  const n = ++uid, brows = r.ojo === 'uno' ? (mood === 'sad' ? 'M76 62Q100 50 124 62' : 'M74 58L100 64L126 58') : mood === 'sad' ? 'M58 94 L90 80 M142 94 L110 80' : mood === 'feliz' ? 'M60 76 Q76 66 92 74 M140 76 Q124 66 108 74' : mood === 'smirk' ? 'M58 84 L90 88 M142 76 L110 90' : (r.mad ? 'M56 74 L92 92 M144 74 L108 92' : 'M58 80 L90 90 M142 80 L110 90');
  const mouth = mood === 'sad' ? 'M84 150 Q104 132 122 148' : 'M82 140 Q104 156 124 134';
  const nose = r.nose === 'mam' ? `<ellipse cx="100" cy="124" rx="10" ry="7" fill="${K}"/>` : r.nose === 'beak' ? `<path d="M82 116 L118 116 L100 148Z" fill="#ffb703" ${S}/>`
    : r.nose === 'snout' ? `<path d="M72 120 Q100 104 128 120 L116 152 Q100 160 84 152Z" fill="${r.f}" ${S}/><ellipse cx="100" cy="120" rx="11" ry="8" fill="${K}"/><path d="M92 152 L96 164 L101 152 M99 152 L104 164 L109 152" fill="#fff" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>` : '';
  const eyes = r.ojo === 'uno' ? `<ellipse cx="100" cy="92" rx="27" ry="28" fill="#fff" ${S}/><circle cx="100" cy="${mood === 'sad' ? 101 : 95}" r="13" fill="${K}"/><circle cx="106" cy="89" r="4.5" fill="#fff"/>` : `<g ${S}><ellipse cx="76" cy="98" rx="14" ry="17" fill="#fff"/><ellipse cx="124" cy="98" rx="14" ry="17" fill="#fff"/></g><circle cx="${mood === 'sad' ? 79 : 80}" cy="${mood === 'sad' ? 105 : 101}" r="7" fill="${K}"/><circle cx="${mood === 'sad' ? 121 : 120}" cy="${mood === 'sad' ? 105 : 101}" r="7" fill="${K}"/><circle cx="83" cy="97" r="2.6" fill="#fff"/><circle cx="123" cy="97" r="2.6" fill="#fff"/>`;
  const mou = (r.nose === 'beak' || r.nose === 'snout') ? '' : `<path d="${mouth}" ${S} fill="none"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="${size}" height="${size}" role="img" aria-label="${r.n}"><defs><pattern id="rv${n}" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.7" fill="${K}" opacity=".38"/></pattern></defs>`
    + `${r.back || ''}${EARS[r.ear || 'none'](r.ec || r.c, r.ei || '#ffb4a2')}${r.cab || `<ellipse cx="100" cy="106" rx="64" ry="58" fill="${r.c}" ${S}/><ellipse cx="100" cy="126" rx="38" ry="28" fill="${r.f}"/>`}<path d="M100 164 Q160 152 163 104 Q144 146 100 164Z" fill="url(#rv${n})"/>${r.mid || ''}`
    + eyes
    + `<path d="${brows}" ${S} fill="none"/>${nose}${mou}${r.over || ''}</svg>`;
}

// ---------- Trofeos ---------- (gris si aún no se ha ganado)
const TROFEO = {
  valle: ['#ffc62e', '#ff922b', '<path d="M100 48L109 68L131 70L114 84L120 106L100 94L80 106L86 84L69 70L91 68Z" fill="#fff" stroke="#1d1440" stroke-width="5" stroke-linejoin="round"/>'],
  mar: ['#38d9e8', '#1c7ed6', '<path d="M66 92Q66 50 100 50Q134 50 134 92Q100 110 66 92Z" fill="#ffc2d6" stroke="#1d1440" stroke-width="5" stroke-linejoin="round"/><path d="M100 52V98M84 56L78 96M116 56L122 96" stroke="#1d1440" stroke-width="3.5"/><circle cx="100" cy="94" r="12" fill="#fff" stroke="#1d1440" stroke-width="5"/>'],
  hielo: ['#c3e8ff', '#74a9ff', '<path d="M100 46V108M73 61L127 93M127 61L73 93M90 52L100 60L110 52M90 102L100 94L110 102" stroke="#1d1440" stroke-width="13" stroke-linecap="round" fill="none"/><path d="M100 46V108M73 61L127 93M127 61L73 93M90 52L100 60L110 52M90 102L100 94L110 102" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/>'],
  sabios: ['#69db7c', '#2f9e44', '<path d="M100 58Q82 46 62 54V98Q82 92 100 104Q118 92 138 98V54Q118 46 100 58Z" fill="#fff" stroke="#1d1440" stroke-width="5" stroke-linejoin="round"/><path d="M100 58V104M72 66Q82 64 90 69M72 78Q82 76 90 81M128 66Q118 64 110 69M128 78Q118 76 110 81" stroke="#1d1440" stroke-width="4" fill="none" stroke-linecap="round"/>'],
  espacio: ['#b197fc', '#5f3dc4', '<ellipse cx="100" cy="78" rx="44" ry="12" transform="rotate(-18 100 78)" fill="none" stroke="#1d1440" stroke-width="13"/><circle cx="100" cy="78" r="24" fill="#ff922b" stroke="#1d1440" stroke-width="5"/><path d="M57 88Q62 104 102 90Q142 76 142 62" fill="none" stroke="#ffe066" stroke-width="6" stroke-linecap="round"/>'],
  liga: ['#ffd8a8', '#e8590c', '<path d="M100 46L132 56V80Q130 102 100 112Q70 102 68 80V56Z" fill="#4dabf7" stroke="#1d1440" stroke-width="5" stroke-linejoin="round"/><path d="M84 88V74M100 88V62M116 88V80" stroke="#fff" stroke-width="10" stroke-linecap="round"/>'],
  rayo: ['#ffe066', '#f03e3e', '<path d="M110 44L74 84H96L88 114L128 72H105Z" fill="#fff" stroke="#1d1440" stroke-width="5" stroke-linejoin="round"/>'],
};
export const TROFEOS = Object.keys(TROFEO);
export function trofeoSVG(id, size = 100, ganado = true) {
  const t = TROFEO[id]; if (!t) return '';
  const n = ++uid;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="${size}" height="${size}" aria-hidden="true"${ganado ? '' : ' class="sin-ganar"'}><defs><linearGradient id="tr${n}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${t[0]}"/><stop offset="1" stop-color="${t[1]}"/></linearGradient></defs>`
    + `<path d="M50 44Q10 36 18 74Q26 106 66 108M150 44Q190 36 182 74Q174 106 134 108" fill="none" stroke="${K}" stroke-width="20" stroke-linecap="round"/><path d="M50 44Q10 36 18 74Q26 106 66 108M150 44Q190 36 182 74Q174 106 134 108" fill="none" stroke="${t[0]}" stroke-width="9" stroke-linecap="round"/>`
    + `<path d="M88 132H112L116 160H84Z" fill="${t[1]}" ${S}/><path d="M44 26H156Q160 116 118 136Q100 144 82 136Q40 116 44 26Z" fill="url(#tr${n})" ${S}/><path d="M58 38Q58 84 72 108" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="7" stroke-linecap="round"/><rect x="36" y="18" width="128" height="16" rx="8" fill="${t[0]}" ${S}/><rect x="58" y="158" width="84" height="26" rx="7" fill="#6b4226" ${S}/><rect x="80" y="166" width="40" height="9" rx="3" fill="#ffd43b"/>${t[2]}</svg>`;
}
