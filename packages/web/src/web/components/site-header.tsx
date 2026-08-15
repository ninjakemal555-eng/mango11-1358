import { Link, useLocation } from "wouter";
import { Flame } from "lucide-react";
import { langLabels, type Lang } from "../lib/vocab";

interface SiteHeaderProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  streakDays: number;
}

export function SiteHeader({ lang, onLangChange, streakDays }: SiteHeaderProps) {
  const [location] = useLocation();
  const isDictionary = location.startsWith("/dictionary");

  return (
    <header className="sticky top-0 z-30 border-b border-border/70 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="font-display text-lg font-extrabold tracking-tight sm:text-xl">
          Езиков<span className="text-[var(--lang-de)]">·</span>Тренажор
        </Link>

        <div className="ml-auto flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-full border border-border bg-card p-1">
            {(Object.keys(langLabels) as Lang[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => onLangChange(code)}
                aria-pressed={lang === code}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition sm:text-sm ${
                  lang === code
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {langLabels[code].flag} {langLabels[code].short}
              </button>
            ))}
          </div>

          <Link
            href={`/dictionary/${lang}`}
            className={`hidden rounded-full border px-3 py-1.5 text-sm font-semibold transition sm:block ${
              isDictionary
                ? "border-foreground bg-foreground text-background"
                : "border-border bg-card hover:border-foreground/40"
            }`}
          >
            Речник
          </Link>

          <div className="flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-sm font-bold">
            <Flame className="size-4 text-[var(--lang-de)]" />
            {streakDays}
          </div>
        </div>
      </div>
    </header>
  );
}
