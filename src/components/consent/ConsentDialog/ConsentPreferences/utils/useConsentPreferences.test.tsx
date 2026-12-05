import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";

import { ConsentContext } from "@/utils/consent/consentContext";
import { toAllCategories } from "@/utils/consent/toAllCategories";
import { createConsentValue } from "@/utils/vitest/consent/createConsentValue";

import { useConsentPreferences } from "./useConsentPreferences";

const renderPreferences = () => {
  const consent = createConsentValue();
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
