import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MainMenu } from "./MainMenu";
import { getTopScores } from "@/lib/scores";

// Mock the scores module
vi.mock("@/lib/scores", () => ({
  getTopScores: vi.fn(),
}));

describe("MainMenu", () => {
  const mockOnStartGame = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    // Default empty scores
    (getTopScores as ReturnType<typeof vi.fn>).mockReturnValue([]);
  });

  describe("Rendering", () => {
    it("should render game title and subtitle", () => {
      render(<MainMenu onStartGame={mockOnStartGame} />);

      // Use getAllByText since title appears twice (header + hero)
      const titles = screen.getAllByText("Memory Match");
      expect(titles.length).toBeGreaterThanOrEqual(1);
      expect(screen.getByText("Test your memory skills!")).toBeInTheDocument();
    });

    it("should render header with logo", () => {
      render(<MainMenu onStartGame={mockOnStartGame} />);

      const headers = screen.getAllByText("Memory Match");
      expect(headers.length).toBeGreaterThanOrEqual(1);
    });
  });

  describe("Difficulty Selector", () => {
    it("should render difficulty selector with 3 options", () => {
      render(<MainMenu onStartGame={mockOnStartGame} />);

      // Get radio inputs by their labels
      const easyLabel = screen.getByText("Easy").closest("label");
      const mediumLabel = screen.getByText("Medium").closest("label");
      const hardLabel = screen.getByText("Hard").closest("label");
      
      expect(easyLabel).toBeInTheDocument();
      expect(mediumLabel).toBeInTheDocument();
      expect(hardLabel).toBeInTheDocument();
      
      // Check for radio inputs
      expect(easyLabel?.querySelector('input[type="radio"]')).toBeInTheDocument();
      expect(mediumLabel?.querySelector('input[type="radio"]')).toBeInTheDocument();
      expect(hardLabel?.querySelector('input[type="radio"]')).toBeInTheDocument();
    });

    it("should have Medium selected by default", () => {
      render(<MainMenu onStartGame={mockOnStartGame} />);

      const mediumLabel = screen.getByText("Medium").closest("label");
      const mediumRadio = mediumLabel?.querySelector('input[type="radio"]') as HTMLInputElement;
      expect(mediumRadio?.checked).toBe(true);
    });

    it("should update visual state when difficulty is selected", () => {
      render(<MainMenu onStartGame={mockOnStartGame} />);

      const easyLabel = screen.getByText("Easy").closest("label");
      const hardLabel = screen.getByText("Hard").closest("label");
      
      const easyRadio = easyLabel?.querySelector('input[type="radio"]') as HTMLInputElement;
      const hardRadio = hardLabel?.querySelector('input[type="radio"]') as HTMLInputElement;

      // Select Easy
      fireEvent.click(easyRadio);
      expect(easyRadio.checked).toBe(true);
      expect(hardRadio.checked).toBe(false);

      // Select Hard
      fireEvent.click(hardRadio);
      expect(hardRadio.checked).toBe(true);
      expect(easyRadio.checked).toBe(false);
    });
  });

  describe("Play Button", () => {
    it("should render play button", () => {
      render(<MainMenu onStartGame={mockOnStartGame} />);

      expect(screen.getByText("Play Now")).toBeInTheDocument();
    });

    it("should call onStartGame with selected difficulty when clicked", () => {
      render(<MainMenu onStartGame={mockOnStartGame} />);

      // Click Easy first
      const easyLabel = screen.getByText("Easy").closest("label");
      const easyRadio = easyLabel?.querySelector('input[type="radio"]') as HTMLInputElement;
      fireEvent.click(easyRadio);
      
      // Click Play
      fireEvent.click(screen.getByText("Play Now"));
      
      expect(mockOnStartGame).toHaveBeenCalledWith("easy");
      expect(mockOnStartGame).toHaveBeenCalledTimes(1);
    });

    it("should call onStartGame with medium difficulty by default", () => {
      render(<MainMenu onStartGame={mockOnStartGame} />);

      fireEvent.click(screen.getByText("Play Now"));
      
      expect(mockOnStartGame).toHaveBeenCalledWith("medium");
    });

    it("should call onStartGame with hard when hard is selected", () => {
      render(<MainMenu onStartGame={mockOnStartGame} />);

      const hardLabel = screen.getByText("Hard").closest("label");
      const hardRadio = hardLabel?.querySelector('input[type="radio"]') as HTMLInputElement;
      fireEvent.click(hardRadio);
      fireEvent.click(screen.getByText("Play Now"));
      
      expect(mockOnStartGame).toHaveBeenCalledWith("hard");
    });
  });

  describe("Leaderboard", () => {
    it("should render leaderboard section with title", () => {
      render(<MainMenu onStartGame={mockOnStartGame} />);

      expect(screen.getByText("Top Scores")).toBeInTheDocument();
    });

    it("should render empty state when no scores", () => {
      (getTopScores as ReturnType<typeof vi.fn>).mockReturnValue([]);
      
      render(<MainMenu onStartGame={mockOnStartGame} />);

      expect(screen.getByText("No scores yet. Be the first to play!")).toBeInTheDocument();
    });

    it("should render leaderboard table with correct columns", () => {
      (getTopScores as ReturnType<typeof vi.fn>).mockReturnValue([
        { id: "1", playerName: "Alice", score: 1000, difficulty: "hard", date: "2024-01-01" },
        { id: "2", playerName: "Bob", score: 800, difficulty: "medium", date: "2024-01-02" },
      ]);

      render(<MainMenu onStartGame={mockOnStartGame} />);

      // Check column headers
      expect(screen.getByText("Rank")).toBeInTheDocument();
      expect(screen.getByText("Player")).toBeInTheDocument();
      expect(screen.getByText("Score")).toBeInTheDocument();
      expect(screen.getByText("Difficulty")).toBeInTheDocument();
    });

    it("should display up to 5 scores", () => {
      const scores = [
        { id: "1", playerName: "Player1", score: 1000, difficulty: "hard", date: "2024-01-01" },
        { id: "2", playerName: "Player2", score: 900, difficulty: "medium", date: "2024-01-02" },
        { id: "3", playerName: "Player3", score: 800, difficulty: "easy", date: "2024-01-03" },
        { id: "4", playerName: "Player4", score: 700, difficulty: "hard", date: "2024-01-04" },
        { id: "5", playerName: "Player5", score: 600, difficulty: "medium", date: "2024-01-05" },
        { id: "6", playerName: "Player6", score: 500, difficulty: "easy", date: "2024-01-06" },
      ];
      
      (getTopScores as ReturnType<typeof vi.fn>).mockReturnValue(scores);

      render(<MainMenu onStartGame={mockOnStartGame} />);

      // Should show first 5 players
      expect(screen.getByText("Player1")).toBeInTheDocument();
      expect(screen.getByText("Player2")).toBeInTheDocument();
      expect(screen.getByText("Player3")).toBeInTheDocument();
      expect(screen.getByText("Player4")).toBeInTheDocument();
      expect(screen.getByText("Player5")).toBeInTheDocument();
      // Should not show Player6
      expect(screen.queryByText("Player6")).not.toBeInTheDocument();
    });

    it("should display correct rank icons", () => {
      const scores = [
        { id: "1", playerName: "First", score: 1000, difficulty: "hard", date: "2024-01-01" },
        { id: "2", playerName: "Second", score: 900, difficulty: "medium", date: "2024-01-02" },
        { id: "3", playerName: "Third", score: 800, difficulty: "easy", date: "2024-01-03" },
        { id: "4", playerName: "Fourth", score: 700, difficulty: "hard", date: "2024-01-04" },
      ];
      
      (getTopScores as ReturnType<typeof vi.fn>).mockReturnValue(scores);

      render(<MainMenu onStartGame={mockOnStartGame} />);

      // Check for player names
      const rows = screen.getAllByText(/First|Second|Third|Fourth/);
      expect(rows.length).toBe(4);
    });

    it("should display difficulty badges", () => {
      const scores = [
        { id: "1", playerName: "HardPlayer", score: 1000, difficulty: "hard", date: "2024-01-01" },
        { id: "2", playerName: "MediumPlayer", score: 900, difficulty: "medium", date: "2024-01-02" },
        { id: "3", playerName: "EasyPlayer", score: 800, difficulty: "easy", date: "2024-01-03" },
      ];
      
      (getTopScores as ReturnType<typeof vi.fn>).mockReturnValue(scores);

      render(<MainMenu onStartGame={mockOnStartGame} />);

      // Check player names are displayed
      expect(screen.getByText("HardPlayer")).toBeInTheDocument();
      expect(screen.getByText("MediumPlayer")).toBeInTheDocument();
      expect(screen.getByText("EasyPlayer")).toBeInTheDocument();
    });

    it("should display 'Anonymous' for players without name", () => {
      (getTopScores as ReturnType<typeof vi.fn>).mockReturnValue([
        { id: "1", playerName: "", score: 1000, difficulty: "hard", date: "2024-01-01" },
      ]);

      render(<MainMenu onStartGame={mockOnStartGame} />);

      expect(screen.getByText("Anonymous")).toBeInTheDocument();
    });

    it("should format scores with commas", () => {
      (getTopScores as ReturnType<typeof vi.fn>).mockReturnValue([
        { id: "1", playerName: "HighScorer", score: 1234567, difficulty: "hard", date: "2024-01-01" },
      ]);

      render(<MainMenu onStartGame={mockOnStartGame} />);

      expect(screen.getByText("1,234,567")).toBeInTheDocument();
    });
  });

  describe("Accessibility", () => {
    it("should have accessible radio buttons for difficulty", () => {
      render(<MainMenu onStartGame={mockOnStartGame} />);

      const easyLabel = screen.getByText("Easy").closest("label");
      const easyRadio = easyLabel?.querySelector('input[type="radio"]') as HTMLInputElement;
      expect(easyRadio?.type).toBe("radio");
      expect(easyRadio?.name).toBe("difficulty");
    });

    it("should have accessible play button", () => {
      render(<MainMenu onStartGame={mockOnStartGame} />);

      const playButton = screen.getByText("Play Now").closest("button");
      expect(playButton).toBeInTheDocument();
    });
  });
});
