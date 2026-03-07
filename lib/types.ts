export type Difficulty = "easy" | "medium" | "hard";

export interface Card {
  id: number;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export interface GameState {
  cards: Card[];
  flippedIndices: number[];
  matchedPairs: number;
  totalPairs: number;
  moves: number;
  score: number;
  combo: number;
  timeElapsed: number;
  isPlaying: boolean;
  isPaused: boolean;
  isComplete: boolean;
  difficulty: Difficulty;
}

export interface Score {
  id: string;
  playerName: string;
  time: number;
  moves: number;
  score: number;
  difficulty: Difficulty;
  date: string;
}

export const DIFFICULTY_CONFIG = {
  easy: { rows: 3, cols: 4, pairs: 6 },
  medium: { rows: 4, cols: 4, pairs: 8 },
  hard: { rows: 4, cols: 6, pairs: 12 },
} as const;

export const CARD_EMOJIS = [
  "🐶", "🐱", "🦊", "🐻", "🐼", "🐨",
  "🦁", "🐯", "🐷", "🐸", "🐙", "🦄",
];
