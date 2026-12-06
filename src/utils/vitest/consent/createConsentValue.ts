import { vi } from "vitest";

import type { ConsentCategory, ConsentValue } from "@/types/consent";

// A consent for tests: undecided, settings closed, every action a spy.
export const createConsentValue = (
  overrides: Partial<ConsentValue> = {},
): ConsentValue => ({
  state: { status: "undecided" },
  hasConsent: vi.fn((category: ConsentCategory) => category === "necessary"),
  acceptAll: vi.fn(),
  rejectOptional: vi.fn(),
  save: vi.fn(),
  isSettingsOpen: false,
  openSettings: vi.fn(),
  closeSettings: vi.fn(),
  ...overrides,
});
