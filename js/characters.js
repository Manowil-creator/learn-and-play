export const LEVELS = [
  { name: 'Principiante', icon: 'seedling', stars: 0 },
  { name: 'Explorador de palabras', icon: 'compass', stars: 20 },
  { name: 'Héroe en prácticas', icon: 'muscle', stars: 50 },
  { name: 'Gran hablante', icon: 'microphone', stars: 100 },
  { name: 'Campeón de inglés', icon: 'trophy', stars: 180 },
];
export const CHARACTERS = [
  { id: 'captain', name: 'Captain Word', stars: 0 },
  { id: 'fox', name: 'Super Fox', stars: 25 },
  { id: 'cat', name: 'Astro Cat', stars: 60 },
  { id: 'dino', name: 'Dino Hero', stars: 120 },
  { id: 'dragon', name: 'Dragon Knight', stars: 220 },
];

const face = (x, y, skin = '#ffd6a5') => `<circle cx="${x - 18}" cy="${y}" r="6" fill="#17324f"/><circle cx="${x + 18}" cy="${y}" r="6" fill="#17324f"/><circle cx="${x - 16}" cy="${y - 2}" r="2" fill="#fff"/><circle cx="${x + 20}" cy="${y - 2}" r="2" fill="#fff"/><path d="M${x - 13} ${y + 17} Q${x} ${y + 29} ${x + 13} ${y + 17}" stroke="#17324f" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="${x - 34}" cy="${y + 14}" r="8" fill="#ffafcc" opacity=".75"/><circle cx="${x + 34}" cy="${y + 14}" r="8" fill="#ffafcc" opacity=".75"/>`;

export function characterArt(id, cls = 'character-art') {
  const art = {
    captain: `<path d="M70 88C22 112 20 178 56 220c24-34 54-42 76-76z" fill="#ef476f"/><circle cx="168" cy="70" r="44" fill="#ffd6a5"/><path d="M124 62q44-56 90 0-22-20-45-14-24-6-45 14" fill="#243b53"/><path d="M128 68q40-17 80 0l-8 26q-32-13-64 0z" fill="#118ab2"/>${face(168, 78)}<path d="M116 114q52-20 104 0l-14 80q-38 18-76 0z" fill="#4361ee"/><path d="M168 118l18 34h-36z" fill="#ffd166"/><path d="M120 126L58 164l18 26 54-28zM216 126l62-34 16 28-66 40z" fill="#4361ee"/><circle cx="66" cy="184" r="18" fill="#ffd6a5"/><circle cx="286" cy="106" r="18" fill="#ffd6a5"/><path d="M140 194l-18 40h34l12-30 18 30h32l-24-44z" fill="#073b4c"/>`,
    fox: `<path d="M62 150q-48 34-18 76 42-8 66-48z" fill="#fb8500"/><path d="M44 226q22-28 46-34-8 28-46 34" fill="#fff"/><path d="M104 58l-24-42 58 24zM232 58l24-42-58 24z" fill="#fb8500"/><path d="M106 50l-12-24 34 14zM230 50l12-24-34 14z" fill="#ffb703"/><ellipse cx="168" cy="96" rx="72" ry="64" fill="#fb8500"/><path d="M104 116q64 58 128 0-12 58-64 58t-64-58" fill="#fff3e2"/>${face(168, 92)}<ellipse cx="168" cy="126" rx="13" ry="9" fill="#17324f"/><path d="M116 158q52-18 104 0l-12 48q-40 16-80 0z" fill="#7209b7"/><path d="M168 164l16 28h-32z" fill="#ffd166"/><path d="M122 170l-52 28 16 24 48-26zM214 170l54-24 14 26-58 30z" fill="#7209b7"/><circle cx="78" cy="214" r="16" fill="#fb8500"/><circle cx="276" cy="164" r="16" fill="#fb8500"/>`,
    cat: `<circle cx="168" cy="96" r="82" fill="#caf0f8" opacity=".72"/><circle cx="168" cy="96" r="82" fill="none" stroke="#fff" stroke-width="10"/><path d="M112 66l-16-34 42 20zM224 66l16-34-42 20z" fill="#8ecae6"/><ellipse cx="168" cy="104" rx="62" ry="56" fill="#e0fbfc"/><path d="M112 82q18-20 38-8M186 74q20-12 38 8" stroke="#90e0ef" stroke-width="10" fill="none"/>${face(168, 100, '#e0fbfc')}<path d="M160 122h16l-8 10z" fill="#ef476f"/><path d="M116 164q52-18 104 0l-10 58H126z" fill="#fff"/><rect x="146" y="176" width="44" height="30" rx="8" fill="#4361ee"/><circle cx="158" cy="191" r="6" fill="#ef476f"/><circle cx="178" cy="191" r="6" fill="#06d6a0"/><path d="M120 176l-54 20 14 26 52-22zM216 176l56-28 14 26-60 32z" fill="#e0fbfc"/><circle cx="76" cy="214" r="16" fill="#fff"/><circle cx="282" cy="162" r="16" fill="#fff"/><circle cx="52" cy="48" r="7" fill="#ffd166"/><circle cx="292" cy="58" r="9" fill="#ffd166"/><circle cx="270" cy="24" r="5" fill="#fff"/>`,
    dino: `<path d="M72 178q-58 8-52 48 48 10 88-22z" fill="#2a9d8f"/><path d="M132 42l22-28 18 34 24-24 12 38" fill="#ffd166"/><ellipse cx="176" cy="104" rx="76" ry="70" fill="#06d6a0"/><ellipse cx="196" cy="132" rx="48" ry="38" fill="#d8f3dc"/>${face(176, 96)}<circle cx="214" cy="124" r="5" fill="#17324f"/><circle cx="234" cy="124" r="5" fill="#17324f"/><path d="M118 160q58-20 116 0l-14 58q-44 16-88 0z" fill="#ef476f"/><path d="M176 166l18 30h-36z" fill="#ffd166"/><path d="M126 176l-50 24 16 24 46-24zM226 176l52-20 14 26-56 26z" fill="#06d6a0"/><circle cx="84" cy="216" r="17" fill="#06d6a0"/><circle cx="286" cy="174" r="17" fill="#06d6a0"/>`,
    dragon: `<path d="M104 118C48 74 24 92 18 142c38 6 62 24 84 52zM232 118c56-44 80-26 86 24-38 6-62 24-84 52z" fill="#9d4edd"/><path d="M118 54l-18-38 44 24zM218 54l18-38-44 24z" fill="#ffd166"/><ellipse cx="168" cy="104" rx="70" ry="64" fill="#7209b7"/><path d="M112 128q56 48 112 0-10 46-56 46t-56-46" fill="#e0aaff"/>${face(168, 98)}<circle cx="150" cy="132" r="5" fill="#17324f"/><circle cx="186" cy="132" r="5" fill="#17324f"/><path d="M138 150l10 16 10-16M178 150l10 16 10-16" fill="#fff"/><path d="M116 164q52-18 104 0l-12 54q-40 16-80 0z" fill="#4361ee"/><path d="M168 170l18 30h-36z" fill="#ffd166"/><path d="M122 178l-52 22 16 24 48-24zM214 178l54-22 14 26-58 28z" fill="#7209b7"/><circle cx="78" cy="216" r="16" fill="#7209b7"/><circle cx="280" cy="174" r="16" fill="#7209b7"/>`,
  };
  return `<svg class="${cls}" viewBox="0 0 336 250" role="img" aria-label="Personaje de dibujos animados">${art[id] || art.captain}</svg>`;
}
