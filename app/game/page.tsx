"use client";

import { useState } from "react";
import { GameBoard } from "@/components/GameBoard";
import { Difficulty } from "@/components/CardGrid";

export default function GamePage() {
  const [difficulty] = useState<Difficulty>("medium");

  const handlePause = () => {
    // TODO: Show pause overlay
    console.log("Game paused");
  };

  const handleRestart = () => {
    // Force re-mount by changing key or reloading
    window.location.reload();
  };

  const handleGameComplete = (stats: {
    moves: number;
    time: number;
    score: number;
    combo: number;
  }) => {
    // TODO: Show victory screen
    console.log("Game complete!", stats);
  };

  return (
    <GameBoard
      difficulty={difficulty}
      onPause={handlePause}
      onRestart={handleRestart}
      onGameComplete={handleGameComplete}
    />
  );
}
