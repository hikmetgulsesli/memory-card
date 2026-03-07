import { Pause } from "lucide-react";

interface GameBoardHeaderProps {
  timeElapsed: number;
  score: number;
  combo: number;
  onPause: () => void;
  formatTime: (seconds: number) => string;
}

/**
 * GameBoardHeader displays the game stats in the header bar
 * 
 * Features:
 * - Pause button that opens pause overlay
 * - Timer display in MM:SS format
 * - Score display with combo multiplier indicator
 * - Responsive header layout (mobile to desktop)
 * - Keyboard support (Escape for pause)
 */
export function GameBoardHeader({
  timeElapsed,
  score,
  combo,
  onPause,
  formatTime,
}: GameBoardHeaderProps) {
  return (
    <header
      className="flex items-center justify-between whitespace-nowrap border-b border-primary/10 dark:border-primary/20 bg-surface dark:bg-surface-dark/80 backdrop-blur-md px-4 sm:px-6 py-4 sticky top-0 z-10"
      data-testid="game-board-header"
    >
      {/* Left: Pause Button */}
      <div className="flex items-center gap-2">
        <button
          onClick={onPause}
          className="flex items-center justify-center rounded-lg p-2 hover:bg-primary/10 transition-colors text-primary"
          aria-label="Pause game"
          data-testid="pause-button"
          type="button"
        >
          <Pause className="w-6 h-6" />
        </button>
      </div>

      {/* Center: Timer */}
      <div className="flex items-center justify-center">
        <time
          className="text-2xl sm:text-3xl font-bold tracking-widest text-slate-800 dark:text-slate-200 font-mono"
          data-testid="timer-display"
          aria-label={`Time elapsed: ${formatTime(timeElapsed)}`}
        >
          {formatTime(timeElapsed)}
        </time>
      </div>

      {/* Right: Score & Combo */}
      <div className="flex items-center gap-4 sm:gap-6">
        <div className="flex flex-col items-end">
          <span className="text-xs uppercase tracking-wider text-primary/70 font-bold">
            Score
          </span>
          <span
            className="text-lg sm:text-xl font-bold text-slate-800 dark:text-slate-200"
            data-testid="score-display"
          >
            {score.toLocaleString()}
          </span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-xs uppercase tracking-wider text-primary/70 font-bold">
            Combo
          </span>
          <span
            className={`text-lg sm:text-xl font-bold text-primary ${combo > 1 ? "combo-animate" : ""}`}
            data-testid="combo-display"
          >
            x{combo}
          </span>
        </div>
      </div>
    </header>
  );
}
