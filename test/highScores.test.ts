import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  getHighScores,
  addHighScore,
  getTopScores,
  calculateScore,
  getSettings,
  saveSettings,
  updateSetting,
  type Difficulty,
} from "../lib/highScores";

describe("highScores", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  describe("getHighScores", () => {
    it("should return empty scores when localStorage is empty", () => {
      const scores = getHighScores();
      expect(scores).toEqual({ easy: [], medium: [], hard: [] });
    });

    it("should return parsed scores from localStorage", () => {
      const mockScores = {
        easy: [{ playerName: "Test", time: 60, moves: 20, difficulty: "easy" as Difficulty, date: "2024-01-01", score: 100 }],
        medium: [],
        hard: [],
      };
      localStorage.setItem("memory-card-high-scores", JSON.stringify(mockScores));
      
      const scores = getHighScores();
      expect(scores.easy).toHaveLength(1);
      expect(scores.easy[0].playerName).toBe("Test");
    });
  });

  describe("calculateScore", () => {
    it("should calculate higher score for fewer moves", () => {
      const score1 = calculateScore(10, 60, "easy");
      const score2 = calculateScore(20, 60, "easy");
      expect(score1).toBeGreaterThan(score2);
    });

    it("should calculate higher score for faster time", () => {
      const score1 = calculateScore(15, 30, "easy");
      const score2 = calculateScore(15, 60, "easy");
      expect(score1).toBeGreaterThan(score2);
    });

    it("should apply difficulty multipliers", () => {
      const easyScore = calculateScore(20, 60, "easy");
      const mediumScore = calculateScore(20, 60, "medium");
      const hardScore = calculateScore(20, 60, "hard");
      expect(hardScore).toBeGreaterThan(mediumScore);
      expect(mediumScore).toBeGreaterThan(easyScore);
    });
  });

  describe("addHighScore", () => {
    it("should add a new score with calculated score field", () => {
      const newScore = addHighScore({
        playerName: "Player1",
        time: 60,
        moves: 20,
        difficulty: "easy",
        date: "2024-01-01T00:00:00Z",
      });

      expect(newScore.playerName).toBe("Player1");
      expect(newScore.score).toBeGreaterThan(0);
      expect(localStorage.setItem).toHaveBeenCalled();
    });

    it("should sort scores by score desc, then time asc", () => {
      addHighScore({ playerName: "A", time: 100, moves: 20, difficulty: "easy", date: "2024-01-01" });
      addHighScore({ playerName: "B", time: 50, moves: 15, difficulty: "easy", date: "2024-01-02" });
      addHighScore({ playerName: "C", time: 80, moves: 25, difficulty: "easy", date: "2024-01-03" });

      const scores = getTopScores("easy", 10);
      expect(scores[0].playerName).toBe("B");
    });

    it("should keep only top 10 scores per difficulty", () => {
      for (let i = 0; i < 15; i++) {
        addHighScore({
          playerName: `Player${i}`,
          time: 100 + i,
          moves: 20 + i,
          difficulty: "easy",
          date: `2024-01-${String(i + 1).padStart(2, "0")}`,
        });
      }

      const scores = getHighScores();
      expect(scores.easy).toHaveLength(10);
    });

    it("should store scores separately for each difficulty", () => {
      addHighScore({ playerName: "EasyPlayer", time: 60, moves: 20, difficulty: "easy", date: "2024-01-01" });
      addHighScore({ playerName: "HardPlayer", time: 120, moves: 40, difficulty: "hard", date: "2024-01-01" });

      const scores = getHighScores();
      expect(scores.easy).toHaveLength(1);
      expect(scores.hard).toHaveLength(1);
      expect(scores.medium).toHaveLength(0);
    });
  });

  describe("Settings", () => {
    it("should return default settings when localStorage is empty", () => {
      const settings = getSettings();
      expect(settings.volume).toBe(50);
      expect(settings.theme).toBe("system");
    });

    it("should save and retrieve settings", () => {
      const newSettings = { volume: 75, theme: "dark" as const };
      saveSettings(newSettings);
      
      const retrieved = getSettings();
      expect(retrieved.volume).toBe(75);
      expect(retrieved.theme).toBe("dark");
    });

    it("should update individual setting", () => {
      updateSetting("volume", 25);
      
      const settings = getSettings();
      expect(settings.volume).toBe(25);
      expect(settings.theme).toBe("system");
    });
  });
});
