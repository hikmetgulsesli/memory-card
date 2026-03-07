"use client";

import { Timer, Hand, Puzzle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PauseOverlayProps {
  isOpen: boolean;
  onResume: () => void;
  onRestart: () => void;
  onMainMenu: () => void;
  time: string;
  moves: number;
  matched: string;
}

export function PauseOverlay({
  isOpen,
  onResume,
  onRestart,
  onMainMenu,
  time,
  moves,
  matched,
}: PauseOverlayProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop with blur */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onResume}
        data-testid="pause-backdrop"
      />

      {/* Modal */}
      <div className="relative z-10 w-full max-w-[600px] p-6">
        <div className="rounded-xl border-4 border-[#f56e3d]/20 bg-white p-8 shadow-2xl dark:bg-[#321f18] md:p-12">
          {/* Header */}
          <div className="mb-8 text-center">
            <h1 className="text-5xl font-black tracking-tight text-[#f56e3d] drop-shadow-sm">
              Game Paused
            </h1>
          </div>

          {/* Stats */}
          <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {/* Time */}
            <div className="flex flex-col items-center justify-center gap-2 rounded-lg border-2 border-[#f56e3d]/20 bg-[#f56e3d]/10 p-4 shadow-sm dark:bg-black/20">
              <Timer className="h-8 w-8 text-[#f56e3d]" />
              <p className="text-sm font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                Time
              </p>
              <p className="text-2xl font-bold" data-testid="pause-time">
                {time}
              </p>
            </div>

            {/* Moves */}
            <div className="flex flex-col items-center justify-center gap-2 rounded-lg border-2 border-[#f56e3d]/20 bg-[#f56e3d]/10 p-4 shadow-sm dark:bg-black/20">
              <Hand className="h-8 w-8 text-[#f56e3d]" />
              <p className="text-sm font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                Moves
              </p>
              <p className="text-2xl font-bold" data-testid="pause-moves">
                {moves}
              </p>
            </div>

            {/* Matched */}
            <div className="flex flex-col items-center justify-center gap-2 rounded-lg border-2 border-[#f56e3d]/20 bg-[#f56e3d]/10 p-4 shadow-sm dark:bg-black/20">
              <Puzzle className="h-8 w-8 text-[#f56e3d]" />
              <p className="text-sm font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                Matched
              </p>
              <p
                className="text-2xl font-bold text-[#f56e3d]"
                data-testid="pause-matched"
              >
                {matched}
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="mx-auto flex max-w-[400px] flex-col gap-4">
            <Button
              onClick={onResume}
              className="h-14 w-full rounded-full bg-[#f56e3d] px-8 text-xl font-bold text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#f56e3d]/90 active:scale-95"
              data-testid="resume-button"
            >
              Resume
            </Button>

            <Button
              onClick={onRestart}
              variant="outline"
              className="h-14 w-full rounded-full border-2 border-[#f56e3d] bg-transparent px-8 text-xl font-bold text-[#f56e3d] transition-transform hover:scale-105 hover:bg-[#f56e3d]/10 active:scale-95"
              data-testid="restart-button"
            >
              Restart Level
            </Button>

            <Button
              onClick={onMainMenu}
              variant="ghost"
              className="mt-2 h-12 w-full bg-transparent px-6 text-lg font-bold text-slate-500 transition-colors hover:text-[#f56e3d] dark:text-slate-400 dark:hover:text-[#f56e3d]"
              data-testid="main-menu-button"
            >
              Main Menu
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
