"use client";

import { Card } from "./Card";
import { GameState, Difficulty } from "@/lib/types";
import { Pause, Target, Zap } from "lucide-react";

interface GameBoardProps {
  gameState: GameState;
  onPause: () => void;
  onFlipCard: (index: number) => void;
  formatTime: (seconds: number) => string;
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

export function GameBoard({ gameState, onPause, onFlipCard, formatTime }: GameBoardProps) {
  const gridClass = getGridClass(gameState.difficulty);
  const cardSize = getCardSize(gameState.difficulty);

  return (
    <div className="min-h-screen bg-background dark:bg-background-dark flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between whitespace-nowrap border-b border-primary/10 dark:border-primary/20 bg-surface dark:bg-surface-dark/80 backdrop-blur-md px-4 sm:px-6 py-4 sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <button
            onClick={onPause}
            className="flex items-center justify-center rounded-lg p-2 hover:bg-primary/10 transition-colors text-primary"
          >
            <Pause className="w-6 h-6" />
          </button>
        </div>

        <div className="flex items-center justify-center">
          <p className="text-2xl sm:text-3xl font-bold tracking-widest text-slate-800 dark:text-slate-200 font-mono">
            {formatTime(gameState.timeElapsed)}
          </p>
        </div>

        <div className="flex items-center gap-4 sm:gap-6">
          <div className="flex flex-col items-end">
            <span className="text-xs uppercase tracking-wider text-primary/70 font-bold">Score</span>
            <span className="text-lg sm:text-xl font-bold text-slate-800 dark:text-slate-200">
              {gameState.score.toLocaleString()}
            </span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-xs uppercase tracking-wider text-primary/70 font-bold">Combo</span>
            <span className={`text-lg sm:text-xl font-bold text-primary ${gameState.combo > 1 ? "combo-animate" : ""}`}>
              x{gameState.combo}
            </span>
          </div>
        </div>
      </header>

      {/* Game Area */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-6">
        <div className="w-full max-w-2xl mx-auto aspect-square p-4 bg-primary/5 rounded-2xl border border-primary/10 shadow-sm">
          <div className={`${gridClass} h-full w-full`}>
            {gameState.cards.map((card, index) => (
              <Card
                key={card.id}
                card={card}
                onClick={() => onFlipCard(index)}
                size={cardSize}
              />
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-4 px-4 flex justify-center border-t border-primary/10">
        <div className="bg-primary/10 px-6 py-2 rounded-full border border-primary/20 text-slate-700 dark:text-slate-300 font-medium flex items-center gap-4">
          <span className="flex items-center gap-1">
            <Target className="w-4 h-4 text-primary" />
            Moves: <span className="text-primary font-bold ml-1">{gameState.moves}</span>
          </span>
          <span className="w-px h-4 bg-primary/20" />
          <span className="flex items-center gap-1">
            <Zap className="w-4 h-4 text-primary" />
            Matched: <span className="text-primary font-bold ml-1">{gameState.matchedPairs}/{gameState.totalPairs}</span>
          </span>
        </div>
      </footer>
    </div>
  );
}
