import { Volume2 } from "lucide-react";
import { pronunciation, translation, type Lang, type Word } from "../lib/vocab";
import { speak } from "../lib/speak";

interface FlashcardProps {
  word: Word;
  lang: Lang;
  flipped: boolean;
  onFlip: () => void;
}

export function Flashcard({ word, lang, flipped, onFlip }: FlashcardProps) {
  const accent = lang === "de" ? "var(--lang-de)" : "var(--lang-en)";
  const target = translation(word, lang);

  return (
    <div className="flip-scene w-full">
      <button
        type="button"
        onClick={onFlip}
        className="relative block w-full text-left"
        style={{ minHeight: "clamp(260px, 42vh, 360px)" }}
        aria-label="Обърни картата"
      >
        <div
          className="flip-inner relative h-full w-full"
          data-flipped={flipped}
          style={{ minHeight: "clamp(260px, 42vh, 360px)" }}
        >
          {/* Лице: българската дума */}
          <div
            className="flip-face absolute inset-0 flex flex-col items-center justify-center gap-4 rounded-[var(--radius)] border border-border bg-card p-6 shadow-[0_18px_50px_-24px_rgba(20,22,27,0.35)]"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Български
            </span>
            <span className="font-display text-center text-3xl font-bold sm:text-5xl">{word.bg}</span>
            <span className="mt-2 text-sm text-muted-foreground">Натисни, за да видиш превода</span>
          </div>

          {/* Гръб: превод + изговор */}
          <div
            className="flip-face flip-face-back absolute inset-0 flex flex-col items-center justify-center gap-4 rounded-[var(--radius)] border p-6 shadow-[0_18px_50px_-24px_rgba(20,22,27,0.35)]"
            style={{
              borderColor: accent,
              background: `color-mix(in oklab, ${accent} 12%, var(--card))`,
            }}
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              {lang === "de" ? "Deutsch" : "English"}
            </span>
            <span className="font-display text-center text-3xl font-bold sm:text-5xl">{target}</span>
            <span className="text-center text-base text-muted-foreground">
              изговор: <span className="font-semibold text-foreground">{pronunciation(word, lang)}</span>
            </span>
            <span
              role="button"
              tabIndex={0}
              onClick={(event) => {
                event.stopPropagation();
                speak(target, lang);
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.stopPropagation();
                  speak(target, lang);
                }
              }}
              className="mt-1 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold transition hover:border-foreground/40"
            >
              <Volume2 className="size-4" /> Чуй
            </span>
          </div>
        </div>
      </button>
    </div>
  );
}
