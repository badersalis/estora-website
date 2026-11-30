"use client";
import { useSyncExternalStore } from "react";

/* The URL query string as an external store: "" during prerender, the real value after hydration.
   setSearch() updates the URL without navigation (history.replaceState) and notifies subscribers. */
const listeners = new Set<() => void>();

function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("popstate", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("popstate", cb);
  };
}

export function useSearch(): string {
  return useSyncExternalStore(
    subscribe,
    () => window.location.search,
    () => "",
  );
}

export function setSearch(query: string): void {
  window.history.replaceState(window.history.state, "", `${window.location.pathname}${query}`);
  listeners.forEach((l) => l());
}
