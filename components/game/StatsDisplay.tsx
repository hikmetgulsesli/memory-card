import { Target, Zap } from "lucide-react";

interface StatsDisplayProps {
  moves: number;
  matchedPairs: number;
  totalPairs: number;
}

/**
 * StatsDisplay shows game statistics in the footer
 * 
 * Features:
 * - Move counter displayed
 * - Matched pairs progress
 * - Styled pill/badge format
 * - Responsive layout
 */
export function StatsDisplay({
  moves,
  matchedPairs,
  totalPairs,
}: StatsDisplayProps) {
  return (
    <div
      className="bg-primary/10 px-6 py-2 rounded-full border border-primary/20 text-slate-700 dark:text-slate-300 font-medium flex items-center gap-4"
      data-testid="stats-display"
    >
      <span className="flex items-center gap-1" data-testid="moves-stat">
        <Target className="w-4 h-4 text-primary" />
        Moves:{" "}
        <span className="text-primary font-bold ml-1" data-testid="moves-count">
          {moves}
        </span>
      </span>
      <span className="w-px h-4 bg-primary/20" />
      <span className="flex items-center gap-1" data-testid="matched-stat">
        <Zap className="w-4 h-4 text-primary" />
        Matched:{" "}
        <span className="text-primary font-bold ml-1" data-testid="matched-count">
          {matchedPairs}/{totalPairs}
        </span>
      </span>
    </div>
  );
}
