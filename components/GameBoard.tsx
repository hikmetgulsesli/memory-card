"use client";

import { useState, useEffect, useCallback } from "react";
import { CardGrid, Difficulty } from "@/components/CardGrid";
import { cn } from "@/lib/utils";
import { Pause, RotateCcw } from "lucide-react";

interface GameStats {
  moves: number;
  time: number;
  score: number;
  combo: number;
}

interface GameBoardProps {
  difficulty: Difficulty;
  onPause?: () => void;
  onRestart?: () => void;
  onGameComplete?: (stats: GameStats) => void;
  className?: string;
}

export function GameBoard({
  difficulty,
  onPause,
  onRestart,
  onGameComplete,
  className,
}: GameBoardProps) {
  const [stats, setStats] = useState<GameStats>({
    moves: 0,
    time: 0,
    score: 0,
    combo: 0,
  });
  const [isActive, setIsActive] = useState(true);
  const [consecutiveMatches, setConsecutiveMatches] = useState(0);

  // Timer effect
  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setStats((prev) => ({ ...prev, time: prev.time + 1 }));
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive]);

  // Format time as MM:SS
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Handle card match
  const handleMatch = useCallback(() => {
    setConsecutiveMatches((prev) => prev + 1);
    setStats((prev) => ({
      ...prev,
      combo: Math.max(prev.combo, consecutiveMatches + 1),
      score: prev.score + 100 * (consecutiveMatches + 1),
    }));
  }, [consecutiveMatches]);

  // Handle card mismatch
  const handleMismatch = useCallback(() => {
    setConsecutiveMatches(0);
    setStats((prev) => ({
      ...prev,
      moves: prev.moves + 1,
    }));
  }, []);

  // Handle card flip (first card of a pair)
  const handleCardFlip = useCallback(() => {
    // Only increment moves when second card is flipped
  }, []);

  // Handle game completion
  const handleGameComplete = useCallback(() => {
    setIsActive(false);
    const finalStats = {
      ...stats,
      moves: stats.moves + 1, // Count the final move
    };
    onGameComplete?.(finalStats);
  }, [stats, onGameComplete]);

  // Handle pause
  const handlePause = () => {
    setIsActive(false);
    onPause?.();
  };

  // Handle restart
  const handleRestart = () => {
    setStats({
      moves: 0,
      time: 0,
      score: 0,
      combo: 0,
    });
    setConsecutiveMatches(0);
    setIsActive(true);
    onRestart?.();
  };

  return (
    <div
      className={cn(
        "flex flex-col min-h-screen bg-[#fefce8] dark:bg-[#211112]",
        className
      )}
      data-testid="game-board"
    >
      {/* Header */}
      <header className="flex items-center justify-between whitespace-nowrap border-b border-[#e11d48]/10 px-4 sm:px-10 py-4">
        <div className="flex items-center gap-2">
          <button
            onClick={handlePause}
            className="flex items-center justify-center rounded-lg p-2 hover:bg-[#e11d48]/10 transition-colors text-[#e11d48]"
            aria-label="Pause game"
          >
            <Pause className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
          <button
            onClick={handleRestart}
            className="flex items-center justify-center rounded-lg p-2 hover:bg-[#e11d48]/10 transition-colors text-[#e11d48]"
            aria-label="Restart game"
          >
            <RotateCcw className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* Timer */}
        <div className="flex items-center justify-center">
          <p
            className="text-2xl sm:text-3xl font-bold tracking-widest text-slate-800 dark:text-slate-200 font-mono"
            data-testid="timer"
          >
            {formatTime(stats.time)}
          </p>
        </div>

        {/* Score & Combo */}
        <div className="flex items-center gap-4 sm:gap-6">
          <div className="flex flex-col items-end">
            <span className="text-xs uppercase tracking-wider text-[#e11d48]/70 font-bold">
              Score
            </span>
            <span
              className="text-lg sm:text-xl font-bold text-slate-800 dark:text-slate-200"
              data-testid="score"
            >
              {stats.score.toLocaleString()}
            </span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-xs uppercase tracking-wider text-[#e11d48]/70 font-bold">
              Combo
            </span>
            <span
              className="text-lg sm:text-xl font-bold text-[#e11d48]"
              data-testid="combo"
            >
              x{Math.max(1, consecutiveMatches)}
            </span>
          </div>
        </div>
      </header>

      {/* Main Game Area */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-6 w-full">
        <div className="w-full max-w-5xl mx-auto">
          <div className="bg-[#e11d48]/5 rounded-2xl border border-[#e11d48]/10 shadow-sm p-4 sm:p-6">
            <CardGrid
              difficulty={difficulty}
              onCardFlip={handleCardFlip}
              onMatch={handleMatch}
              onMismatch={handleMismatch}
              onGameComplete={handleGameComplete}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-4 sm:py-6 mt-auto flex justify-center border-t border-[#e11d48]/10">
        <div className="bg-[#e11d48]/10 px-4 sm:px-6 py-2 rounded-full border border-[#e11d48]/20 text-slate-700 dark:text-slate-300 font-medium text-sm sm:text-base">
          Moves Made:{" "}
          <span className="text-[#e11d48] font-bold ml-1" data-testid="moves">
            {stats.moves}
          </span>
        </div>
      </footer>
    </div>
  );
}

export default GameBoard;
