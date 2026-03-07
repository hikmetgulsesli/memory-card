import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { StatsDisplay } from "./StatsDisplay";

describe("StatsDisplay", () => {
  const defaultProps = {
    moves: 12,
    matchedPairs: 4,
    totalPairs: 8,
  };

  it("renders correctly with all props", () => {
    render(<StatsDisplay {...defaultProps} />);

    expect(screen.getByTestId("stats-display")).toBeTruthy();
    expect(screen.getByTestId("moves-count").textContent).toBe("12");
    expect(screen.getByTestId("matched-count").textContent).toBe("4/8");
  });

  describe("Moves Display", () => {
    it("displays moves count", () => {
      render(<StatsDisplay {...defaultProps} moves={25} />);

      expect(screen.getByTestId("moves-count").textContent).toBe("25");
    });

    it("displays zero moves correctly", () => {
      render(<StatsDisplay {...defaultProps} moves={0} />);

      expect(screen.getByTestId("moves-count").textContent).toBe("0");
    });

    it("has correct label", () => {
      render(<StatsDisplay {...defaultProps} />);

      expect(screen.getByText("Moves:")).toBeTruthy();
    });

    it("renders in moves stat container", () => {
      render(<StatsDisplay {...defaultProps} />);

      expect(screen.getByTestId("moves-stat")).toBeTruthy();
    });
  });

  describe("Matched Pairs Display", () => {
    it("displays matched pairs with total", () => {
      render(<StatsDisplay {...defaultProps} matchedPairs={6} totalPairs={8} />);

      expect(screen.getByTestId("matched-count").textContent).toBe("6/8");
    });

    it("displays zero matched correctly", () => {
      render(<StatsDisplay {...defaultProps} matchedPairs={0} totalPairs={12} />);

      expect(screen.getByTestId("matched-count").textContent).toBe("0/12");
    });

    it("displays all matched correctly", () => {
      render(<StatsDisplay {...defaultProps} matchedPairs={8} totalPairs={8} />);

      expect(screen.getByTestId("matched-count").textContent).toBe("8/8");
    });

    it("has correct label", () => {
      render(<StatsDisplay {...defaultProps} />);

      expect(screen.getByText("Matched:")).toBeTruthy();
    });

    it("renders in matched stat container", () => {
      render(<StatsDisplay {...defaultProps} />);

      expect(screen.getByTestId("matched-stat")).toBeTruthy();
    });
  });

  describe("Styling", () => {
    it("has correct pill/badge styling", () => {
      const { container } = render(<StatsDisplay {...defaultProps} />);

      const element = container.firstChild as HTMLElement;
      expect(element.classList.contains("bg-primary/10")).toBe(true);
      expect(element.classList.contains("rounded-full")).toBe(true);
    });

    it("displays stats with separator", () => {
      const { container } = render(<StatsDisplay {...defaultProps} />);

      const separator = container.querySelector(".w-px");
      expect(separator).toBeTruthy();
    });

    it("uses flex layout", () => {
      const { container } = render(<StatsDisplay {...defaultProps} />);

      const element = container.firstChild as HTMLElement;
      expect(element.classList.contains("flex")).toBe(true);
    });
  });

  describe("Updates", () => {
    it("updates when moves prop changes", () => {
      const { rerender } = render(<StatsDisplay {...defaultProps} moves={5} />);

      expect(screen.getByTestId("moves-count").textContent).toBe("5");

      rerender(<StatsDisplay {...defaultProps} moves={15} />);

      expect(screen.getByTestId("moves-count").textContent).toBe("15");
    });

    it("updates when matchedPairs prop changes", () => {
      const { rerender } = render(
        <StatsDisplay {...defaultProps} matchedPairs={2} totalPairs={8} />
      );

      expect(screen.getByTestId("matched-count").textContent).toBe("2/8");

      rerender(<StatsDisplay {...defaultProps} matchedPairs={6} totalPairs={8} />);

      expect(screen.getByTestId("matched-count").textContent).toBe("6/8");
    });

    it("updates when totalPairs prop changes", () => {
      const { rerender } = render(
        <StatsDisplay {...defaultProps} matchedPairs={4} totalPairs={8} />
      );

      expect(screen.getByTestId("matched-count").textContent).toBe("4/8");

      rerender(<StatsDisplay {...defaultProps} matchedPairs={4} totalPairs={12} />);

      expect(screen.getByTestId("matched-count").textContent).toBe("4/12");
    });
  });
});
