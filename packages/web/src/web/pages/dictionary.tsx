import { useMemo, useState } from "react";
import { Link, useParams } from "wouter";
import { ArrowLeft, Search, Volume2 } from "lucide-react";
import { SiteHeader } from "../components/site-header";
import { useProgress } from "../hooks/use-progress";
import { decks, isLang, pronunciation, translation, type Lang } from "../lib/vocab";
import { getCard, KNOWN_BOX, streak } from "../lib/progress";
import { speak } from "../lib/speak";

function Dictionary() {
  const params = useParams<{ lang: string }>();
  const { data, setLang } = useProgress();
  const lang: Lang = isLang(params.lang) ? params.lang : data.lang;
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return decks
      .map((deck) => ({
        deck,
        words: deck.words.filter((word) =>
          needle === ""
            ? true
            : `${word.bg} ${translation(word, lang)} ${pronunciation(word, lang)}`
                .toLowerCase()
                .includes(needle),
        ),
      }))
      .filter((group) => group.words.length > 0);
  }, [query, lang]);

  return (
    <div className="min-h-dvh">
      <SiteHeader lang={lang} onLangChange={setLang} streakDays={streak(data.days)} />

      <main className="mx-auto max-w-3xl px-4 pb-24 pt-6 sm:px-6 sm:pt-10">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" /> Теми
        </Link>

        <h1 className="mt-4 text-3xl font-bold sm:text-4xl">Речник</h1>
        <p className="mt-2 text-muted-foreground">
          Всички 144 думи с изговор. Натисни иконата, за да чуеш думата.
        </p>

        <div className="sticky top-[64px] z-20 mt-5 bg-background/90 py-3 backdrop-blur">
          <div className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-3">
            <Search className="size-4 text-muted-foreground" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Търси на български или на чужд език..."
              className="w-full bg-transparent text-base outline-none placeholder:text-muted-foreground"
            />
          </div>
        </div>

        {results.length === 0 && (
          <p className="mt-10 text-center text-muted-foreground">Няма намерени думи.</p>
        )}

        <div className="mt-4 space-y-8">
          {results.map(({ deck, words }) => (
            <section key={deck.id}>
              <h2 className="text-lg font-bold">
                {deck.icon} {deck.title}
              </h2>
              <ul className="mt-3 divide-y divide-border overflow-hidden rounded-[var(--radius)] border border-border bg-card">
                {words.map((word) => {
                  const state = getCard(data, lang, word.id);
                  return (
                    <li key={word.id} className="flex items-center gap-3 px-4 py-3">
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold">{word.bg}</p>
                        <p className="truncate text-sm text-muted-foreground">
                          {translation(word, lang)} · {pronunciation(word, lang)}
                        </p>
                      </div>
                      {state.box >= KNOWN_BOX && (
                        <span
                          className="rounded-full px-2 py-1 text-[11px] font-bold"
                          style={{
                            background: "color-mix(in oklab, var(--success) 18%, transparent)",
                            color: "var(--success)",
                          }}
                        >
                          научена
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => speak(translation(word, lang), lang)}
                        className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-border transition hover:border-foreground/40"
                        aria-label={`Чуй ${translation(word, lang)}`}
                      >
                        <Volume2 className="size-4" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}

export default Dictionary;
