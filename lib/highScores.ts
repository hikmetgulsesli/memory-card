/**
 * High score management for the Memory Card Game
 * Stores up to 10 scores per difficulty level
 */

export type Difficulty = "easy" | "medium" | "hard";

export interface HighScore {
  playerName: string;
  time: number;
  moves: number;
  difficulty: Difficulty;
  date: string;
  score: number;
}

export interface HighScoresData {
  easy: HighScore[];
  medium: HighScore[];
  hard: HighScore[];
}

export interface GameSettings {
  volume: number;
  theme: "light" | "dark" | "system";
}

const HIGH_SCORES_KEY = "memory-card-high-scores";
const SETTINGS_KEY = "memory-card-settings";

const DEFAULT_SETTINGS: GameSettings = {
  volume: 50,
  theme: "system",
};

export function getHighScores(): HighScoresData {
  if (typeof window === "undefined") {
    return { easy: [], medium: [], hard: [] };
  }

  try {
    const stored = window.localStorage.getItem(HIGH_SCORES_KEY);
    if (stored) {
      const parsed = JSON.parse(stored) as HighScoresData;
      return {
        easy: parsed.easy || [],
        medium: parsed.medium || [],
        hard: parsed.hard || [],
      };
    }
  } catch (error) {
    console.warn("Error reading high scores:", error);
  }

  return { easy: [], medium: [], hard: [] };
}

export function saveHighScores(scores: HighScoresData): void {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(HIGH_SCORES_KEY, JSON.stringify(scores));
  } catch (error) {
    console.warn("Error saving high scores:", error);
  }
}

export function calculateScore(moves: number, time: number, difficulty: Difficulty): number {
  const difficultyMultiplier = {
    easy: 1,
    medium: 1.5,
    hard: 2,
  };

  const moveBonus = Math.max(1, 500 - moves * 5);
  const timeBonus = Math.max(1, 1000 - time * 2);
  
  return Math.round((moveBonus + timeBonus) * difficultyMultiplier[difficulty]);
}

export function addHighScore(score: Omit<HighScore, "score">): HighScore {
  const scores = getHighScores();
  const calculatedScore = calculateScore(score.moves, score.time, score.difficulty);
  
  const newScore: HighScore = {
    ...score,
    score: calculatedScore,
  };

  const currentScores = scores[score.difficulty] || [];
  const updatedScores = [...currentScores, newScore]
    .sort((a, b) => {
      if (b.score !== a.score) {
        return b.score - a.score;
      }
      return a.time - b.time;
    })
    .slice(0, 10);

  scores[score.difficulty] = updatedScores;

  saveHighScores(scores);
  return newScore;
}

export function getTopScores(difficulty: Difficulty, limit: number = 5): HighScore[] {
  const scores = getHighScores();
  return scores[difficulty].slice(0, limit);
}

export function getAllTopScores(limit: number = 5): Record<Difficulty, HighScore[]> {
  return {
    easy: getTopScores("easy", limit),
    medium: getTopScores("medium", limit),
    hard: getTopScores("hard", limit),
  };
}

export function clearHighScores(): void {
  saveHighScores({ easy: [], medium: [], hard: [] });
}

export function getSettings(): GameSettings {
  if (typeof window === "undefined") {
    return DEFAULT_SETTINGS;
  }

  try {
    const stored = window.localStorage.getItem(SETTINGS_KEY);
    if (stored) {
      const parsed = JSON.parse(stored) as Partial<GameSettings>;
      return { ...DEFAULT_SETTINGS, ...parsed };
    }
  } catch (error) {
    console.warn("Error reading settings:", error);
  }

  return DEFAULT_SETTINGS;
}

export function saveSettings(settings: GameSettings): void {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (error) {
    console.warn("Error saving settings:", error);
  }
}

export function updateSetting<K extends keyof GameSettings>(
  key: K,
  value: GameSettings[K]
): void {
  const currentSettings = getSettings();
  saveSettings({ ...currentSettings, [key]: value });
}
