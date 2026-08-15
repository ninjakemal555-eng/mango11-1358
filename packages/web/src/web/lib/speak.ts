import type { Lang } from "./vocab";

const locales: Record<Lang, string> = {
  de: "de-DE",
  en: "en-GB",
};

export function canSpeak(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

/** Изговаря текст на съответния език чрез гласовете на браузъра. */
export function speak(text: string, lang: Lang): void {
  if (!canSpeak()) return;
  const synth = window.speechSynthesis;
  synth.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = locales[lang];
  utterance.rate = 0.85;

  const voices = synth.getVoices();
  const match = voices.find((voice) => voice.lang.replace("_", "-").startsWith(locales[lang].slice(0, 2)));
  if (match) utterance.voice = match;

  synth.speak(utterance);
}
