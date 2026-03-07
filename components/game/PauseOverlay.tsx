"use client";

import { Timer, Target, Puzzle, Play, RotateCcw, Home } from "lucide-react";

interface PauseOverlayProps {
  timeElapsed: number;
  moves: number;
  matchedPairs: number;
  totalPairs: number;
  onResume: () => void;
  onRestart: () => void;
  onMainMenu: () => void;
  formatTime: (seconds: number) => string;
}

export function PauseOverlay({
  timeElapsed,
  moves,
  matchedPairs,
  totalPairs,
  onResume,
  onRestart,
  onMainMenu,
  formatTime,
}: PauseOverlayProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop with blur */}
      <div className="absolute inset-0 bg-black/50 pause-blur" />
      
      {/* Modal */}
      <div className="relative z-10 flex flex-col items-center justify-center w-full max-w-[600px] p-4">
        <div className="bg-white dark:bg-[#321f18] rounded-xl shadow-2xl w-full p-6 md:p-10 flex flex-col gap-6 border-4 border-primary/20">
          {/* Header */}
          <div className="text-center">
            <h1 className="text-primary text-4xl md:text-5xl font-black leading-tight tracking-tight drop-shadow-sm">
              Game Paused
            </h1>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3">
            <div className="flex flex-col items-center justify-center gap-2 rounded-lg p-3 bg-primary/10 dark:bg-black/20 border-2 border-primary/20 shadow-sm">
              <Timer className="text-primary w-6 h-6" />
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">Time</p>
              <p className="text-xl font-bold">{formatTime(timeElapsed)}</p>
            </div>
            <div className="flex flex-col items-center justify-center gap-2 rounded-lg p-3 bg-primary/10 dark:bg-black/20 border-2 border-primary/20 shadow-sm">
              <Target className="text-primary w-6 h-6" />
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">Moves</p>
              <p className="text-xl font-bold">{moves}</p>
            </div>
            <div className="flex flex-col items-center justify-center gap-2 rounded-lg p-3 bg-primary/10 dark:bg-black/20 border-2 border-primary/20 shadow-sm">
              <Puzzle className="text-primary w-6 h-6" />
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">Matched</p>
              <p className="text-xl font-bold text-primary">{matchedPairs}/{totalPairs}</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3 mt-2 w-full max-w-[400px] mx-auto">
            <button
              onClick={onResume}
              className="flex items-center justify-center rounded-full h-14 px-8 bg-primary hover:bg-primary/90 text-white text-xl font-bold shadow-lg transition-transform hover:scale-105 active:scale-95 w-full"
            >
              <Play className="w-5 h-5 mr-2" />
              Resume
            </button>
            <button
              onClick={onRestart}
              className="flex items-center justify-center rounded-full h-14 px-8 bg-transparent border-2 border-primary text-primary hover:bg-primary/10 text-xl font-bold transition-transform hover:scale-105 active:scale-95 w-full"
            >
              <RotateCcw className="w-5 h-5 mr-2" />
              Restart Level
            </button>
            <button
              onClick={onMainMenu}
              className="flex items-center justify-center h-12 px-6 bg-transparent text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-primary text-lg font-bold transition-colors w-full mt-2"
            >
              <Home className="w-5 h-5 mr-2" />
              Main Menu
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
