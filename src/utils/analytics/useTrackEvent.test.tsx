import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import type { ConsentCategory } from "@/types/consent";
import { ConsentContext } from "@/utils/consent/consentContext";
import { createConsentValue } from "@/utils/vitest/consent/createConsentValue";

import { useTrackEvent } from "./useTrackEvent";

const withConsent =
  (analytics: boolean) =>
  ({ children }: { children: ReactNode }) => (
    <ConsentContext
      value={createConsentValue({
        hasConsent: (category: ConsentCategory) =>
          category === "necessary" || analytics,
      })}
    >
      {children}
    </ConsentContext>
  );

describe("useTrackEvent()", () => {
  beforeEach(() => {
    window.dataLayer = [];
  });

  afterEach(() => {
    delete window.dataLayer;
  });

  describe("given a container and analytics allowed", () => {
    it("sends the event", () => {
      const { result } = renderHook(() => useTrackEvent("GTM-TEST1"), {
        wrapper: withConsent(true),
      });

      result.current("quiz_view", { quiz: "mypolitics" });

      expect(window.dataLayer).toEqual([
        { event: "quiz_view", quiz: "mypolitics" },
      ]);
    });
  });

  describe("given analytics refused", () => {
    it("sends nothing", () => {
      const { result } = renderHook(() => useTrackEvent("GTM-TEST1"), {
        wrapper: withConsent(false),
      });

      result.current("quiz_view");

      expect(window.dataLayer).toEqual([]);
    });
  });

  describe("given no container in the build", () => {
    it("sends nothing, whatever the consent", () => {
      const { result } = renderHook(() => useTrackEvent(undefined), {
        wrapper: withConsent(true),
      });

      result.current("quiz_view");

      expect(window.dataLayer).toEqual([]);
    });
  });

  describe("given no consent around the component", () => {
    it("sends nothing", () => {
      const { result } = renderHook(() => useTrackEvent("GTM-TEST1"));

      result.current("quiz_view");

      expect(window.dataLayer).toEqual([]);
    });
  });
});
