import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { GameBoardHeader } from "./GameBoardHeader";

describe("GameBoardHeader", () => {
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const defaultProps = {
    timeElapsed: 225,
    score: 2450,
    combo: 3,
    onPause: vi.fn(),
    formatTime,
  };

  it("renders correctly with all props", () => {
    render(<GameBoardHeader {...defaultProps} />);

    expect(screen.getByTestId("game-board-header")).toBeTruthy();
    expect(screen.getByTestId("pause-button")).toBeTruthy();
    expect(screen.getByTestId("timer-display").textContent).toBe("03:45");
    expect(screen.getByTestId("score-display").textContent).toBe("2,450");
    expect(screen.getByTestId("combo-display").textContent).toBe("x3");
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

      expect(screen.getByTestId("pause-button").getAttribute("aria-label")).toBe(
        "Pause game"
      );
    });
  });

  describe("Timer Display", () => {
    it("formats time correctly for MM:SS", () => {
      const { rerender } = render(
        <GameBoardHeader {...defaultProps} timeElapsed={0} />
      );
      expect(screen.getByTestId("timer-display").textContent).toBe("00:00");

      rerender(<GameBoardHeader {...defaultProps} timeElapsed={59} />);
      expect(screen.getByTestId("timer-display").textContent).toBe("00:59");

      rerender(<GameBoardHeader {...defaultProps} timeElapsed={60} />);
      expect(screen.getByTestId("timer-display").textContent).toBe("01:00");

      rerender(<GameBoardHeader {...defaultProps} timeElapsed={3599} />);
      expect(screen.getByTestId("timer-display").textContent).toBe("59:59");
    });

    it("has correct aria-label for accessibility", () => {
      render(<GameBoardHeader {...defaultProps} timeElapsed={225} />);

      expect(screen.getByTestId("timer-display").getAttribute("aria-label")).toBe(
        "Time elapsed: 03:45"
      );
    });
  });

  describe("Score Display", () => {
    it("formats score with thousand separators", () => {
      const { rerender } = render(
        <GameBoardHeader {...defaultProps} score={0} />
      );
      expect(screen.getByTestId("score-display").textContent).toBe("0");

      rerender(<GameBoardHeader {...defaultProps} score={999} />);
      expect(screen.getByTestId("score-display").textContent).toBe("999");

      rerender(<GameBoardHeader {...defaultProps} score={1000} />);
      expect(screen.getByTestId("score-display").textContent).toBe("1,000");

      rerender(<GameBoardHeader {...defaultProps} score={1234567} />);
      expect(screen.getByTestId("score-display").textContent).toBe("1,234,567");
    });

    it("displays 'Score' label", () => {
      render(<GameBoardHeader {...defaultProps} />);

      expect(screen.getByText("Score")).toBeTruthy();
    });
  });

  describe("Combo Display", () => {
    it("displays combo with x prefix", () => {
      const { rerender } = render(
        <GameBoardHeader {...defaultProps} combo={1} />
      );
      expect(screen.getByTestId("combo-display").textContent).toBe("x1");

      rerender(<GameBoardHeader {...defaultProps} combo={5} />);
      expect(screen.getByTestId("combo-display").textContent).toBe("x5");

      rerender(<GameBoardHeader {...defaultProps} combo={10} />);
      expect(screen.getByTestId("combo-display").textContent).toBe("x10");
    });

    it("displays 'Combo' label", () => {
      render(<GameBoardHeader {...defaultProps} />);

      expect(screen.getByText("Combo")).toBeTruthy();
    });

    it("applies combo animation class when combo > 1", () => {
      const { rerender } = render(
        <GameBoardHeader {...defaultProps} combo={1} />
      );
      expect(screen.getByTestId("combo-display").classList.contains("combo-animate")).toBe(false);

      rerender(<GameBoardHeader {...defaultProps} combo={2} />);
      expect(screen.getByTestId("combo-display").classList.contains("combo-animate")).toBe(true);
    });
  });

  describe("Responsive Layout", () => {
    it("renders header with sticky positioning", () => {
      const { container } = render(<GameBoardHeader {...defaultProps} />);

      const header = container.querySelector("header");
      expect(header?.classList.contains("sticky")).toBe(true);
      expect(header?.classList.contains("top-0")).toBe(true);
    });

    it("renders timer with monospace font class", () => {
      const { container } = render(<GameBoardHeader {...defaultProps} />);

      const timer = container.querySelector("time");
      expect(timer?.classList.contains("font-mono")).toBe(true);
    });

    it("renders score and combo with responsive text size", () => {
      render(<GameBoardHeader {...defaultProps} />);

      const score = screen.getByTestId("score-display");
      const combo = screen.getByTestId("combo-display");
      expect(score.classList.contains("text-lg")).toBe(true);
      expect(combo.classList.contains("text-lg")).toBe(true);
    });

    it("renders with responsive padding", () => {
      const { container } = render(<GameBoardHeader {...defaultProps} />);

      const header = container.querySelector("header");
      expect(header?.classList.contains("px-4")).toBe(true);
    });
  });

  describe("Styling", () => {
    it("has correct border styling", () => {
      const { container } = render(<GameBoardHeader {...defaultProps} />);

      const header = container.querySelector("header");
      expect(header?.classList.contains("border-b")).toBe(true);
    });

    it("has backdrop blur effect", () => {
      const { container } = render(<GameBoardHeader {...defaultProps} />);

      const header = container.querySelector("header");
      expect(header?.classList.contains("backdrop-blur-md")).toBe(true);
    });
  });
});
