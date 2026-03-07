"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { cn } from "@/lib/utils";
import { HelpCircle } from "lucide-react";

export type Difficulty = "easy" | "medium" | "hard";
export type CardState = "face-down" | "face-up" | "matched";

export interface Card {
  id: number;
  emoji: string;
  state: CardState;
}

interface CardGridProps {
  difficulty: Difficulty;
  onCardFlip?: (card: Card) => void;
  onMatch?: (card1: Card, card2: Card) => void;
  onMismatch?: (card1: Card, card2: Card) => void;
  onGameComplete?: () => void;
  className?: string;
}

const DIFFICULTY_CONFIG = {
  easy: { rows: 3, cols: 4, pairs: 6 },
  medium: { rows: 4, cols: 4, pairs: 8 },
  hard: { rows: 4, cols: 6, pairs: 12 },
};

const EMOJIS = [
  "🐶", "🐱", "🦊", "🐻", "🐼", "🐨",
  "🐯", "🦁", "🐮", "🐷", "🐸", "🐙",
  "🦄", "🐝", "🦋", "🐞", "🐠", "🐡",
];

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function createCards(pairs: number): Card[] {
  const selectedEmojis = EMOJIS.slice(0, pairs);
  const cardPairs = [...selectedEmojis, ...selectedEmojis];
  const shuffled = shuffleArray(cardPairs);
  
  return shuffled.map((emoji, index) => ({
    id: index,
    emoji,
    state: "face-down" as CardState,
  }));
}

export function CardGrid({
  difficulty,
  onCardFlip,
  onMatch,
  onMismatch,
  onGameComplete,
  className,
}: CardGridProps) {
  const config = DIFFICULTY_CONFIG[difficulty];
  const [cards, setCards] = useState<Card[]>(() => createCards(config.pairs));
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [isChecking, setIsChecking] = useState(false);

  // Reset cards when difficulty changes - schedule state updates in a microtask
  const prevDifficultyRef = useRef<Difficulty>(difficulty);
  useEffect(() => {
    if (prevDifficultyRef.current !== difficulty) {
      prevDifficultyRef.current = difficulty;
      queueMicrotask(() => {
        setCards(createCards(config.pairs));
        setFlippedCards([]);
        setIsChecking(false);
      });
    }
  }, [difficulty, config.pairs]);

  // Check for game completion
  useEffect(() => {
    if (cards.length > 0 && cards.every((card) => card.state === "matched")) {
      onGameComplete?.();
    }
  }, [cards, onGameComplete]);

  // Handle card flip logic
  const handleCardClick = useCallback(
    (cardId: number) => {
      if (isChecking) return;
      
      const card = cards.find((c) => c.id === cardId);
      if (!card || card.state !== "face-down") return;
      if (flippedCards.length >= 2) return;

      const newFlippedCards = [...flippedCards, cardId];
      setFlippedCards(newFlippedCards);
      
      setCards((prev) =>
        prev.map((c) =>
          c.id === cardId ? { ...c, state: "face-up" } : c
        )
      );
      
      onCardFlip?.(card);

      // Check for match when 2 cards are flipped
      if (newFlippedCards.length === 2) {
        setIsChecking(true);
        const [firstId, secondId] = newFlippedCards;
        const firstCard = cards.find((c) => c.id === firstId);
        const secondCard = cards.find((c) => c.id === secondId);

        if (firstCard && secondCard) {
          if (firstCard.emoji === secondCard.emoji) {
            // Match found
            setTimeout(() => {
              setCards((prev) =>
                prev.map((c) =>
                  c.id === firstId || c.id === secondId
                    ? { ...c, state: "matched" }
                    : c
                )
              );
              setFlippedCards([]);
              setIsChecking(false);
              onMatch?.(firstCard, secondCard);
            }, 500);
          } else {
            // No match
            setTimeout(() => {
              setCards((prev) =>
                prev.map((c) =>
                  c.id === firstId || c.id === secondId
                    ? { ...c, state: "face-down" }
                    : c
                )
              );
              setFlippedCards([]);
              setIsChecking(false);
              onMismatch?.(firstCard, secondCard);
            }, 1000);
          }
        }
      }
    },
    [cards, flippedCards, isChecking, onCardFlip, onMatch, onMismatch]
  );

  // Grid columns class based on difficulty
  const gridColsClass = {
    easy: "grid-cols-4",
    medium: "grid-cols-4",
    hard: "grid-cols-6",
  }[difficulty];

  return (
    <div
      className={cn(
        "grid gap-2 sm:gap-3 md:gap-4 w-full max-w-2xl mx-auto",
        gridColsClass,
        className
      )}
      data-testid="card-grid"
      data-difficulty={difficulty}
    >
      {cards.map((card) => (
        <CardItem
          key={card.id}
          card={card}
          onClick={() => handleCardClick(card.id)}
        />
      ))}
    </div>
  );
}

interface CardItemProps {
  card: Card;
  onClick: () => void;
}

function CardItem({ card, onClick }: CardItemProps) {
  const isFaceUp = card.state === "face-up" || card.state === "matched";
  const isMatched = card.state === "matched";

  return (
    <button
      onClick={onClick}
      disabled={isMatched || isFaceUp}
      className={cn(
        "relative aspect-square w-full rounded-xl transition-all duration-200",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e11d48] focus-visible:ring-offset-2",
        "cursor-pointer disabled:cursor-default",
        isMatched && "ring-2 ring-green-400 shadow-[0_0_15px_rgba(74,222,128,0.5)]"
      )}
      data-testid={`card-${card.id}`}
      data-state={card.state}
      aria-label={isFaceUp ? card.emoji : "Face down card"}
    >
      {/* Card container with 3D flip */}
      <div
        className={cn(
          "relative w-full h-full transition-transform duration-300 preserve-3d",
          isFaceUp && "rotate-y-180"
        )}
        style={{
          transformStyle: "preserve-3d",
          transform: isFaceUp ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* Face down side */}
        <div
          className={cn(
            "absolute inset-0 rounded-xl flex items-center justify-center",
            "bg-white dark:bg-slate-800 shadow-sm border border-[#e11d48]/10",
            "backface-hidden hover:shadow-md"
          )}
          style={{ backfaceVisibility: "hidden" }}
        >
          <div className="w-1/2 h-1/2 bg-[#e11d48]/10 rounded-full flex items-center justify-center">
            <HelpCircle className="w-6 h-6 sm:w-8 sm:h-8 text-[#e11d48]/40" />
          </div>
        </div>

        {/* Face up side */}
        <div
          className={cn(
            "absolute inset-0 rounded-xl flex items-center justify-center",
            "bg-white dark:bg-slate-800 shadow-md border-2",
            isMatched
              ? "bg-green-50 dark:bg-green-900/30 border-green-400 dark:border-green-600"
              : "border-slate-200 dark:border-slate-700",
            "backface-hidden rotate-y-180"
          )}
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <span className="text-3xl sm:text-4xl md:text-5xl" role="img" aria-label={card.emoji}>
            {card.emoji}
          </span>
        </div>
      </div>
    </button>
  );
}

export default CardGrid;
