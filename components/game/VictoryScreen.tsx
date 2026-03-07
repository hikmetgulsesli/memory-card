"use client";

import { useMemo, useEffect } from "react";
import { Puzzle, Trophy, Star, RotateCcw, Settings, Home } from "lucide-react";
import { saveScore, getHighScore } from "@/lib/scores";
import { Difficulty } from "@/lib/types";

interface VictoryScreenProps {
  score: number;
  timeElapsed: number;
  moves: number;
  combo: number;
  difficulty: Difficulty;
  onPlayAgain: () => void;
  onChangeDifficulty: () => void;
  onMainMenu: () => void;
  formatTime: (seconds: number) => string;
}

interface ConfettiPiece {
  id: number;
  left: string;
  delay: string;
  duration: string;
  color: string;
  shape: string;
}

// Pre-defined confetti configuration for deterministic rendering
const CONFETTI_CONFIG = [
  { left: "10%", delay: "0s", duration: "3s", color: "#fbbf24", shape: "rounded-full" },
  { left: "20%", delay: "0.2s", duration: "3.5s", color: "#3b82f6", shape: "rounded-none" },
  { left: "30%", delay: "0.4s", duration: "2.5s", color: "#22c55e", shape: "rounded-sm" },
  { left: "40%", delay: "0.1s", duration: "3.2s", color: "#ec4899", shape: "rounded-full" },
  { left: "50%", delay: "0.6s", duration: "2.8s", color: "#a855f7", shape: "rounded-none" },
  { left: "60%", delay: "0.3s", duration: "3.4s", color: "#f56e3d", shape: "rounded-sm" },
  { left: "70%", delay: "0.5s", duration: "2.6s", color: "#fbbf24", shape: "rounded-full" },
  { left: "80%", delay: "0.7s", duration: "3.1s", color: "#3b82f6", shape: "rounded-none" },
  { left: "90%", delay: "0.2s", duration: "2.9s", color: "#22c55e", shape: "rounded-sm" },
  { left: "15%", delay: "0.4s", duration: "3.3s", color: "#ec4899", shape: "rounded-full" },
  { left: "25%", delay: "0.8s", duration: "2.7s", color: "#a855f7", shape: "rounded-none" },
  { left: "35%", delay: "0.1s", duration: "3.6s", color: "#f56e3d", shape: "rounded-sm" },
  { left: "45%", delay: "0.5s", duration: "2.4s", color: "#fbbf24", shape: "rounded-full" },
  { left: "55%", delay: "0.3s", duration: "3s", color: "#3b82f6", shape: "rounded-none" },
  { left: "65%", delay: "0.9s", duration: "2.8s", color: "#22c55e", shape: "rounded-sm" },
  { left: "75%", delay: "0.2s", duration: "3.2s", color: "#ec4899", shape: "rounded-full" },
  { left: "85%", delay: "0.6s", duration: "2.5s", color: "#a855f7", shape: "rounded-none" },
  { left: "5%", delay: "0.4s", duration: "3.4s", color: "#f56e3d", shape: "rounded-sm" },
  { left: "95%", delay: "0.1s", duration: "2.9s", color: "#fbbf24", shape: "rounded-full" },
  { left: "12%", delay: "0.7s", duration: "3.1s", color: "#3b82f6", shape: "rounded-none" },
  { left: "22%", delay: "0.3s", duration: "2.6s", color: "#22c55e", shape: "rounded-sm" },
  { left: "32%", delay: "0.5s", duration: "3.5s", color: "#ec4899", shape: "rounded-full" },
  { left: "42%", delay: "0.2s", duration: "2.8s", color: "#a855f7", shape: "rounded-none" },
  { left: "52%", delay: "0.8s", duration: "3s", color: "#f56e3d", shape: "rounded-sm" },
  { left: "62%", delay: "0.1s", duration: "2.7s", color: "#fbbf24", shape: "rounded-full" },
  { left: "72%", delay: "0.4s", duration: "3.3s", color: "#3b82f6", shape: "rounded-none" },
  { left: "82%", delay: "0.6s", duration: "2.4s", color: "#22c55e", shape: "rounded-sm" },
  { left: "92%", delay: "0.2s", duration: "3.6s", color: "#ec4899", shape: "rounded-full" },
  { left: "8%", delay: "0.5s", duration: "2.9s", color: "#a855f7", shape: "rounded-none" },
  { left: "18%", delay: "0.3s", duration: "3.2s", color: "#f56e3d", shape: "rounded-sm" },
];

export function VictoryScreen({
  score,
  timeElapsed,
  moves,
  combo,
  difficulty,
  onPlayAgain,
  onChangeDifficulty,
  onMainMenu,
  formatTime,
}: VictoryScreenProps) {
  // Initialize confetti with pre-defined config
  const confetti = useMemo<ConfettiPiece[]>(() => 
    CONFETTI_CONFIG.map((c, i) => ({ ...c, id: i })),
  []);

  // Check if this is a new record
  const isNewRecord = useMemo(() => {
    const highScore = getHighScore();
    return score > highScore;
  }, [score]);

  // Auto-save score on mount
  useEffect(() => {
    saveScore({
      playerName: "Anonymous",
      time: timeElapsed,
      moves,
      score,
      difficulty,
    });
  }, [score, timeElapsed, moves, difficulty]);

  // Calculate score breakdown
  const baseScore = 1000;
  const comboBonus = combo * 50;
  const finalScore = Math.max(0, score);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background dark:bg-background-dark overflow-hidden">
      {/* Confetti */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {confetti.map((piece) => (
          <div
            key={piece.id}
            className={`confetti absolute w-3 h-3 ${piece.shape}`}
            style={{
              left: piece.left,
              backgroundColor: piece.color,
              animationDelay: piece.delay,
              animationDuration: piece.duration,
            }}
          />
        ))}
      </div>

      {/* Victory Card */}
      <div className="relative z-10 w-full max-w-2xl mx-4 bg-white dark:bg-slate-800 rounded-xl shadow-2xl p-6 md:p-10 flex flex-col items-center border border-primary/20 animate-in fade-in zoom-in duration-500">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4 text-primary">
          <Puzzle className="w-8 h-8" />
          <h2 className="text-xl font-bold tracking-tight">Memory Game</h2>
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-black text-center text-primary mb-2 tracking-tight">
          CONGRATULATIONS!
        </h1>

        {/* New Record Badge */}
        {isNewRecord && (
          <div className="bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-6 shadow-sm flex items-center gap-1">
            <Trophy className="w-4 h-4" />
            NEW RECORD!
          </div>
        )}

        {/* Stars */}
        <div className="flex gap-2 mb-6 justify-center items-center">
          <Star className="w-12 h-12 text-yellow-400 fill-current star-animate" />
          <Star className="w-14 h-14 text-yellow-400 fill-current star-animate -mt-4" />
          <Star className="w-12 h-12 text-yellow-400 fill-current star-animate" />
        </div>

        {/* Score Breakdown */}
        <div className="w-full bg-background dark:bg-slate-700 rounded-lg p-6 mb-6 border border-slate-200 dark:border-slate-600">
          <h3 className="text-center text-slate-500 dark:text-slate-400 text-sm font-semibold uppercase tracking-wider mb-4">
            Score Breakdown
          </h3>
          <div className="grid grid-cols-2 gap-x-8 gap-y-3">
            <div className="flex justify-between items-center py-2 border-b border-slate-200 dark:border-slate-600">
              <span className="text-slate-600 dark:text-slate-300 font-medium">Base Score</span>
              <span className="text-lg font-bold">{baseScore}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-slate-200 dark:border-slate-600">
              <span className="text-slate-600 dark:text-slate-300 font-medium">Time</span>
              <span className="text-lg font-bold">{formatTime(timeElapsed)}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-slate-200 dark:border-slate-600">
              <span className="text-slate-600 dark:text-slate-300 font-medium">Combo Bonus</span>
              <span className="text-lg font-bold text-green-500">+{comboBonus}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-slate-200 dark:border-slate-600">
              <span className="text-slate-600 dark:text-slate-300 font-medium">Moves</span>
              <span className="text-lg font-bold">{moves}</span>
            </div>
          </div>

          {/* Total Score */}
          <div className="mt-4 flex flex-col items-center justify-center bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm border border-slate-100 dark:border-slate-600">
            <span className="text-slate-500 dark:text-slate-400 text-sm uppercase font-semibold">Total Score</span>
            <span className="text-4xl font-black text-primary">{finalScore.toLocaleString()}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 w-full justify-center items-center">
          <button
            onClick={onPlayAgain}
            className="w-full sm:w-auto px-8 py-4 bg-primary hover:bg-primary/90 text-white font-bold rounded-full text-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            Play Again
          </button>
          <button
            onClick={onChangeDifficulty}
            className="w-full sm:w-auto px-6 py-4 bg-transparent border-2 border-primary text-primary hover:bg-primary/10 font-bold rounded-full text-lg transition-all flex items-center justify-center gap-2"
          >
            <Settings className="w-5 h-5" />
            Change Difficulty
          </button>
        </div>

        <button
          onClick={onMainMenu}
          className="mt-4 text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary font-medium underline-offset-4 hover:underline transition-colors flex items-center gap-2"
        >
          <Home className="w-4 h-4" />
          Return to Main Menu
        </button>
      </div>
    </div>
  );
}
