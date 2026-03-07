import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act, waitFor } from "@testing-library/react";
import { useLocalStorage } from "../hooks/useLocalStorage";

describe("useLocalStorage", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it("should initialize with initial value when localStorage is empty", () => {
    const { result } = renderHook(() => useLocalStorage("test-key", "initial"));
    expect(result.current[0]).toBe("initial");
  });

  it("should initialize with existing value from localStorage", () => {
    localStorage.setItem("existing-key", JSON.stringify("stored-value"));
    const { result } = renderHook(() => useLocalStorage("existing-key", "initial"));
    expect(result.current[0]).toBe("stored-value");
  });

  it("should update localStorage when value changes", async () => {
    const { result } = renderHook(() => useLocalStorage("test-key", "initial"));

    act(() => {
      result.current[1]("new-value");
    });

    await waitFor(() => {
      expect(localStorage.setItem).toHaveBeenCalledWith("test-key", JSON.stringify("new-value"));
    });
  });

  it("should support function updater", async () => {
    const { result } = renderHook(() => useLocalStorage("counter", 0));

    act(() => {
      result.current[1]((prev) => prev + 1);
    });

    await waitFor(() => {
      expect(result.current[0]).toBe(1);
    });
  });

  it("should remove value from localStorage", async () => {
    localStorage.setItem("removable-key", JSON.stringify("value-to-remove"));
    const { result } = renderHook(() => useLocalStorage("removable-key", "initial"));

    act(() => {
      result.current[2]();
    });

    await waitFor(() => {
      expect(localStorage.removeItem).toHaveBeenCalledWith("removable-key");
    });
  });
});
