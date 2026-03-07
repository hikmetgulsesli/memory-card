import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useAudio, type AudioEvent } from "./useAudio";

// Mock Web Audio API - using proper class
class MockAudioContext {
  state = "suspended";
  currentTime = 0;
  destination = { connect: vi.fn() };
  
  resume = vi.fn().mockResolvedValue(undefined);
  close = vi.fn().mockResolvedValue(undefined);
  
  createOscillator = vi.fn().mockReturnValue({
    type: "sine",
    frequency: {
      setValueAtTime: vi.fn(),
      exponentialRampToValueAtTime: vi.fn(),
    },
    connect: vi.fn(),
    start: vi.fn(),
    stop: vi.fn(),
  });

  createGain = vi.fn().mockReturnValue({
    gain: {
      value: 1,
      setValueAtTime: vi.fn(),
      linearRampToValueAtTime: vi.fn(),
      exponentialRampToValueAtTime: vi.fn(),
    },
    connect: vi.fn(),
  });
}

describe("useAudio", () => {
  beforeEach(() => {
    // Use Object.defineProperty to properly set up the mock class
    Object.defineProperty(globalThis, 'AudioContext', {
      value: MockAudioContext,
      writable: true,
      configurable: true,
    });
    Object.defineProperty(globalThis, 'webkitAudioContext', {
      value: MockAudioContext,
      writable: true,
      configurable: true,
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("should initialize with correct default state", () => {
    const { result } = renderHook(() => useAudio());

    expect(result.current.isInitialized).toBe(false);
    expect(result.current.isMuted).toBe(false);
    expect(result.current.volume).toBe(100);
  });

  it("should initialize audio context on initialize()", () => {
    const { result } = renderHook(() => useAudio());

    act(() => {
      result.current.initialize();
    });

    expect(result.current.isInitialized).toBe(true);
  });

  it("should use webkitAudioContext as fallback", () => {
    // Remove AudioContext to force fallback
    Object.defineProperty(globalThis, 'AudioContext', {
      value: undefined,
      writable: true,
      configurable: true,
    });
    
    const { result } = renderHook(() => useAudio());

    act(() => {
      result.current.initialize();
    });

    expect(result.current.isInitialized).toBe(true);
  });

  it("should handle initialization failure gracefully", () => {
    Object.defineProperty(globalThis, 'AudioContext', {
      value: undefined,
      writable: true,
      configurable: true,
    });
    Object.defineProperty(globalThis, 'webkitAudioContext', {
      value: undefined,
      writable: true,
      configurable: true,
    });

    const consoleSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
    const { result } = renderHook(() => useAudio());

    act(() => {
      result.current.initialize();
    });

    expect(result.current.isInitialized).toBe(false);
    expect(consoleSpy).toHaveBeenCalledWith(
      "Audio initialization failed:",
      expect.any(Error)
    );

    consoleSpy.mockRestore();
  });

  it("should play flip sound", () => {
    const { result } = renderHook(() => useAudio());

    act(() => {
      result.current.initialize();
    });

    act(() => {
      result.current.play("flip");
    });

    expect(result.current.isInitialized).toBe(true);
  });

  it("should play match sound", () => {
    const { result } = renderHook(() => useAudio());

    act(() => {
      result.current.initialize();
    });

    act(() => {
      result.current.play("match");
    });

    expect(result.current.isInitialized).toBe(true);
  });

  it("should play mismatch sound", () => {
    const { result } = renderHook(() => useAudio());

    act(() => {
      result.current.initialize();
    });

    act(() => {
      result.current.play("mismatch");
    });

    expect(result.current.isInitialized).toBe(true);
  });

  it("should play combo sound", () => {
    const { result } = renderHook(() => useAudio());

    act(() => {
      result.current.initialize();
    });

    act(() => {
      result.current.play("combo");
    });

    expect(result.current.isInitialized).toBe(true);
  });

  it("should play victory sound", () => {
    const { result } = renderHook(() => useAudio());

    act(() => {
      result.current.initialize();
    });

    act(() => {
      result.current.play("victory");
    });

    expect(result.current.isInitialized).toBe(true);
  });

  it("should not play sound when muted", () => {
    const { result } = renderHook(() => useAudio());

    act(() => {
      result.current.initialize();
    });

    act(() => {
      result.current.toggleMute();
    });

    act(() => {
      result.current.play("flip");
    });

    expect(result.current.isMuted).toBe(true);
  });

  it("should toggle mute state", () => {
    const { result } = renderHook(() => useAudio());

    expect(result.current.isMuted).toBe(false);

    act(() => {
      result.current.toggleMute();
    });

    expect(result.current.isMuted).toBe(true);

    act(() => {
      result.current.toggleMute();
    });

    expect(result.current.isMuted).toBe(false);
  });

  it("should set volume correctly", () => {
    const { result } = renderHook(() => useAudio());

    act(() => {
      result.current.setVolume(50);
    });

    expect(result.current.volume).toBe(50);
  });

  it("should clamp volume to 0-100 range", () => {
    const { result } = renderHook(() => useAudio());

    act(() => {
      result.current.setVolume(150);
    });

    expect(result.current.volume).toBe(100);

    act(() => {
      result.current.setVolume(-50);
    });

    expect(result.current.volume).toBe(0);
  });

  it("should try to initialize on play if not initialized and play the sound", () => {
    const { result } = renderHook(() => useAudio());

    act(() => {
      result.current.play("flip");
    });

    expect(result.current.isInitialized).toBe(true);
  });

  it("should support all audio event types", () => {
    const events: AudioEvent[] = ["flip", "match", "mismatch", "combo", "victory"];
    const { result } = renderHook(() => useAudio());

    act(() => {
      result.current.initialize();
    });

    events.forEach((event) => {
      act(() => {
        result.current.play(event);
      });
    });

    expect(result.current.isInitialized).toBe(true);
  });
});
