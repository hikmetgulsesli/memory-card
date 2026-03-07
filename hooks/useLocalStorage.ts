"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * A hook for persisting state to localStorage with SSR safety
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T | ((val: T) => T)) => void, () => void] {
  const getSnapshot = useCallback(() => {
    if (typeof window === "undefined") return JSON.stringify(initialValue);
    try {
      return window.localStorage.getItem(key) ?? JSON.stringify(initialValue);
    } catch {
      return JSON.stringify(initialValue);
    }
  }, [key, initialValue]);

  const getServerSnapshot = useCallback(() => JSON.stringify(initialValue), [initialValue]);

  const subscribe = useCallback((callback: () => void) => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === key) callback();
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, [key]);

  const storedString = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const storedValue: T = (() => {
    try {
      return JSON.parse(storedString);
    } catch {
      return initialValue;
    }
  })();

  const setValue = useCallback(
    (value: T | ((val: T) => T)) => {
      const currentValue = storedValue;
      const valueToStore = value instanceof Function ? value(currentValue) : value;
      if (typeof window !== "undefined") {
        try {
          window.localStorage.setItem(key, JSON.stringify(valueToStore));
        } catch (error) {
          console.warn(`Error setting localStorage key "${key}":`, error);
        }
        // Dispatch storage event to notify other subscribers
        window.dispatchEvent(new StorageEvent("storage", { key }));
      }
    },
    [key, storedValue]
  );

  const removeValue = useCallback(() => {
    if (typeof window !== "undefined") {
      try {
        window.localStorage.removeItem(key);
      } catch (error) {
        console.warn(`Error removing localStorage key "${key}":`, error);
      }
      window.dispatchEvent(new StorageEvent("storage", { key }));
    }
  }, [key]);

  return [storedValue, setValue, removeValue];
}

export default useLocalStorage;
