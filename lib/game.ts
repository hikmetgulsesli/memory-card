"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { Card, GameState, Difficulty, DIFFICULTY_CONFIG, CARD_EMOJIS } from "@/lib/types";

function shuffleArray<T>(array: T[]): T[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

function generateCards(difficulty: Difficulty): Card[] {
  const { pairs } = DIFFICULTY_CONFIG[difficulty];
  const selectedEmojis = CARD_EMOJIS.slice(0, pairs);
  const cardPairs = [...selectedEmojis, ...selectedEmojis];
  const shuffled = shuffleArray(cardPairs);
  
  return shuffled.map((emoji, index) => ({
    id: index,
    emoji,
    isFlipped: false,
    isMatched: false,
  }));
}

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

export function useGame() {
  const [gameState, setGameState] = useState<GameState>({
    cards: [],
    flippedIndices: [],
    matchedPairs: 0,
    totalPairs: 0,
    moves: 0,
    score: 0,
    combo: 0,
    timeElapsed: 0,
    isPlaying: false,
    isPaused: false,
    isComplete: false,
    difficulty: "medium",
  });

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);

  // Initialize audio context
  useEffect(() => {
    if (typeof window !== "undefined") {
      const AudioContextClass = window.AudioContext || 
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      audioContextRef.current = new AudioContextClass();
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  // Timer effect
  useEffect(() => {
    if (gameState.isPlaying && !gameState.isPaused && !gameState.isComplete) {
      timerRef.current = setInterval(() => {
        setGameState((prev) => ({
          ...prev,
          timeElapsed: prev.timeElapsed + 1,
        }));
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [gameState.isPlaying, gameState.isPaused, gameState.isComplete]);

  const playSound = useCallback((frequency: number, duration: number, type: OscillatorType = "sine") => {
    if (!audioContextRef.current) return;
    const oscillator = audioContextRef.current.createOscillator();
    const gainNode = audioContextRef.current.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContextRef.current.destination);
    
    oscillator.frequency.value = frequency;
    oscillator.type = type;
    
    gainNode.gain.setValueAtTime(0.3, audioContextRef.current.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContextRef.current.currentTime + duration);
    
    oscillator.start();
    oscillator.stop(audioContextRef.current.currentTime + duration);
  }, []);

  const startGame = useCallback((difficulty: Difficulty) => {
    const cards = generateCards(difficulty);
    setGameState({
      cards,
      flippedIndices: [],
      matchedPairs: 0,
      totalPairs: DIFFICULTY_CONFIG[difficulty].pairs,
      moves: 0,
      score: 0,
      combo: 0,
      timeElapsed: 0,
      isPlaying: true,
      isPaused: false,
      isComplete: false,
      difficulty,
    });
    playSound(523.25, 0.1); // C5
  }, [playSound]);

  const pauseGame = useCallback(() => {
    setGameState((prev) => ({ ...prev, isPaused: true }));
  }, []);

  const resumeGame = useCallback(() => {
    setGameState((prev) => ({ ...prev, isPaused: false }));
  }, []);

  const restartGame = useCallback(() => {
    startGame(gameState.difficulty);
  }, [gameState.difficulty, startGame]);

  const goToMenu = useCallback(() => {
    setGameState((prev) => ({
      ...prev,
      isPlaying: false,
      isPaused: false,
      isComplete: false,
    }));
  }, []);

  const flipCard = useCallback((index: number) => {
    setGameState((prev) => {
      // Don't flip if already flipped, matched, or two cards are already flipped
      if (
        prev.cards[index].isFlipped ||
        prev.cards[index].isMatched ||
        prev.flippedIndices.length >= 2 ||
        prev.isPaused ||
        prev.isComplete
      ) {
        return prev;
      }

      const newCards = [...prev.cards];
      newCards[index] = { ...newCards[index], isFlipped: true };
      const newFlippedIndices = [...prev.flippedIndices, index];

      // Play flip sound
      playSound(440, 0.05);

      return {
        ...prev,
        cards: newCards,
        flippedIndices: newFlippedIndices,
      };
    });
  }, [playSound]);

  // Handle card matching
  useEffect(() => {
    if (gameState.flippedIndices.length === 2) {
      const [first, second] = gameState.flippedIndices;
      const firstCard = gameState.cards[first];
      const secondCard = gameState.cards[second];

      const timer = setTimeout(() => {
        setGameState((prev) => {
          const isMatch = firstCard.emoji === secondCard.emoji;
          const newCards = [...prev.cards];
          const newCombo = isMatch ? prev.combo + 1 : 0;
          let newMatchedPairs = prev.matchedPairs;
          let newScore = prev.score;

          if (isMatch) {
            newCards[first] = { ...newCards[first], isMatched: true };
            newCards[second] = { ...newCards[second], isMatched: true };
            newMatchedPairs++;
            // Score: base 100 + combo bonus
            newScore += 100 + newCombo * 50;
            playSound(659.25, 0.15); // E5
            if (newCombo > 1) {
              setTimeout(() => playSound(783.99, 0.1), 50); // G5
            }
          } else {
            newCards[first] = { ...newCards[first], isFlipped: false };
            newCards[second] = { ...newCards[second], isFlipped: false };
            playSound(261.63, 0.1); // C4
          }

          const isComplete = newMatchedPairs === prev.totalPairs;
          if (isComplete) {
            // Final score calculation with time and moves penalties
            const timePenalty = Math.floor(prev.timeElapsed / 10) * 5;
            const movesPenalty = prev.moves * 2;
            newScore = Math.max(0, newScore - timePenalty - movesPenalty);
            playSound(523.25, 0.1);
            setTimeout(() => playSound(659.25, 0.1), 100);
            setTimeout(() => playSound(783.99, 0.1), 200);
            setTimeout(() => playSound(1046.5, 0.3), 300);
          }

          return {
            ...prev,
            cards: newCards,
            flippedIndices: [],
            matchedPairs: newMatchedPairs,
            moves: prev.moves + 1,
            score: newScore,
            combo: newCombo,
            isComplete,
          };
        });
      }, 800);

      return () => clearTimeout(timer);
    }
  }, [gameState.flippedIndices, gameState.cards, gameState.matchedPairs, gameState.totalPairs, playSound]);

  return {
    gameState,
    startGame,
    pauseGame,
    resumeGame,
    restartGame,
    goToMenu,
    flipCard,
    formatTime,
  };
}
