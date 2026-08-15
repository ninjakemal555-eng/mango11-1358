import type { Lang } from "./vocab";

const STORAGE_KEY = "ezikov-trenajor-v1";

/** Leitner box: 0 = нова, 1–2 = учи се, 3 = научена */
export type Box = 0 | 1 | 2 | 3;

export interface CardState {
  box: Box;
  seen: number;
  correct: number;
}

export interface ProgressData {
  lang: Lang;
  cards: Record<string, CardState>;
  days: string[];
  quizScores: Record<string, number>;
}

const emptyProgress: ProgressData = {
  lang: "de",
  cards: {},
  days: [],
  quizScores: {},
};

export function cardKey(lang: Lang, wordId: string): string {
  return `${lang}:${wordId}`;
}

export function todayKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function loadProgress(): ProgressData {
  if (typeof window === "undefined") return emptyProgress;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyProgress;
    const parsed = JSON.parse(raw) as Partial<ProgressData>;
    return {
      lang: parsed.lang === "en" ? "en" : "de",
      cards: parsed.cards ?? {},
      days: parsed.days ?? [],
      quizScores: parsed.quizScores ?? {},
    };
  } catch {
    return emptyProgress;
  }
}

export function saveProgress(data: ProgressData): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  window.dispatchEvent(new Event("progress-updated"));
}

export function markCard(
  data: ProgressData,
  lang: Lang,
  wordId: string,
  known: boolean,
): ProgressData {
  const key = cardKey(lang, wordId);
  const current = data.cards[key] ?? { box: 0 as Box, seen: 0, correct: 0 };
  const nextBox = known
    ? (Math.min(3, current.box + 1) as Box)
    : (Math.max(0, current.box - 1) as Box);
  const today = todayKey();

  return {
    ...data,
    cards: {
      ...data.cards,
      [key]: {
        box: nextBox,
        seen: current.seen + 1,
        correct: current.correct + (known ? 1 : 0),
      },
    },
    days: data.days.includes(today) ? data.days : [...data.days, today].sort(),
  };
}

export function getCard(data: ProgressData, lang: Lang, wordId: string): CardState {
  return data.cards[cardKey(lang, wordId)] ?? { box: 0, seen: 0, correct: 0 };
}

/** Брой поредни дни на учене, завършващи днес или вчера. */
export function streak(days: string[]): number {
  if (days.length === 0) return 0;
  const set = new Set(days);
  const cursor = new Date();
  if (!set.has(todayKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
    if (!set.has(todayKey(cursor))) return 0;
  }
  let count = 0;
  while (set.has(todayKey(cursor))) {
    count += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return count;
}

/** От колко успешни повторения една дума се счита за научена. */
export const KNOWN_BOX = 2;

export function deckStats(
  data: ProgressData,
  lang: Lang,
  wordIds: string[],
): { known: number; learning: number; total: number; percent: number } {
  let known = 0;
  let learning = 0;
  for (const id of wordIds) {
    const state = getCard(data, lang, id);
    if (state.box >= KNOWN_BOX) known += 1;
    else if (state.box > 0) learning += 1;
  }
  const total = wordIds.length;
  return {
    known,
    learning,
    total,
    percent: total === 0 ? 0 : Math.round((known / total) * 100),
  };
}

export function resetProgress(): ProgressData {
  saveProgress(emptyProgress);
  return emptyProgress;
}
