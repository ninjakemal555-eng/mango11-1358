import { useCallback, useEffect, useState } from "react";
import {
  loadProgress,
  markCard,
  resetProgress,
  saveProgress,
  type ProgressData,
} from "../lib/progress";
import type { Lang } from "../lib/vocab";

/** Прогресът се пази в localStorage и се синхронизира между всички компоненти. */
export function useProgress() {
  const [data, setData] = useState<ProgressData>(() => loadProgress());

  useEffect(() => {
    const sync = () => setData(loadProgress());
    window.addEventListener("progress-updated", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("progress-updated", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const setLang = useCallback((lang: Lang) => {
    const next = { ...loadProgress(), lang };
    saveProgress(next);
    setData(next);
  }, []);

  const mark = useCallback((lang: Lang, wordId: string, known: boolean) => {
    const next = markCard(loadProgress(), lang, wordId, known);
    saveProgress(next);
    setData(next);
  }, []);

  const reset = useCallback(() => {
    setData(resetProgress());
  }, []);

  return { data, setLang, mark, reset };
}
