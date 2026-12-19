export function speak(text) {
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-GB'; u.rate = 0.9;
  speechSynthesis.cancel(); speechSynthesis.speak(u);
}
