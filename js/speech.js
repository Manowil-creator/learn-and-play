// Dice varios trozos seguidos, cada uno en su idioma: decir(['Casi.', ['head', 'en-GB'], 'es cabeza.']). Lo que va suelto es español.
export function decir(partes) {
  if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') return; // algunos navegadores no la tienen
  try {
    speechSynthesis.cancel();
    for (const x of partes.filter(Boolean)) {
      const [texto, lang] = Array.isArray(x) ? x : [x, 'es-ES'];
      const u = new SpeechSynthesisUtterance(texto);
      u.lang = lang; u.rate = 0.9; speechSynthesis.speak(u);
    }
  } catch {}
}
export const speak = (texto, lang = 'en-GB') => decir([[texto, lang]]);
// Texto de pantalla → texto para leer en voz alta: sin etiquetas y con los signos dichos con palabras
export const paraVoz = s => String(s).replace(/<[^>]*>/g, ' ').replace(/ = \?/, '').replace(/−/g, ' menos ').replace(/×/g, ' por ').replace(/÷/g, ' entre ').replace(/≠/g, ' no es igual a ').replace(/＞/g, ' mayor que ').replace(/＜/g, ' menor que ').replace(/(\d)\.º/g, (_, n) => ['', 'primero', 'segundo', 'tercero', 'cuarto', 'quinto', 'sexto'][n] || n).replace(/_+/g, ' … ').replace(/[«»|▶◀✕]/g, '').replace(/\s+/g, ' ').trim();
