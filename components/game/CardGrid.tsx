"use client";

import { Card as CardType, Difficulty } from "@/lib/types";
import { Card } from "./Card";

interface CardGridProps {
  cards: CardType[];
  difficulty: Difficulty;
  onFlipCard: (index: number) => void;
}

function getGridClass(difficulty: Difficulty): string {
  switch (difficulty) {
    case "easy":
      return "card-grid-4x3";
    case "medium":
      return "card-grid-4x4";
    case "hard":
      return "card-grid-6x4";
  }
}

function getCardSize(difficulty: Difficulty): "small" | "medium" | "large" {
  switch (difficulty) {
    case "easy":
      return "large";
    case "medium":
      return "medium";
    case "hard":
      return "small";
  }
}

export function CardGrid({ cards, difficulty, onFlipCard }: CardGridProps) {
  const gridClass = getGridClass(difficulty);
  const cardSize = getCardSize(difficulty);

  return (
    <div className={`${gridClass} h-full w-full`} data-testid="card-grid">
      {cards.map((card, index) => (
        <Card
          key={card.id}
          card={card}
          onClick={() => onFlipCard(index)}
          size={cardSize}
        />
      ))}
    </div>
  );
}
