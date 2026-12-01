"use client";

import { useSyncExternalStore } from "react";

/**
 * Prototype enquiry list ("Save to enquiry").
 * Persisted in sessionStorage only — this is NOT an account system and
 * nothing is sent anywhere. A future phase can swap this store for a
 * server-side lead/basket API without changing the components.
 */
const KEY = "ruipedra:enquiry:v1";
const EMPTY: string[] = [];
let items: string[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.sessionStorage.getItem(KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) items = parsed.filter((x): x is string => typeof x === "string");
  } catch {
    items = EMPTY;
  }
}

function commit(next: string[]) {
  items = next;
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable (private mode) — keep in memory */
  }
  listeners.forEach((l) => l());
}

export const enquiryStore = {
  subscribe(listener: () => void) {
    load();
    listeners.add(listener);
    const onStorage = (e: StorageEvent) => {
      if (e.key === KEY) {
        loaded = false;
        load();
        listener();
      }
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  },
  getSnapshot() {
    load();
    return items;
  },
  getServerSnapshot() {
    return EMPTY;
  },
  has(slug: string) {
    return items.includes(slug);
  },
  toggle(slug: string) {
    commit(items.includes(slug) ? items.filter((s) => s !== slug) : [...items, slug]);
  },
  remove(slug: string) {
    commit(items.filter((s) => s !== slug));
  },
  clear() {
    commit([]);
  },
};

export function useEnquiry(): string[] {
  return useSyncExternalStore(enquiryStore.subscribe, enquiryStore.getSnapshot, enquiryStore.getServerSnapshot);
}
