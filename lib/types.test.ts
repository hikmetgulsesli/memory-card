/**
 * Unit tests for types, constants, and utilities
 */

import { describe, it, expect } from "vitest";
import {
  Card,
  GameState,
  HighScore,
  Score,
  GAME_CONFIG,
  DIFFICULTY_CONFIG,
  CARD_EMOJIS,
  shuffle,
  generateId,
  Difficulty,
} from "./types";

describe("GAME_CONFIG", () => {
  it("should have correct difficulty configurations", () => {
    expect(GAME_CONFIG.difficulties.easy).toEqual({
      rows: 3,
      cols: 4,
      pairs: 6,
      label: "Easy",
    });
    expect(GAME_CONFIG.difficulties.medium).toEqual({
      rows: 4,
      cols: 4,
      pairs: 8,
      label: "Medium",
    });
    expect(GAME_CONFIG.difficulties.hard).toEqual({
      rows: 4,
      cols: 6,
      pairs: 12,
      label: "Hard",
    });
  });

  it("should have correct timing constants", () => {
    expect(GAME_CONFIG.timing.matchCheckDelay).toBe(800);
    expect(GAME_CONFIG.timing.flipBackDelay).toBe(800);
    expect(GAME_CONFIG.timing.flipAnimationDuration).toBe(300);
  });

  it("should have correct scoring constants", () => {
    expect(GAME_CONFIG.scoring.baseMatchPoints).toBe(100);
    expect(GAME_CONFIG.scoring.comboBonus).toBe(50);
    expect(GAME_CONFIG.scoring.timePenaltyPerInterval).toBe(5);
    expect(GAME_CONFIG.scoring.timePenaltyInterval).toBe(10);
    expect(GAME_CONFIG.scoring.movePenalty).toBe(2);
  });

  it("should have correct storage settings", () => {
    expect(GAME_CONFIG.maxHighScores).toBe(10);
    expect(GAME_CONFIG.storageKey).toBe("memory-card-high-scores");
  });
});

describe("DIFFICULTY_CONFIG", () => {
  it("should have correct configuration for easy difficulty", () => {
    expect(DIFFICULTY_CONFIG.easy).toEqual({ rows: 3, cols: 4, pairs: 6 });
  });

  it("should have correct configuration for medium difficulty", () => {
    expect(DIFFICULTY_CONFIG.medium).toEqual({ rows: 4, cols: 4, pairs: 8 });
  });

  it("should have correct configuration for hard difficulty", () => {
    expect(DIFFICULTY_CONFIG.hard).toEqual({ rows: 4, cols: 6, pairs: 12 });
  });
});

describe("CARD_EMOJIS", () => {
  it("should have exactly 18 emojis", () => {
    expect(CARD_EMOJIS).toHaveLength(18);
  });

  it("should have unique emojis", () => {
    const uniqueEmojis = new Set(CARD_EMOJIS);
    expect(uniqueEmojis.size).toBe(CARD_EMOJIS.length);
  });

  it("should be an array of strings", () => {
    CARD_EMOJIS.forEach((emoji) => {
      expect(typeof emoji).toBe("string");
      expect(emoji.length).toBeGreaterThan(0);
    });
  });

  it("should have at least 12 emojis for hard difficulty", () => {
    expect(CARD_EMOJIS.length).toBeGreaterThanOrEqual(12);
  });
});

describe("shuffle", () => {
  it("should return a new array (not mutate input)", () => {
    const original = [1, 2, 3, 4, 5];
    const shuffled = shuffle(original);
    expect(shuffled).not.toBe(original);
    expect(original).toEqual([1, 2, 3, 4, 5]);
  });

  it("should maintain the same elements", () => {
    const original = ["a", "b", "c", "d", "e"];
    const shuffled = shuffle(original);
    expect(shuffled).toHaveLength(original.length);
    expect(new Set(shuffled)).toEqual(new Set(original));
  });

  it("should handle empty arrays", () => {
    const result = shuffle([]);
    expect(result).toEqual([]);
  });

  it("should handle single element arrays", () => {
    const result = shuffle(["only"]);
    expect(result).toEqual(["only"]);
  });

  it("should produce different orderings over multiple shuffles", () => {
    const original = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const results = new Set<string>();
    
    // Run shuffle multiple times and collect results
    for (let i = 0; i < 20; i++) {
      results.add(shuffle(original).join(","));
    }
    
    // With 20 shuffles, we should see at least 2 different orderings
    // (extremely unlikely to get same ordering 20 times with Fisher-Yates)
    expect(results.size).toBeGreaterThan(1);
  });
});

describe("generateId", () => {
  it("should return a string", () => {
    const id = generateId();
    expect(typeof id).toBe("string");
  });

  it("should return unique IDs", () => {
    const ids = new Set<string>();
    for (let i = 0; i < 100; i++) {
      ids.add(generateId());
    }
    expect(ids.size).toBe(100);
  });

  it("should return valid UUID format", () => {
    const id = generateId();
    // UUID v4 format: xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx
    expect(id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
  });
});

describe("Type interfaces", () => {
  it("Card interface should be valid", () => {
    const card: Card = {
      id: 0,
      emoji: "🐶",
      isFlipped: false,
      isMatched: false,
    };
    expect(card.id).toBe(0);
    expect(card.emoji).toBe("🐶");
    expect(card.isFlipped).toBe(false);
    expect(card.isMatched).toBe(false);
  });

  it("GameState interface should be valid", () => {
    const state: GameState = {
      cards: [],
      flippedIndices: [],
      matchedPairs: 0,
      totalPairs: 6,
      moves: 0,
      score: 0,
      combo: 0,
      timeElapsed: 0,
      isPlaying: false,
      isPaused: false,
      isComplete: false,
      difficulty: "easy",
    };
    expect(state.difficulty).toBe("easy");
    expect(state.cards).toEqual([]);
  });

  it("HighScore interface should be valid", () => {
    const highScore: HighScore = {
      id: "test-id",
      playerName: "Test Player",
      time: 120,
      moves: 15,
      score: 1250,
      difficulty: "medium",
      date: new Date().toISOString(),
    };
    expect(highScore.playerName).toBe("Test Player");
    expect(highScore.score).toBe(1250);
  });

  it("Score alias should work for HighScore", () => {
    const score: Score = {
      id: "test-id-2",
      playerName: "Test Player 2",
      time: 100,
      moves: 10,
      score: 1500,
      difficulty: "hard",
      date: new Date().toISOString(),
    };
    expect(score.playerName).toBe("Test Player 2");
  });

  it("Difficulty type should accept valid values", () => {
    const easy: Difficulty = "easy";
    const medium: Difficulty = "medium";
    const hard: Difficulty = "hard";
    
    expect(["easy", "medium", "hard"]).toContain(easy);
    expect(["easy", "medium", "hard"]).toContain(medium);
    expect(["easy", "medium", "hard"]).toContain(hard);
  });
});
