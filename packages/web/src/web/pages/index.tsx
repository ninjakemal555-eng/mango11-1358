import { Link } from "wouter";
import { BookOpen, Check, ListChecks, RotateCcw, Sparkles } from "lucide-react";
import { useProgress } from "../hooks/use-progress";
import { SiteHeader } from "../components/site-header";
import { allWords, decks, langLabels } from "../lib/vocab";
import { deckStats, streak } from "../lib/progress";

function Index() {
  const { data, setLang, reset } = useProgress();
  const lang = data.lang;
  const accent = lang === "de" ? "var(--lang-de)" : "var(--lang-en)";
  const total = deckStats(data, lang, allWords.map((word) => word.id));
  const days = streak(data.days);

  return (
    <div className="min-h-dvh">
      <SiteHeader lang={lang} onLangChange={setLang} streakDays={days} />

      <main className="mx-auto max-w-5xl px-4 pb-24 pt-8 sm:px-6 sm:pt-14">
        <section className="rise">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            Български → {lang === "de" ? "Deutsch" : "English"}
          </p>
          <h1 className="mt-3 max-w-2xl text-4xl font-extrabold sm:text-6xl">
            Учи {langLabels[lang].name.toLowerCase()} по{" "}
            <span style={{ color: accent }}>10 минути</span> на ден.
          </h1>
          <p className="mt-4 max-w-xl text-base text-muted-foreground sm:text-lg">
            144 най-нужни думи и фрази, разделени по теми. Флашкарти с изговор, тест и прогрес — без
            регистрация, всичко се пази в браузъра ти.
          </p>
        </section>

        <section className="mt-8 grid gap-3 sm:grid-cols-3">
          <div className="rounded-[var(--radius)] border border-border bg-card p-5">
            <p className="text-sm text-muted-foreground">Научени думи</p>
            <p className="font-display mt-1 text-3xl font-bold">
              {total.known}
              <span className="text-lg text-muted-foreground">/{total.total}</span>
            </p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full transition-all"
                style={{ width: `${total.percent}%`, background: accent }}
              />
            </div>
          </div>
          <div className="rounded-[var(--radius)] border border-border bg-card p-5">
            <p className="text-sm text-muted-foreground">В процес на учене</p>
            <p className="font-display mt-1 text-3xl font-bold">{total.learning}</p>
            <p className="mt-3 text-sm text-muted-foreground">Повтори ги, за да останат в главата.</p>
          </div>
          <div className="rounded-[var(--radius)] border border-border bg-card p-5">
            <p className="text-sm text-muted-foreground">Серия</p>
            <p className="font-display mt-1 text-3xl font-bold">{days} дни</p>
            <p className="mt-3 text-sm text-muted-foreground">Учи всеки ден, за да не се нулира.</p>
          </div>
        </section>

        <section className="mt-12">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-2xl font-bold sm:text-3xl">Теми</h2>
            <Link
              href={`/dictionary/${lang}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground sm:hidden"
            >
              <BookOpen className="size-4" /> Речник
            </Link>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {decks.map((deck, index) => {
              const stats = deckStats(data, lang, deck.words.map((word) => word.id));
              const done = stats.percent === 100;
              return (
                <article
                  key={deck.id}
                  className="rise group rounded-[var(--radius)] border border-border bg-card p-5 transition hover:-translate-y-0.5 hover:border-foreground/25 hover:shadow-[0_20px_45px_-30px_rgba(20,22,27,0.5)]"
                  style={{ animationDelay: `${Math.min(index, 8) * 45}ms` }}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{deck.icon}</span>
                    <div className="min-w-0">
                      <h3 className="text-lg font-bold">{deck.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{deck.subtitle}</p>
                    </div>
                    {done && (
                      <span
                        className="ml-auto inline-flex size-7 shrink-0 items-center justify-center rounded-full text-background"
                        style={{ background: "var(--success)" }}
                        title="Завършена тема"
                      >
                        <Check className="size-4" />
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex items-center gap-3">
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${stats.percent}%`, background: accent }}
                      />
                    </div>
                    <span className="w-16 text-right text-xs font-semibold text-muted-foreground">
                      {stats.known}/{stats.total}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <Link
                      href={`/study/${lang}/${deck.id}`}
                      className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background transition hover:opacity-90"
                    >
                      <Sparkles className="size-4" /> Учи
                    </Link>
                    <Link
                      href={`/quiz/${lang}/${deck.id}`}
                      className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold transition hover:border-foreground/40"
                    >
                      <ListChecks className="size-4" /> Тест
                      {data.quizScores[`${lang}:${deck.id}`] !== undefined && (
                        <span className="text-muted-foreground">
                          {data.quizScores[`${lang}:${deck.id}`]}/10
                        </span>
                      )}
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="mt-14 flex flex-col items-start gap-3 rounded-[var(--radius)] border border-dashed border-border p-5 sm:flex-row sm:items-center">
          <p className="text-sm text-muted-foreground">
            Искаш да започнеш от нула? Това изтрива целия прогрес и серията.
          </p>
          <button
            type="button"
            onClick={() => {
              if (window.confirm("Наистина ли да изтрия целия прогрес?")) reset();
            }}
            className="ml-auto inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold transition hover:border-destructive hover:text-destructive"
          >
            <RotateCcw className="size-4" /> Нулирай прогреса
          </button>
        </section>
      </main>
    </div>
  );
}

export default Index;
