import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";

import type { ConsentValue } from "@/types/consent";
import { ConsentContext } from "@/utils/consent/consentContext";
import { toAllCategories } from "@/utils/consent/toAllCategories";
import { createConsentValue } from "@/utils/vitest/consent/createConsentValue";

import { useConsentPreferences } from "./useConsentPreferences";

const renderPreferences = (overrides: Partial<ConsentValue> = {}) => {
  const consent = createConsentValue(overrides);
  const wrapper = ({ children }: { children: ReactNode }) => (
    <ConsentContext value={consent}>{children}</ConsentContext>
  );

  return { consent, ...renderHook(() => useConsentPreferences(), { wrapper }) };
};

describe("useConsentPreferences()", () => {
  describe("given the preferences open", () => {
    it("starts with every script off and nothing switched, as the legacy app did", () => {
      const { result } = renderPreferences();

      expect(result.current.draft).toEqual(toAllCategories(false));
      expect(result.current.hasChanged).toBe(false);
    });
  });

  describe("given the preferences reopened after a choice", () => {
    const categories = { ...toAllCategories(false), ga4: true };
    const decided = {
      state: {
        status: "decided" as const,
        choice: {
          version: "1.0",
          decidedAt: "2026-12-05T12:00:00.000Z",
          categories,
        },
      },
    };

    it("starts from the stored choice, with nothing switched", () => {
      const { result } = renderPreferences(decided);

      expect(result.current.draft).toEqual(categories);
      expect(result.current.hasChanged).toBe(false);
    });

    it("saves the stored choice unchanged when it is accepted as it is", () => {
      const { result, consent } = renderPreferences(decided);

      act(() => result.current.acceptSelection());

      expect(consent.save).toHaveBeenCalledWith(categories);
    });
  });

  describe("when a script is switched", () => {
    it("keeps the switch and notes that something changed", () => {
      const { result } = renderPreferences();

      act(() => result.current.switchScript("ga4", true));

      expect(result.current.draft.ga4).toBe(true);
      expect(result.current.hasChanged).toBe(true);
    });
  });

  describe("when the selection is accepted", () => {
    it("saves the draft", () => {
      const { result, consent } = renderPreferences();

      act(() => result.current.switchScript("ga4", true));
      act(() => result.current.acceptSelection());

      expect(consent.save).toHaveBeenCalledWith({
        ...toAllCategories(false),
        ga4: true,
      });
    });
  });
});
