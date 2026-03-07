/**
 * Core TypeScript types and constants for the Memory Card Game
 */

/** Difficulty levels supported by the game */
export type Difficulty = "easy" | "medium" | "hard";

/** Represents a single card in the game */
export interface Card {
  /** Unique identifier for the card */
  id: number;
  /** Emoji displayed on the card */
  emoji: string;
  /** Whether the card is currently flipped face up */
  isFlipped: boolean;
  /** Whether the card has been matched with its pair */
  isMatched: boolean;
}

/** Represents the complete state of the game */
export interface GameState {
  /** All cards in the current game */
  cards: Card[];
  /** Indices of currently flipped cards (0-1 cards during normal play, 2 during match check) */
  flippedIndices: number[];
  /** Number of pairs successfully matched */
  matchedPairs: number;
  /** Total number of pairs needed to complete the game */
  totalPairs: number;
  /** Number of moves made (each flip of 2 cards = 1 move) */
  moves: number;
  /** Current score */
  score: number;
  /** Current combo multiplier (increases with consecutive matches) */
  combo: number;
  /** Time elapsed in seconds */
  timeElapsed: number;
  /** Whether a game is currently in progress */
  isPlaying: boolean;
  /** Whether the game is paused */
  isPaused: boolean;
  /** Whether the game is complete (all pairs matched) */
  isComplete: boolean;
  /** Current difficulty level */
  difficulty: Difficulty;
}

/** Represents a high score entry for localStorage persistence */
export interface HighScore {
  /** Unique identifier for the score entry */
  id: string;
  /** Player name */
  playerName: string;
  /** Time taken to complete in seconds */
  time: number;
  /** Number of moves made */
  moves: number;
  /** Final score */
  score: number;
  /** Difficulty level played */
  difficulty: Difficulty;
  /** ISO date string when the score was achieved */
  date: string;
}

/** Alias for HighScore for backward compatibility */
export type Score = HighScore;

/** Configuration for each difficulty level */
export interface DifficultyConfig {
  /** Number of rows in the card grid */
  rows: number;
  /** Number of columns in the card grid */
  cols: number;
  /** Number of unique pairs needed */
  pairs: number;
  /** Display name for the difficulty */
  label: string;
}

/** Game configuration constants */
export const GAME_CONFIG = {
  /** Difficulty level configurations */
  difficulties: {
    easy: { rows: 3, cols: 4, pairs: 6, label: "Easy" },
    medium: { rows: 4, cols: 4, pairs: 8, label: "Medium" },
    hard: { rows: 4, cols: 6, pairs: 12, label: "Hard" },
  },
  /** Timing constants (in milliseconds) */
  timing: {
    /** Delay before checking for a match after flipping second card */
    matchCheckDelay: 800,
    /** Delay before flipping cards back when no match */
    flipBackDelay: 800,
    /** Duration of card flip animation */
    flipAnimationDuration: 300,
  },
  /** Scoring constants */
  scoring: {
    /** Base points for each match */
    baseMatchPoints: 100,
    /** Bonus points per combo level */
    comboBonus: 50,
    /** Penalty per 10 seconds elapsed */
    timePenaltyPerInterval: 5,
    /** Time interval for penalties (seconds) */
    timePenaltyInterval: 10,
    /** Penalty per move made */
    movePenalty: 2,
  },
  /** Maximum number of high scores to store per difficulty */
  maxHighScores: 10,
  /** localStorage key for high scores */
  storageKey: "memory-card-high-scores",
} as const;

/** @deprecated Use GAME_CONFIG.difficulties instead */
export const DIFFICULTY_CONFIG = {
  easy: { rows: 3, cols: 4, pairs: 6 },
  medium: { rows: 4, cols: 4, pairs: 8 },
  hard: { rows: 4, cols: 6, pairs: 12 },
} as const;

/** Pool of emojis for card generation (18 unique emojis) */
export const CARD_EMOJIS: string[] = [
  "🐶", "🐱", "🦊", "🐻", "🐼", "🐨",
  "🦁", "🐯", "🐷", "🐸", "🐙", "🦄",
  "🦋", "🐞", "🐢", "🦀", "🦕", "🦖",
];

/**
 * Fisher-Yates shuffle algorithm
 * Randomly shuffles an array in-place with O(n) complexity
 * @param array - The array to shuffle
 * @returns A new shuffled array (does not mutate input)
 */
export function shuffle<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Generates a unique ID string
 * @returns A unique identifier (UUID v4)
 */
export function generateId(): string {
  return crypto.randomUUID();
}
