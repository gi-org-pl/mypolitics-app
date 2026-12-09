import { vi } from "vitest";

// Answers the media query of reduced motion - and every other one - with
// `matches`, for the code that reads it once or follows it.
export const stubReducedMotion = (matches: boolean) =>
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => ({
      matches,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  );
