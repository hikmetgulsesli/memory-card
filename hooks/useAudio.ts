"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type AudioEvent = "flip" | "match" | "mismatch" | "combo" | "victory";

export interface AudioState {
  isInitialized: boolean;
  isMuted: boolean;
  volume: number;
}

export interface UseAudioReturn extends AudioState {
  initialize: () => void;
  play: (event: AudioEvent) => void;
  toggleMute: () => void;
  setVolume: (volume: number) => void;
}

// Sound synthesis using Web Audio API
const createSound = (
  ctx: AudioContext,
  masterGain: GainNode,
  event: AudioEvent
): void => {

  switch (event) {
    case "flip": {
      // Short, high-pitched click sound
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
      osc.connect(gain);
      gain.connect(masterGain);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.1);
      break;
    }

    case "match": {
      // Pleasant chime - two tones
      const playNote = (freq: number, delay: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
        gain.gain.setValueAtTime(0, ctx.currentTime + delay);
        gain.gain.linearRampToValueAtTime(0.3, ctx.currentTime + delay + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + delay + 0.4);
        osc.connect(gain);
        gain.connect(masterGain);
        osc.start(ctx.currentTime + delay);
        osc.stop(ctx.currentTime + delay + 0.4);
      };
      playNote(523.25, 0); // C5
      playNote(659.25, 0.1); // E5
      break;
    }

    case "mismatch": {
      // Low thud sound
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(150, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + 0.2);
      gain.gain.setValueAtTime(0.4, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
      osc.connect(gain);
      gain.connect(masterGain);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.3);
      break;
    }

    case "combo": {
      // Upward arpeggio for combo milestone
      const comboNotes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
      comboNotes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.08);
        gain.gain.setValueAtTime(0, ctx.currentTime + i * 0.08);
        gain.gain.linearRampToValueAtTime(0.25, ctx.currentTime + i * 0.08 + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + i * 0.08 + 0.3);
        osc.connect(gain);
        gain.connect(masterGain);
        osc.start(ctx.currentTime + i * 0.08);
        osc.stop(ctx.currentTime + i * 0.08 + 0.3);
      });
      break;
    }

    case "victory": {
      // Victory fanfare - major chord with flourish
      const victoryNotes = [
        { freq: 523.25, delay: 0, duration: 0.4 },
        { freq: 659.25, delay: 0.1, duration: 0.4 },
        { freq: 783.99, delay: 0.2, duration: 0.4 },
        { freq: 1046.5, delay: 0.3, duration: 0.8 },
        { freq: 523.25, delay: 0.4, duration: 0.4 },
        { freq: 659.25, delay: 0.5, duration: 0.4 },
        { freq: 783.99, delay: 0.6, duration: 0.4 },
        { freq: 1046.5, delay: 0.7, duration: 1.0 },
      ];
      victoryNotes.forEach(({ freq, delay, duration }) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
        gain.gain.setValueAtTime(0, ctx.currentTime + delay);
        gain.gain.linearRampToValueAtTime(0.3, ctx.currentTime + delay + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + delay + duration);
        osc.connect(gain);
        gain.connect(masterGain);
        osc.start(ctx.currentTime + delay);
        osc.stop(ctx.currentTime + delay + duration);
      });
      break;
    }
  }
};

export function useAudio(): UseAudioReturn {
  const audioContextRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolumeState] = useState(100);

  // Initialize audio context on first user interaction
  const initialize = useCallback(() => {
    if (audioContextRef.current) return;

    try {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioContextClass) {
        const ctx = new AudioContextClass();
        audioContextRef.current = ctx;
        // Create master gain node once for all audio output
        const masterGain = ctx.createGain();
        masterGain.gain.value = volume / 100;
        masterGain.connect(ctx.destination);
        masterGainRef.current = masterGain;
        setIsInitialized(true);
      }
    } catch (error) {
      // Graceful fallback - audio will be disabled
      console.warn("Audio initialization failed:", error);
    }
  }, [volume]);

  // Resume context if it was suspended (browser policy)
  useEffect(() => {
    const ctx = audioContextRef.current;
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(() => {
        // Ignore resume errors
      });
    }
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      const ctx = audioContextRef.current;
      if (ctx && ctx.state !== "closed") {
        ctx.close().catch(() => {
          // Ignore close errors
        });
      }
    };
  }, []);

  const play = useCallback(
    (event: AudioEvent) => {
      if (isMuted) return;

      let ctx = audioContextRef.current;
      let masterGain = masterGainRef.current;
      if (!ctx || !masterGain) {
        // Try to initialize on first play if not already done
        initialize();
        ctx = audioContextRef.current;
        masterGain = masterGainRef.current;
        if (!ctx || !masterGain) {
          return; // Initialization failed
        }
      }

      try {
        createSound(ctx, masterGain, event);
      } catch (error) {
        // Graceful fallback if audio fails
        console.warn("Audio playback failed:", error);
      }
    },
    [isMuted, initialize]
  );

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  const setVolume = useCallback((newVolume: number) => {
    const clampedVolume = Math.max(0, Math.min(100, newVolume));
    setVolumeState(clampedVolume);
    // Update master gain node if it exists
    if (masterGainRef.current) {
      masterGainRef.current.gain.value = clampedVolume / 100;
    }
  }, []);

  return {
    isInitialized,
    isMuted,
    volume,
    initialize,
    play,
    toggleMute,
    setVolume,
  };
}
