import { describe, it, expect } from "vitest";
import { Difficulty, DIFFICULTY_CONFIG, CARD_EMOJIS } from "./types";

describe("Game Types", () => {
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
    it("should have at least 12 emojis for hard difficulty", () => {
      expect(CARD_EMOJIS.length).toBeGreaterThanOrEqual(12);
    });

    it("should have unique emojis", () => {
      const uniqueEmojis = new Set(CARD_EMOJIS);
      expect(uniqueEmojis.size).toBe(CARD_EMOJIS.length);
    });
  });
});
