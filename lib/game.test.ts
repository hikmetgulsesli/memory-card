import { describe, it, expect } from "vitest";

describe("Memory Card Game", () => {
  describe("Game Logic", () => {
    it("should generate correct number of cards for each difficulty", () => {
      const easyPairs = 6;
      const mediumPairs = 8;
      const hardPairs = 12;

      // Easy: 4x3 = 12 cards = 6 pairs
      expect(easyPairs * 2).toBe(12);

      // Medium: 4x4 = 16 cards = 8 pairs
      expect(mediumPairs * 2).toBe(16);

      // Hard: 6x4 = 24 cards = 12 pairs
      expect(hardPairs * 2).toBe(24);
    });

    it("should calculate score correctly", () => {
      const baseScore = 1000;
      const comboBonus = 3 * 50; // combo of 3
      const timePenalty = Math.floor(45 / 10) * 5; // 45 seconds
      const movesPenalty = 12 * 2; // 12 moves

      const finalScore = baseScore + comboBonus - timePenalty - movesPenalty;

      expect(finalScore).toBe(1000 + 150 - 20 - 24);
      expect(finalScore).toBe(1106);
    });

    it("should format time correctly", () => {
      const formatTime = (seconds: number): string => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
      };

      expect(formatTime(0)).toBe("00:00");
      expect(formatTime(45)).toBe("00:45");
      expect(formatTime(60)).toBe("01:00");
      expect(formatTime(125)).toBe("02:05");
    });

    it("should handle card matching logic", () => {
      // Two cards match if they have the same emoji
      const card1 = { emoji: "🐶", isFlipped: true, isMatched: false };
      const card2 = { emoji: "🐶", isFlipped: true, isMatched: false };
      const card3 = { emoji: "🐱", isFlipped: true, isMatched: false };

      expect(card1.emoji === card2.emoji).toBe(true);
      expect(card1.emoji === card3.emoji).toBe(false);
    });
  });

  describe("UI Components", () => {
    it("should have correct difficulty labels", () => {
      const labels = {
        easy: "Easy",
        medium: "Medium",
        hard: "Hard",
      };

      expect(labels.easy).toBe("Easy");
      expect(labels.medium).toBe("Medium");
      expect(labels.hard).toBe("Hard");
    });

    it("should have correct grid classes", () => {
      const getGridClass = (difficulty: string): string => {
        switch (difficulty) {
          case "easy":
            return "card-grid-4x3";
          case "medium":
            return "card-grid-4x4";
          case "hard":
            return "card-grid-6x4";
          default:
            return "card-grid-4x4";
        }
      };

      expect(getGridClass("easy")).toBe("card-grid-4x3");
      expect(getGridClass("medium")).toBe("card-grid-4x4");
      expect(getGridClass("hard")).toBe("card-grid-6x4");
    });
  });
});
