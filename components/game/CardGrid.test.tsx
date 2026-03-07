import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { CardGrid } from "./CardGrid";
import type { Card } from "@/lib/types";

// Mock the Card component
vi.mock("./Card", () => ({
  Card: ({ card, onClick }: { card: Card; onClick: () => void }) => (
    <div data-testid={`card-${card.id}`} onClick={onClick}>
      {card.emoji}
    </div>
  ),
}));

describe("CardGrid", () => {
  const mockOnFlipCard = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  const createCards = (count: number): Card[] => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      emoji: "🐶",
      isFlipped: false,
      isMatched: false,
    }));
  };

  describe("Easy Difficulty (4x3)", () => {
    it("should render 12 cards for easy difficulty", () => {
      const cards = createCards(12);
      render(
        <CardGrid
          cards={cards}
          difficulty="easy"
          onFlipCard={mockOnFlipCard}
        />
      );

      expect(screen.getByTestId("card-grid")).toBeTruthy();
      expect(screen.getAllByText("🐶").length).toBe(12);
    });

    it("should apply correct grid class for easy difficulty", () => {
      const cards = createCards(12);
      const { container } = render(
        <CardGrid
          cards={cards}
          difficulty="easy"
          onFlipCard={mockOnFlipCard}
        />
      );

      const grid = container.querySelector(".card-grid-4x3");
      expect(grid).toBeTruthy();
    });
  });

  describe("Medium Difficulty (4x4)", () => {
    it("should render 16 cards for medium difficulty", () => {
      const cards = createCards(16);
      render(
        <CardGrid
          cards={cards}
          difficulty="medium"
          onFlipCard={mockOnFlipCard}
        />
      );

      expect(screen.getAllByText("🐶").length).toBe(16);
    });

    it("should apply correct grid class for medium difficulty", () => {
      const cards = createCards(16);
      const { container } = render(
        <CardGrid
          cards={cards}
          difficulty="medium"
          onFlipCard={mockOnFlipCard}
        />
      );

      const grid = container.querySelector(".card-grid-4x4");
      expect(grid).toBeTruthy();
    });
  });

  describe("Hard Difficulty (6x4)", () => {
    it("should render 24 cards for hard difficulty", () => {
      const cards = createCards(24);
      render(
        <CardGrid
          cards={cards}
          difficulty="hard"
          onFlipCard={mockOnFlipCard}
        />
      );

      expect(screen.getAllByText("🐶").length).toBe(24);
    });

    it("should apply correct grid class for hard difficulty", () => {
      const cards = createCards(24);
      const { container } = render(
        <CardGrid
          cards={cards}
          difficulty="hard"
          onFlipCard={mockOnFlipCard}
        />
      );

      const grid = container.querySelector(".card-grid-6x4");
      expect(grid).toBeTruthy();
    });
  });

  describe("Card Interaction", () => {
    it("should call onFlipCard when a card is clicked", () => {
      const cards = createCards(12);
      render(
        <CardGrid
          cards={cards}
          difficulty="easy"
          onFlipCard={mockOnFlipCard}
        />
      );

      const firstCard = screen.getByTestId("card-0");
      firstCard.click();

      expect(mockOnFlipCard).toHaveBeenCalledWith(0);
    });

    it("should pass correct index when different cards are clicked", () => {
      const cards = createCards(12);
      render(
        <CardGrid
          cards={cards}
          difficulty="easy"
          onFlipCard={mockOnFlipCard}
        />
      );

      screen.getByTestId("card-5").click();
      expect(mockOnFlipCard).toHaveBeenCalledWith(5);

      screen.getByTestId("card-10").click();
      expect(mockOnFlipCard).toHaveBeenCalledWith(10);
    });
  });

  describe("Grid Layout", () => {
    it("should render grid container with proper structure", () => {
      const cards = createCards(12);
      render(
        <CardGrid
          cards={cards}
          difficulty="easy"
          onFlipCard={mockOnFlipCard}
        />
      );

      const grid = screen.getByTestId("card-grid");
      expect(grid.className).toContain("h-full");
      expect(grid.className).toContain("w-full");
    });
  });
});
