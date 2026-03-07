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

    expect(screen.getByTestId("stats-display")).toBeInTheDocument();
    expect(screen.getByTestId("moves-count")).toHaveTextContent("12");
    expect(screen.getByTestId("matched-count")).toHaveTextContent("4/8");
  });

  describe("Moves Display", () => {
    it("displays moves count", () => {
      render(<StatsDisplay {...defaultProps} moves={25} />);

      expect(screen.getByTestId("moves-count")).toHaveTextContent("25");
    });

    it("displays zero moves correctly", () => {
      render(<StatsDisplay {...defaultProps} moves={0} />);

      expect(screen.getByTestId("moves-count")).toHaveTextContent("0");
    });

    it("has correct label", () => {
      render(<StatsDisplay {...defaultProps} />);

      expect(screen.getByText("Moves:")).toBeInTheDocument();
    });

    it("renders in moves stat container", () => {
      render(<StatsDisplay {...defaultProps} />);

      expect(screen.getByTestId("moves-stat")).toBeInTheDocument();
    });
  });

  describe("Matched Pairs Display", () => {
    it("displays matched pairs with total", () => {
      render(<StatsDisplay {...defaultProps} matchedPairs={6} totalPairs={8} />);

      expect(screen.getByTestId("matched-count")).toHaveTextContent("6/8");
    });

    it("displays zero matched correctly", () => {
      render(<StatsDisplay {...defaultProps} matchedPairs={0} totalPairs={12} />);

      expect(screen.getByTestId("matched-count")).toHaveTextContent("0/12");
    });

    it("displays all matched correctly", () => {
      render(<StatsDisplay {...defaultProps} matchedPairs={8} totalPairs={8} />);

      expect(screen.getByTestId("matched-count")).toHaveTextContent("8/8");
    });

    it("has correct label", () => {
      render(<StatsDisplay {...defaultProps} />);

      expect(screen.getByText("Matched:")).toBeInTheDocument();
    });

    it("renders in matched stat container", () => {
      render(<StatsDisplay {...defaultProps} />);

      expect(screen.getByTestId("matched-stat")).toBeInTheDocument();
    });
  });

  describe("Styling", () => {
    it("has correct pill/badge styling", () => {
      render(<StatsDisplay {...defaultProps} />);

      const element = screen.getByTestId("stats-display");
      expect(element).toHaveClass("bg-primary/10");
      expect(element).toHaveClass("rounded-full");
    });

    it("displays stats with separator", () => {
      const { container } = render(<StatsDisplay {...defaultProps} />);

      const separator = container.querySelector(".w-px");
      expect(separator).toBeInTheDocument();
    });

    it("uses flex layout", () => {
      render(<StatsDisplay {...defaultProps} />);

      const element = screen.getByTestId("stats-display");
      expect(element).toHaveClass("flex");
    });
  });

  describe("Updates", () => {
    it("updates when moves prop changes", () => {
      const { rerender } = render(<StatsDisplay {...defaultProps} moves={5} />);

      expect(screen.getByTestId("moves-count")).toHaveTextContent("5");

      rerender(<StatsDisplay {...defaultProps} moves={15} />);

      expect(screen.getByTestId("moves-count")).toHaveTextContent("15");
    });

    it("updates when matchedPairs prop changes", () => {
      const { rerender } = render(
        <StatsDisplay {...defaultProps} matchedPairs={2} totalPairs={8} />
      );

      expect(screen.getByTestId("matched-count")).toHaveTextContent("2/8");

      rerender(<StatsDisplay {...defaultProps} matchedPairs={6} totalPairs={8} />);

      expect(screen.getByTestId("matched-count")).toHaveTextContent("6/8");
    });

    it("updates when totalPairs prop changes", () => {
      const { rerender } = render(
        <StatsDisplay {...defaultProps} matchedPairs={4} totalPairs={8} />
      );

      expect(screen.getByTestId("matched-count")).toHaveTextContent("4/8");

      rerender(<StatsDisplay {...defaultProps} matchedPairs={4} totalPairs={12} />);

      expect(screen.getByTestId("matched-count")).toHaveTextContent("4/12");
    });
  });
});
