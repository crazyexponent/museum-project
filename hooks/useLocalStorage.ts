"use client";

import { useCallback, useMemo, useState, useSyncExternalStore } from "react";

const listeners = new Set<() => void>();

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function notifyAll(): void {
  listeners.forEach((listener) => listener());
}

function readRaw(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function parseRaw<T>(raw: string | null, fallback: T): T {
  if (raw === null) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const subscribeToNothing = () => () => undefined;

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [initial] = useState(initialValue);
  const raw = useSyncExternalStore(
    subscribe,
    () => readRaw(key),
    () => null,
  );
  const ready = useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false,
  );

  const value = useMemo(() => parseRaw(raw, initial), [raw, initial]);

  const update = useCallback(
    (next: T | ((previous: T) => T)) => {
      const current = parseRaw(readRaw(key), initial);
      const resolved = typeof next === "function" ? (next as (p: T) => T)(current) : next;
      try {
        window.localStorage.setItem(key, JSON.stringify(resolved));
      } catch {
        return;
      }
      notifyAll();
    },
    [key, initial],
  );

  return [value, update, ready] as const;
}
