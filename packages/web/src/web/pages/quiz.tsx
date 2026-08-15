import { useEffect, useState } from "react";
import { Link, useParams } from "wouter";
import { ArrowLeft, RefreshCw, Volume2 } from "lucide-react";
import { SiteHeader } from "../components/site-header";
import { useProgress } from "../hooks/use-progress";
import { allWords, findDeck, isLang, translation, type Lang, type Word } from "../lib/vocab";
import { loadProgress, saveProgress, streak } from "../lib/progress";
import { speak } from "../lib/speak";

interface Question {
  word: Word;
  options: string[];
  answer: string;
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j] as T, copy[i] as T];
  }
  return copy;
}

function buildQuestions(words: Word[], lang: Lang, count: number): Question[] {
  return shuffle(words)
    .slice(0, count)
    .map((word) => {
      const answer = translation(word, lang);
      const distractors = shuffle(allWords.filter((item) => item.id !== word.id))
        .map((item) => translation(item, lang))
        .filter((value) => value !== answer)
        .slice(0, 3);
      return { word, answer, options: shuffle([answer, ...distractors]) };
    });
}

function Quiz() {
  const params = useParams<{ lang: string; deck: string }>();
  const { data, setLang, mark } = useProgress();
  const deck = findDeck(params.deck);
  const lang: Lang = isLang(params.lang) ? params.lang : data.lang;

  const [questions, setQuestions] = useState<Question[]>([]);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(0);

  useEffect(() => {
    if (!deck) return;
    setQuestions(buildQuestions(deck.words, lang, Math.min(10, deck.words.length)));
    setIndex(0);
    setPicked(null);
    setScore(0);
  }, [deck, lang, round]);

  const current = questions[index];
  const finished = questions.length > 0 && index >= questions.length;

  useEffect(() => {
    if (!finished || !deck) return;
    const saved = loadProgress();
    const key = `${lang}:${deck.id}`;
    const best = Math.max(saved.quizScores[key] ?? 0, score);
    saveProgress({ ...saved, quizScores: { ...saved.quizScores, [key]: best } });
  }, [finished, deck, lang, score]);

  const choose = (option: string) => {
    if (picked || !current) return;
    setPicked(option);
    const correct = option === current.answer;
    if (correct) setScore((value) => value + 1);
    mark(lang, current.word.id, correct);
    speak(current.answer, lang);
    window.setTimeout(() => {
      setPicked(null);
      setIndex((value) => value + 1);
    }, 900);
  };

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

  const accent = lang === "de" ? "var(--lang-de)" : "var(--lang-en)";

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
            {Math.min(index + 1, questions.length)} / {questions.length} · {score} верни
          </span>
        </div>

        <h1 className="mt-4 text-2xl font-bold sm:text-3xl">
          Тест: {deck.title}
        </h1>

        {finished ? (
          <section className="rise mt-8 rounded-[var(--radius)] border border-border bg-card p-8 text-center">
            <p className="font-display text-6xl font-extrabold" style={{ color: accent }}>
              {score}/{questions.length}
            </p>
            <h2 className="mt-4 text-xl font-bold">
              {score >= questions.length - 1
                ? "Отлично! Тази тема ти е в кърпа вързана."
                : score >= questions.length / 2
                  ? "Добре! Още едно повторение и си готов."
                  : "Върни се на флашкартите — ще стане."}
            </h2>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => setRound((value) => value + 1)}
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background"
              >
                <RefreshCw className="size-4" /> Нов тест
              </button>
              <Link
                href={`/study/${lang}/${deck.id}`}
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold hover:border-foreground/40"
              >
                Учи темата
              </Link>
            </div>
          </section>
        ) : (
          current && (
            <>
              <div className="mt-6 rounded-[var(--radius)] border border-border bg-card p-8 text-center">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  Как е на {lang === "de" ? "немски" : "английски"}?
                </span>
                <p className="font-display mt-3 text-3xl font-bold sm:text-4xl">{current.word.bg}</p>
              </div>

              <div className="mt-4 grid gap-3">
                {current.options.map((option) => {
                  const isCorrect = option === current.answer;
                  const isPicked = option === picked;
                  const revealed = picked !== null;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => choose(option)}
                      disabled={revealed}
                      className="flex items-center justify-between gap-3 rounded-[var(--radius)] border-2 bg-card px-5 py-4 text-left text-base font-semibold transition disabled:cursor-default"
                      style={{
                        borderColor: revealed
                          ? isCorrect
                            ? "var(--success)"
                            : isPicked
                              ? "var(--destructive)"
                              : "var(--border)"
                          : "var(--border)",
                        background: revealed && isCorrect
                          ? "color-mix(in oklab, var(--success) 14%, var(--card))"
                          : revealed && isPicked
                            ? "color-mix(in oklab, var(--destructive) 12%, var(--card))"
                            : "var(--card)",
                      }}
                    >
                      {option}
                      {revealed && isCorrect && <Volume2 className="size-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </>
          )
        )}
      </main>
    </div>
  );
}

export default Quiz;
