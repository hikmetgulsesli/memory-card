"use client";

import { useGame } from "@/lib/game";
import { MainMenu, GameBoard, PauseOverlay, VictoryScreen } from "@/components/game";

export default function Home() {
  const {
    gameState,
    startGame,
    pauseGame,
    resumeGame,
    restartGame,
    goToMenu,
    flipCard,
    formatTime,
  } = useGame();

  // Show victory screen if game is complete
  if (gameState.isComplete) {
    return (
      <VictoryScreen
        score={gameState.score}
        timeElapsed={gameState.timeElapsed}
        moves={gameState.moves}
        combo={gameState.combo}
        difficulty={gameState.difficulty}
        onPlayAgain={restartGame}
        onChangeDifficulty={goToMenu}
        onMainMenu={goToMenu}
        formatTime={formatTime}
      />
    );
  }

  // Show pause overlay if paused
  if (gameState.isPaused) {
    return (
      <>
        <GameBoard
          gameState={gameState}
          onPause={pauseGame}
          onFlipCard={flipCard}
          formatTime={formatTime}
        />
        <PauseOverlay
          timeElapsed={gameState.timeElapsed}
          moves={gameState.moves}
          matchedPairs={gameState.matchedPairs}
          totalPairs={gameState.totalPairs}
          onResume={resumeGame}
          onRestart={restartGame}
          onMainMenu={goToMenu}
          formatTime={formatTime}
        />
      </>
    );
  }

  // Show game board if playing
  if (gameState.isPlaying) {
    return (
      <GameBoard
        gameState={gameState}
        onPause={pauseGame}
        onFlipCard={flipCard}
        formatTime={formatTime}
      />
    );
  }

  // Show main menu by default
  return <MainMenu onStartGame={startGame} />;
}
