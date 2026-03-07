import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useAudio, type AudioEvent } from "./useAudio";

// Mock Web Audio API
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
  let mockAudioContext: MockAudioContext;

  beforeEach(() => {
    mockAudioContext = new MockAudioContext();
    vi.stubGlobal("AudioContext", vi.fn(() => mockAudioContext));
    vi.stubGlobal("webkitAudioContext", vi.fn(() => mockAudioContext));
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.clearAllMocks();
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
    expect(window.AudioContext).toHaveBeenCalled();
  });

  it("should use webkitAudioContext as fallback", () => {
    vi.unstubAllGlobals();
    const webkitMock = vi.fn(() => mockAudioContext);
    vi.stubGlobal("AudioContext", undefined);
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext = webkitMock as unknown as typeof AudioContext;

    const { result } = renderHook(() => useAudio());

    act(() => {
      result.current.initialize();
    });

    expect(result.current.isInitialized).toBe(true);
    expect(webkitMock).toHaveBeenCalled();
  });

  it("should handle initialization failure gracefully", () => {
    vi.unstubAllGlobals();
    vi.stubGlobal("AudioContext", undefined);
    vi.stubGlobal("webkitAudioContext", undefined);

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

    expect(mockAudioContext.createOscillator).toHaveBeenCalled();
    expect(mockAudioContext.createGain).toHaveBeenCalled();
  });

  it("should play match sound", () => {
    const { result } = renderHook(() => useAudio());

    act(() => {
      result.current.initialize();
    });

    act(() => {
      result.current.play("match");
    });

    expect(mockAudioContext.createOscillator).toHaveBeenCalled();
  });

  it("should play mismatch sound", () => {
    const { result } = renderHook(() => useAudio());

    act(() => {
      result.current.initialize();
    });

    act(() => {
      result.current.play("mismatch");
    });

    expect(mockAudioContext.createOscillator).toHaveBeenCalled();
  });

  it("should play combo sound", () => {
    const { result } = renderHook(() => useAudio());

    act(() => {
      result.current.initialize();
    });

    act(() => {
      result.current.play("combo");
    });

    expect(mockAudioContext.createOscillator).toHaveBeenCalled();
  });

  it("should play victory sound", () => {
    const { result } = renderHook(() => useAudio());

    act(() => {
      result.current.initialize();
    });

    act(() => {
      result.current.play("victory");
    });

    expect(mockAudioContext.createOscillator).toHaveBeenCalled();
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

    expect(mockAudioContext.createOscillator).not.toHaveBeenCalled();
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

  it("should try to initialize on play if not initialized", () => {
    const { result } = renderHook(() => useAudio());

    act(() => {
      result.current.play("flip");
    });

    expect(window.AudioContext).toHaveBeenCalled();
  });

  it("should handle play errors gracefully", () => {
    const { result } = renderHook(() => useAudio());
    const consoleSpy = vi.spyOn(console, "warn").mockImplementation(() => {});

    act(() => {
      result.current.initialize();
    });

    // Force an error by making createOscillator throw
    mockAudioContext.createOscillator = vi.fn(() => {
      throw new Error("Audio error");
    });

    act(() => {
      result.current.play("flip");
    });

    expect(consoleSpy).toHaveBeenCalledWith(
      "Audio playback failed:",
      expect.any(Error)
    );

    consoleSpy.mockRestore();
  });

  it("should close audio context on unmount", () => {
    const { result, unmount } = renderHook(() => useAudio());

    act(() => {
      result.current.initialize();
    });

    unmount();

    expect(mockAudioContext.close).toHaveBeenCalled();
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

    expect(mockAudioContext.createOscillator).toHaveBeenCalled();
  });
});
