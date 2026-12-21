export function speak(text, lang = 'en-GB') {
  if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') return; // algunos navegadores no la tienen
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang; u.rate = 0.9;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  } catch {}
}
