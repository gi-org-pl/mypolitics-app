import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";

import type { ConsentCategory, ConsentValue } from "@/types/consent";
import { ConsentContext } from "@/utils/consent/consentContext";
import { createConsentValue } from "@/utils/vitest/consent/createConsentValue";

import { useConsentPreferences } from "./useConsentPreferences";

const renderPreferences = (analytics: boolean) => {
  const consent: ConsentValue = createConsentValue({
    hasConsent: (category: ConsentCategory) =>
      category === "necessary" || analytics,
  });
  const wrapper = ({ children }: { children: ReactNode }) => (
    <ConsentContext value={consent}>{children}</ConsentContext>
  );

  return { consent, ...renderHook(() => useConsentPreferences(), { wrapper }) };
};

describe("useConsentPreferences()", () => {
  describe("given the choice in force", () => {
    it.each([
      true,
      false,
    ])("starts from analytics %s, nothing switched", (analytics) => {
      const { result } = renderPreferences(analytics);

      expect(result.current.isAnalyticsOn).toBe(analytics);
      expect(result.current.hasChanged).toBe(false);
    });
  });

  describe("when analytics is switched", () => {
    it("keeps the switch and notes that something changed", () => {
      const { result } = renderPreferences(false);

      act(() => result.current.switchAnalytics(true));

      expect(result.current.isAnalyticsOn).toBe(true);
      expect(result.current.hasChanged).toBe(true);
    });
  });

  describe("when the selection is accepted", () => {
    it("saves the draft", () => {
      const { result, consent } = renderPreferences(false);

      act(() => result.current.switchAnalytics(true));
      act(() => result.current.acceptSelection());

      expect(consent.save).toHaveBeenCalledWith({ analytics: true });
    });
  });
});
