import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "wouter";
import { ArrowLeft, Check, ListChecks, RefreshCw, RotateCcw } from "lucide-react";
import { SiteHeader } from "../components/site-header";
import { Flashcard } from "../components/flashcard";
import { useProgress } from "../hooks/use-progress";
import { findDeck, isLang, type Word } from "../lib/vocab";
import { getCard, streak, type ProgressData } from "../lib/progress";

/** Първо новите и слабите думи, после научените. */
function orderWords(words: Word[], data: ProgressData, lang: "de" | "en"): Word[] {
  return [...words].sort((a, b) => getCard(data, lang, a.id).box - getCard(data, lang, b.id).box);
}

function Study() {
  const params = useParams<{ lang: string; deck: string }>();
  const { data, setLang, mark } = useProgress();
  const deck = findDeck(params.deck);
  const lang = isLang(params.lang) ? params.lang : data.lang;

  const [queue, setQueue] = useState<Word[]>([]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(0);
  const [round, setRound] = useState(0);

  useEffect(() => {
    if (!deck) return;
    setQueue(orderWords(deck.words, data, lang));
    setIndex(0);
    setFlipped(false);
    setKnown(0);
    // нов ред само при смяна на тема/език/рестарт
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deck?.id, lang, round]);

  useEffect(() => {
    if (isLang(params.lang) && params.lang !== data.lang) setLang(params.lang);
  }, [params.lang, data.lang, setLang]);

  const current = queue[index];
  const finished = queue.length > 0 && index >= queue.length;
  const progressPercent = queue.length === 0 ? 0 : Math.round((index / queue.length) * 100);

  const answer = (isKnown: boolean) => {
    if (!current) return;
    mark(lang, current.id, isKnown);
    if (isKnown) setKnown((value) => value + 1);
    setFlipped(false);
    setIndex((value) => value + 1);
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === " ") {
        event.preventDefault();
        setFlipped((value) => !value);
      }
      if (event.key === "ArrowRight") answer(true);
      if (event.key === "ArrowLeft") answer(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const remaining = useMemo(() => Math.max(0, queue.length - index), [queue.length, index]);

  if (!deck) {
    return (
      <div className="min-h-dvh">
        <SiteHeader lang={lang} onLangChange={setLang} streakDays={streak(data.days)} />
        <main className="mx-auto max-w-3xl px-4 py-20 text-center">
          <h1 className="text-2xl font-bold">Темата не е намерена</h1>
          <Link href="/" className="mt-4 inline-block font-semibold underline">
            Към началото
          </Link>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-dvh">
      <SiteHeader lang={lang} onLangChange={setLang} streakDays={streak(data.days)} />

      <main className="mx-auto max-w-2xl px-4 pb-24 pt-6 sm:px-6 sm:pt-10">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-4" /> Теми
          </Link>
          <span className="ml-auto text-sm font-semibold text-muted-foreground">
            {finished ? deck.words.length : index + 1} / {queue.length}
          </span>
        </div>

        <h1 className="mt-4 text-2xl font-bold sm:text-3xl">
          {deck.icon} {deck.title}
        </h1>

        <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full transition-all"
            style={{
              width: `${finished ? 100 : progressPercent}%`,
              background: lang === "de" ? "var(--lang-de)" : "var(--lang-en)",
            }}
          />
        </div>

        {finished ? (
          <section className="rise mt-8 rounded-[var(--radius)] border border-border bg-card p-8 text-center">
            <span
              className="mx-auto inline-flex size-14 items-center justify-center rounded-full text-background"
              style={{ background: "var(--success)" }}
            >
              <Check className="size-7" />
            </span>
            <h2 className="mt-4 text-2xl font-bold">Готово за днес!</h2>
            <p className="mt-2 text-muted-foreground">
              Знаеш {known} от {queue.length} думи в тази тема.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => setRound((value) => value + 1)}
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background"
              >
                <RefreshCw className="size-4" /> Още веднъж
              </button>
              <Link
                href={`/quiz/${lang}/${deck.id}`}
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold hover:border-foreground/40"
              >
                <ListChecks className="size-4" /> Направи теста
              </Link>
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold hover:border-foreground/40"
              >
                Друга тема
              </Link>
            </div>
          </section>
        ) : (
          current && (
            <>
              <div className="mt-6">
                <Flashcard
                  word={current}
                  lang={lang}
                  flipped={flipped}
                  onFlip={() => setFlipped((value) => !value)}
                />
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => answer(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-destructive/40 bg-card px-4 py-3 text-sm font-bold text-destructive transition hover:bg-destructive/10"
                >
                  <RotateCcw className="size-4" /> Уча още
                </button>
                <button
                  type="button"
                  onClick={() => answer(true)}
                  className="inline-flex items-center justify-center gap-2 rounded-full border-2 px-4 py-3 text-sm font-bold transition"
                  style={{
                    borderColor: "color-mix(in oklab, var(--success) 50%, transparent)",
                    color: "var(--success)",
                    background: "var(--card)",
                  }}
                >
                  <Check className="size-4" /> Знам
                </button>
              </div>

              <p className="mt-4 text-center text-xs text-muted-foreground">
                Остават {remaining} карти · клавиши: <b>интервал</b> обръща, <b>→</b> знам, <b>←</b> уча още
              </p>
            </>
          )
        )}
      </main>
    </div>
  );
}

export default Study;
