"use client";

import { useState, useMemo } from "react";
import { Difficulty, Score } from "@/lib/types";
import { getTopScores } from "@/lib/scores";
import { Brain, Trophy, PlayCircle, User } from "lucide-react";

interface MainMenuProps {
  onStartGame: (difficulty: Difficulty) => void;
}

const difficultyLabels: Record<Difficulty, string> = {
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
};

function getRankIcon(rank: number): string {
  if (rank === 1) return "🥇";
  if (rank === 2) return "🥈";
  if (rank === 3) return "🥉";
  return rank.toString();
}

function getDifficultyColor(difficulty: Difficulty): string {
  switch (difficulty) {
    case "easy":
      return "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400";
    case "medium":
      return "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400";
    case "hard":
      return "bg-primary/10 text-primary";
  }
}

export function MainMenu({ onStartGame }: MainMenuProps) {
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>("medium");
  const scores = useMemo<Score[]>(() => getTopScores(), []);

  return (
    <div className="min-h-screen bg-background dark:bg-background-dark flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between whitespace-nowrap border-b border-primary/10 dark:border-primary/20 bg-surface dark:bg-surface-dark/80 backdrop-blur-md px-6 py-4 sticky top-0 z-10">
        <div className="flex items-center gap-3 text-primary">
          <Brain className="w-8 h-8" />
          <h2 className="text-text-main dark:text-slate-100 text-xl font-bold leading-tight tracking-tight">
            Memory Match
          </h2>
        </div>
        <div className="flex items-center gap-4">
          <button className="hidden sm:flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-6 bg-primary hover:bg-primary/90 transition-colors text-white text-sm font-bold leading-normal tracking-wide shadow-sm hover:shadow-md">
            <span className="truncate">Sign In</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex flex-1 justify-center py-8 px-4">
        <div className="flex flex-col w-full max-w-4xl gap-6">
          {/* Hero Section */}
          <div className="flex flex-col items-center text-center gap-4 bg-surface dark:bg-surface-dark p-8 rounded-2xl shadow-sm border border-primary/5">
            <Brain className="w-16 h-16 text-primary mb-2" />
            <h1 className="text-text-main dark:text-slate-100 text-4xl md:text-5xl font-black leading-tight tracking-tight">
              Memory Match
            </h1>
            <p className="text-text-muted dark:text-slate-300 text-lg font-medium">
              Test your memory skills!
            </p>

            {/* Difficulty Selector */}
            <div className="w-full max-w-md mt-4">
              <div className="flex h-12 flex-1 items-center justify-center rounded-xl bg-background dark:bg-background-dark p-1 shadow-inner border border-primary/10">
                {( ["easy", "medium", "hard"] as Difficulty[]).map((diff) => (
                  <label
                    key={diff}
                    className={`flex cursor-pointer h-full grow items-center justify-center rounded-lg px-4 text-sm font-bold transition-all ${
                      selectedDifficulty === diff
                        ? "bg-surface dark:bg-surface-dark shadow-sm text-primary"
                        : "text-text-muted dark:text-slate-400 hover:text-text-main"
                    }`}
                  >
                    <span className="truncate">{difficultyLabels[diff]}</span>
                    <input
                      type="radio"
                      name="difficulty"
                      value={diff}
                      checked={selectedDifficulty === diff}
                      onChange={() => setSelectedDifficulty(diff)}
                      className="sr-only"
                    />
                  </label>
                ))}
              </div>
            </div>

            {/* Play Button */}
            <button
              onClick={() => onStartGame(selectedDifficulty)}
              className="mt-6 flex w-full max-w-xs cursor-pointer items-center justify-center rounded-2xl h-16 px-8 bg-primary hover:bg-primary/90 transition-all text-white gap-3 text-xl font-bold shadow-lg shadow-primary/30 hover:shadow-xl hover:-translate-y-1"
            >
              <PlayCircle className="w-8 h-8" />
              <span className="truncate">Play Now</span>
            </button>
          </div>

          {/* Scoreboard */}
          <div className="flex flex-col gap-4 bg-surface dark:bg-surface-dark p-6 rounded-2xl shadow-sm border border-primary/5">
            <div className="flex items-center justify-between">
              <h2 className="text-text-main dark:text-slate-100 text-2xl font-bold flex items-center gap-2">
                <Trophy className="w-6 h-6 text-accent" />
                Top Scores
              </h2>
            </div>

            {scores.length === 0 ? (
              <div className="text-center py-8 text-slate-500 dark:text-slate-400">
                <Trophy className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No scores yet. Be the first to play!</p>
              </div>
            ) : (
              <div className="overflow-hidden rounded-xl border border-primary/10">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-background dark:bg-background-dark border-b border-primary/10 text-sm font-bold text-text-muted dark:text-slate-400">
                      <th className="py-3 px-4 w-16 text-center">Rank</th>
                      <th className="py-3 px-4">Player</th>
                      <th className="py-3 px-4">Score</th>
                      <th className="py-3 px-4 text-right">Difficulty</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-primary/5">
                    {scores.slice(0, 5).map((score, index) => (
                      <tr
                        key={score.id}
                        className="hover:bg-background/50 dark:hover:bg-background-dark/50 transition-colors"
                      >
                        <td className="py-3 px-4 text-center">
                          <span className="text-lg">{getRankIcon(index + 1)}</span>
                        </td>
                        <td className="py-3 px-4 font-bold text-text-main dark:text-slate-200 flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-accent font-bold text-xs">
                            <User className="w-4 h-4" />
                          </div>
                          {score.playerName || "Anonymous"}
                        </td>
                        <td className="py-3 px-4 font-mono font-medium text-slate-600 dark:text-slate-300">
                          {score.score.toLocaleString()}
                        </td>
                        <td className="py-3 px-4 text-right">
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold ${getDifficultyColor(
                              score.difficulty
                            )}`}
                          >
                            {difficultyLabels[score.difficulty]}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
