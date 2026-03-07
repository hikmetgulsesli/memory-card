import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { VictoryScreen } from "./VictoryScreen";
import * as scoresModule from "@/lib/scores";
import type { Difficulty } from "@/lib/types";

// Mock the scores module
vi.mock("@/lib/scores", () => ({
  saveScore: vi.fn(),
  getHighScore: vi.fn(),
}));

describe("VictoryScreen", () => {
  const mockOnPlayAgain = vi.fn();
  const mockOnChangeDifficulty = vi.fn();
  const mockOnMainMenu = vi.fn();
  const mockFormatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const defaultProps = {
    score: 950,
    timeElapsed: 45,
    moves: 24,
    combo: 6,
    difficulty: "medium" as Difficulty,
    onPlayAgain: mockOnPlayAgain,
    onChangeDifficulty: mockOnChangeDifficulty,
    onMainMenu: mockOnMainMenu,
    formatTime: mockFormatTime,
  };

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(scoresModule.getHighScore).mockReturnValue(800);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("Rendering", () => {
    it("should render congratulations title", () => {
      render(<VictoryScreen {...defaultProps} />);
      expect(screen.getByText("CONGRATULATIONS!")).toBeTruthy();
    });

    it("should render Memory Game header", () => {
      render(<VictoryScreen {...defaultProps} />);
      expect(screen.getByText("Memory Game")).toBeTruthy();
    });

    it("should render score breakdown section", () => {
      render(<VictoryScreen {...defaultProps} />);
      expect(screen.getByText("Score Breakdown")).toBeTruthy();
    });

    it("should render base score row", () => {
      render(<VictoryScreen {...defaultProps} />);
      expect(screen.getByText("Base Score")).toBeTruthy();
    });

    it("should render combo bonus row", () => {
      render(<VictoryScreen {...defaultProps} />);
      expect(screen.getByText("Combo Bonus")).toBeTruthy();
    });

    it("should render time row", () => {
      render(<VictoryScreen {...defaultProps} />);
      expect(screen.getByText("Time")).toBeTruthy();
    });

    it("should render moves row", () => {
      render(<VictoryScreen {...defaultProps} />);
      expect(screen.getByText("Moves")).toBeTruthy();
    });

    it("should render total score section", () => {
      render(<VictoryScreen {...defaultProps} />);
      expect(screen.getByText("Total Score")).toBeTruthy();
    });

    it("should display the final score", () => {
      render(<VictoryScreen {...defaultProps} />);
      expect(screen.getByText("950")).toBeTruthy();
    });

    it("should render Play Again button", () => {
      render(<VictoryScreen {...defaultProps} />);
      expect(screen.getByRole("button", { name: /Play Again/i })).toBeTruthy();
    });

    it("should render Change Difficulty button", () => {
      render(<VictoryScreen {...defaultProps} />);
      expect(screen.getByRole("button", { name: /Change Difficulty/i })).toBeTruthy();
    });

    it("should render Return to Main Menu link", () => {
      render(<VictoryScreen {...defaultProps} />);
      expect(screen.getByRole("button", { name: /Return to Main Menu/i })).toBeTruthy();
    });
  });

  describe("Star Rating", () => {
    it("should render 3 star icons", () => {
      const { container } = render(<VictoryScreen {...defaultProps} />);
      // Find all SVG elements with star-animate class (the star rating stars)
      const starIcons = container.querySelectorAll(".star-animate");
      expect(starIcons.length).toBe(3);
    });

    it("should render stars with correct colors", () => {
      const { container } = render(<VictoryScreen {...defaultProps} />);
      const starIcons = container.querySelectorAll(".star-animate");
      starIcons.forEach(star => {
        expect(star.classList.contains("text-yellow-400")).toBe(true);
        expect(star.classList.contains("fill-current")).toBe(true);
      });
    });
  });

  describe("Confetti Animation", () => {
    it("should render confetti elements", () => {
      const { container } = render(<VictoryScreen {...defaultProps} />);
      const confetti = container.querySelectorAll(".confetti");
      expect(confetti.length).toBeGreaterThan(0);
    });
  });

  describe("New Record Badge", () => {
    it("should show NEW RECORD! badge when score is higher than high score", () => {
      vi.mocked(scoresModule.getHighScore).mockReturnValue(800);
      render(<VictoryScreen {...defaultProps} score={950} />);
      expect(screen.getByText("NEW RECORD!")).toBeTruthy();
    });

    it("should not show NEW RECORD! badge when score is not higher", () => {
      vi.mocked(scoresModule.getHighScore).mockReturnValue(1000);
      render(<VictoryScreen {...defaultProps} score={950} />);
      expect(screen.queryByText("NEW RECORD!")).toBeNull();
    });
  });

  describe("Button Interactions", () => {
    it("should call onPlayAgain when Play Again button is clicked", () => {
      render(<VictoryScreen {...defaultProps} />);
      const playAgainButton = screen.getByRole("button", { name: /Play Again/i });
      fireEvent.click(playAgainButton);
      expect(mockOnPlayAgain).toHaveBeenCalledTimes(1);
    });

    it("should call onChangeDifficulty when Change Difficulty button is clicked", () => {
      render(<VictoryScreen {...defaultProps} />);
      const changeDiffButton = screen.getByRole("button", { name: /Change Difficulty/i });
      fireEvent.click(changeDiffButton);
      expect(mockOnChangeDifficulty).toHaveBeenCalledTimes(1);
    });

    it("should call onMainMenu when Return to Main Menu is clicked", () => {
      render(<VictoryScreen {...defaultProps} />);
      const mainMenuButton = screen.getByRole("button", { name: /Return to Main Menu/i });
      fireEvent.click(mainMenuButton);
      expect(mockOnMainMenu).toHaveBeenCalledTimes(1);
    });
  });

  describe("Score Saving", () => {
    it("should save score on mount", () => {
      render(<VictoryScreen {...defaultProps} />);
      expect(scoresModule.saveScore).toHaveBeenCalledWith({
        playerName: "Anonymous",
        time: 45,
        moves: 24,
        score: 950,
        difficulty: "medium",
      });
    });

    it("should save score with correct difficulty", () => {
      render(<VictoryScreen {...defaultProps} difficulty="hard" />);
      expect(scoresModule.saveScore).toHaveBeenCalledWith(
        expect.objectContaining({ difficulty: "hard" })
      );
    });
  });

  describe("Score Display", () => {
    it("should format time correctly", () => {
      render(<VictoryScreen {...defaultProps} timeElapsed={125} />);
      // 125 seconds = 2:05
      expect(screen.getByText("2:05")).toBeTruthy();
    });

    it("should display combo bonus correctly", () => {
      render(<VictoryScreen {...defaultProps} combo={6} />);
      // combo bonus = 6 * 50 = 300
      expect(screen.getByText("+300")).toBeTruthy();
    });

    it("should display base score", () => {
      render(<VictoryScreen {...defaultProps} />);
      expect(screen.getByText("1000")).toBeTruthy();
    });
  });

  describe("Victory Screen Trigger", () => {
    it("should render when game is complete", () => {
      const { container } = render(<VictoryScreen {...defaultProps} />);
      // Should have the victory screen container
      expect(container.querySelector(".fixed")).toBeTruthy();
    });
  });
});
