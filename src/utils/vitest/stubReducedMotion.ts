import { vi } from "vitest";

// Answers the media query of reduced motion - and every other one - with
// `matches`, for the code that reads it once or follows it. Returns the way
// to change the setting while the page is open.
export const stubReducedMotion = (matches: boolean) => {
  const listeners = new Set<() => void>();
  const query = {
    matches,
    addEventListener: (_type: string, listener: () => void) =>
      listeners.add(listener),
    removeEventListener: (_type: string, listener: () => void) =>
      listeners.delete(listener),
  };

  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => query),
  );

  return (next: boolean) => {
    query.matches = next;
    for (const listener of listeners) listener();
  };
};
