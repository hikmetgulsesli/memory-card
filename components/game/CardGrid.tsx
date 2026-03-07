"use client";

import { Card as CardType, Difficulty } from "@/lib/types";
import { Card } from "./Card";

interface CardGridProps {
  cards: CardType[];
  difficulty: Difficulty;
  onFlipCard: (index: number) => void;
}

const difficultyConfig = {
  easy: { gridClass: "card-grid-4x3", cardSize: "large" as const },
  medium: { gridClass: "card-grid-4x4", cardSize: "medium" as const },
  hard: { gridClass: "card-grid-6x4", cardSize: "small" as const },
};

export function CardGrid({ cards, difficulty, onFlipCard }: CardGridProps) {
  const { gridClass, cardSize } = difficultyConfig[difficulty];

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
