import { Score } from "@/lib/types";

const STORAGE_KEY = "memory-match-scores";

export function getScores(): Score[] {
  if (typeof window === "undefined") return [];
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
}

export function saveScore(score: Omit<Score, "id" | "date">): Score {
  const scores = getScores();
  const newScore: Score = {
    ...score,
    id: crypto.randomUUID(),
    date: new Date().toISOString(),
  };
  scores.push(newScore);
  scores.sort((a, b) => b.score - a.score);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(scores.slice(0, 20)));
  return newScore;
}

export function getTopScores(limit: number = 5): Score[] {
  return getScores().slice(0, limit);
}

export function getHighScore(): number {
  const scores = getScores();
  return scores.length > 0 ? scores[0].score : 0;
}

export function clearScores(): void {
  localStorage.removeItem(STORAGE_KEY);
}
