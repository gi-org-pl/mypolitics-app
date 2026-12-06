import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import type { ConsentValue } from "@/types/consent";

import { ConsentContext } from "./consentContext";
import { useConsent } from "./useConsent";

const VALUE: ConsentValue = {
  state: { status: "undecided" },
  hasConsent: vi.fn(() => false),
  acceptAll: vi.fn(),
  rejectOptional: vi.fn(),
  save: vi.fn(),
  isSettingsOpen: false,
  openSettings: vi.fn(),
  closeSettings: vi.fn(),
};

describe("useConsent()", () => {
  describe("given a provider", () => {
    it("returns its value", () => {
      const { result } = renderHook(() => useConsent(), {
        wrapper: ({ children }: { children: ReactNode }) => (
          <ConsentContext value={VALUE}>{children}</ConsentContext>
        ),
      });

      expect(result.current).toBe(VALUE);
    });
  });

  describe("given no provider", () => {
    it("throws", () => {
      vi.spyOn(console, "error").mockImplementation(() => undefined);

      expect(() => renderHook(() => useConsent())).toThrow(
        /outside ConsentProvider/,
      );
    });
  });
});
