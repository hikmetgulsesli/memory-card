import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { GameBoardHeader } from "./GameBoardHeader";

describe("GameBoardHeader", () => {
  const defaultProps = {
    timeElapsed: 225,
    score: 2450,
    combo: 3,
    onPause: vi.fn(),
  };

  it("renders correctly with all props", () => {
    render(<GameBoardHeader {...defaultProps} />);

    expect(screen.getByTestId("game-board-header")).toBeInTheDocument();
    expect(screen.getByTestId("pause-button")).toBeInTheDocument();
    expect(screen.getByTestId("timer-display")).toHaveTextContent("03:45");
    expect(screen.getByTestId("score-display")).toHaveTextContent("2,450");
    expect(screen.getByTestId("combo-display")).toHaveTextContent("x3");
  });

  describe("Pause Button", () => {
    it("calls onPause when clicked", () => {
      const onPause = vi.fn();
      render(<GameBoardHeader {...defaultProps} onPause={onPause} />);

      fireEvent.click(screen.getByTestId("pause-button"));
      expect(onPause).toHaveBeenCalledTimes(1);
    });

    it("has correct aria-label for accessibility", () => {
      render(<GameBoardHeader {...defaultProps} />);

      expect(screen.getByTestId("pause-button")).toHaveAttribute(
        "aria-label",
        "Pause game"
      );
    });
  });

  describe("Timer Display", () => {
    it("formats time correctly for MM:SS", () => {
      const { rerender } = render(
        <GameBoardHeader {...defaultProps} timeElapsed={0} />
      );
      expect(screen.getByTestId("timer-display")).toHaveTextContent("00:00");

      rerender(<GameBoardHeader {...defaultProps} timeElapsed={59} />);
      expect(screen.getByTestId("timer-display")).toHaveTextContent("00:59");

      rerender(<GameBoardHeader {...defaultProps} timeElapsed={60} />);
      expect(screen.getByTestId("timer-display")).toHaveTextContent("01:00");

      rerender(<GameBoardHeader {...defaultProps} timeElapsed={3599} />);
      expect(screen.getByTestId("timer-display")).toHaveTextContent("59:59");
    });

    it("has correct aria-label for accessibility", () => {
      render(<GameBoardHeader {...defaultProps} timeElapsed={225} />);

      expect(screen.getByTestId("timer-display")).toHaveAttribute(
        "aria-label",
        "Time elapsed: 03:45"
      );
    });
  });

  describe("Score Display", () => {
    it("formats score with thousand separators", () => {
      const { rerender } = render(
        <GameBoardHeader {...defaultProps} score={0} />
      );
      expect(screen.getByTestId("score-display")).toHaveTextContent("0");

      rerender(<GameBoardHeader {...defaultProps} score={999} />);
      expect(screen.getByTestId("score-display")).toHaveTextContent("999");

      rerender(<GameBoardHeader {...defaultProps} score={1000} />);
      expect(screen.getByTestId("score-display")).toHaveTextContent("1,000");

      rerender(<GameBoardHeader {...defaultProps} score={1234567} />);
      expect(screen.getByTestId("score-display")).toHaveTextContent("1,234,567");
    });

    it("displays 'Score' label", () => {
      render(<GameBoardHeader {...defaultProps} />);

      expect(screen.getByText("Score")).toBeInTheDocument();
    });
  });

  describe("Combo Display", () => {
    it("displays combo with x prefix", () => {
      const { rerender } = render(
        <GameBoardHeader {...defaultProps} combo={1} />
      );
      expect(screen.getByTestId("combo-display")).toHaveTextContent("x1");

      rerender(<GameBoardHeader {...defaultProps} combo={5} />);
      expect(screen.getByTestId("combo-display")).toHaveTextContent("x5");

      rerender(<GameBoardHeader {...defaultProps} combo={10} />);
      expect(screen.getByTestId("combo-display")).toHaveTextContent("x10");
    });

    it("displays 'Combo' label", () => {
      render(<GameBoardHeader {...defaultProps} />);

      expect(screen.getByText("Combo")).toBeInTheDocument();
    });

    it("applies combo animation class when combo > 1", () => {
      const { rerender } = render(
        <GameBoardHeader {...defaultProps} combo={1} />
      );
      expect(screen.getByTestId("combo-display")).not.toHaveClass("combo-animate");

      rerender(<GameBoardHeader {...defaultProps} combo={2} />);
      expect(screen.getByTestId("combo-display")).toHaveClass("combo-animate");
    });
  });

  describe("Responsive Layout", () => {
    it("renders header with sticky positioning", () => {
      render(<GameBoardHeader {...defaultProps} />);

      const header = screen.getByTestId("game-board-header");
      expect(header).toHaveClass("sticky");
      expect(header).toHaveClass("top-0");
    });

    it("renders timer with monospace font class", () => {
      render(<GameBoardHeader {...defaultProps} />);

      const timer = screen.getByTestId("timer-display");
      expect(timer).toHaveClass("font-mono");
    });

    it("renders score and combo with responsive text size", () => {
      render(<GameBoardHeader {...defaultProps} />);

      const score = screen.getByTestId("score-display");
      const combo = screen.getByTestId("combo-display");
      expect(score).toHaveClass("text-lg");
      expect(combo).toHaveClass("text-lg");
    });

    it("renders with responsive padding", () => {
      render(<GameBoardHeader {...defaultProps} />);

      const header = screen.getByTestId("game-board-header");
      expect(header).toHaveClass("px-4");
    });
  });

  describe("Styling", () => {
    it("has correct border styling", () => {
      render(<GameBoardHeader {...defaultProps} />);

      const header = screen.getByTestId("game-board-header");
      expect(header).toHaveClass("border-b");
    });

    it("has backdrop blur effect", () => {
      render(<GameBoardHeader {...defaultProps} />);

      const header = screen.getByTestId("game-board-header");
      expect(header).toHaveClass("backdrop-blur-md");
    });
  });
});
