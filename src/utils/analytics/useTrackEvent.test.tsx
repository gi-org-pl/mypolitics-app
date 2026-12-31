import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { ConsentCategory } from "@/types/consent";
import { ConsentContext } from "@/utils/consent/consentContext";
import { createConsentValue } from "@/utils/vitest/consent/createConsentValue";

import { sendPosthogEvent } from "./sendPosthogEvent";
import { useTrackEvent } from "./useTrackEvent";

vi.mock("./sendPosthogEvent");

const withConsent =
  (isAllowed: () => boolean) =>
  ({ children }: { children: ReactNode }) => (
    <ConsentContext
      value={createConsentValue({
        hasConsent: (category: ConsentCategory) =>
          category === "necessary" || isAllowed(),
      })}
    >
      {children}
    </ConsentContext>
  );

describe("useTrackEvent()", () => {
  beforeEach(() => {
    window.dataLayer = [];
    vi.mocked(sendPosthogEvent).mockClear();
  });

  afterEach(() => {
    delete window.dataLayer;
  });

  describe("given a container and analytics allowed", () => {
    it("sends the event", () => {
      const { result } = renderHook(() => useTrackEvent("GTM-TEST1"), {
        wrapper: withConsent(() => true),
      });

      result.current("quiz_view", { quiz: "mypolitics" });

      expect(window.dataLayer).toEqual([
        { event: "quiz_view", quiz: "mypolitics" },
      ]);
    });
  });

  describe("when the consent is withdrawn before a kept callback is called", () => {
    it("sends nothing", () => {
      let isAllowed = true;
      const { result, rerender } = renderHook(
        () => useTrackEvent("GTM-TEST1"),
        { wrapper: withConsent(() => isAllowed) },
      );
      const kept = result.current;

      isAllowed = false;
      rerender();
      kept("sign_in_complete");

      expect(window.dataLayer).toEqual([]);
    });
  });

  describe("when the consent is given before a kept callback is called", () => {
    it("sends the event", () => {
      let isAllowed = false;
      const { result, rerender } = renderHook(
        () => useTrackEvent("GTM-TEST1"),
        { wrapper: withConsent(() => isAllowed) },
      );
      const kept = result.current;

      isAllowed = true;
      rerender();
      kept("sign_in_complete");

      expect(window.dataLayer).toEqual([{ event: "sign_in_complete" }]);
    });
  });

  describe("given analytics refused", () => {
    it("sends nothing", () => {
      const { result } = renderHook(() => useTrackEvent("GTM-TEST1"), {
        wrapper: withConsent(() => false),
      });

      result.current("quiz_view");

      expect(window.dataLayer).toEqual([]);
    });
  });

  describe("given no container in the build", () => {
    it("sends nothing to Google, whatever the consent", () => {
      const { result } = renderHook(() => useTrackEvent(undefined), {
        wrapper: withConsent(() => true),
      });

      result.current("quiz_view");

      expect(window.dataLayer).toEqual([]);
    });
  });

  describe("given only PostHog allowed", () => {
    it("hands the event to PostHog, which reads its own consent", () => {
      const { result } = renderHook(() => useTrackEvent("GTM-TEST1"), {
        wrapper: withConsent(() => false),
      });

      result.current("quiz_view", { quiz: "mypolitics" });

      expect(window.dataLayer).toEqual([]);
      expect(vi.mocked(sendPosthogEvent).mock.calls).toEqual([
        ["quiz_view", { quiz: "mypolitics" }],
      ]);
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
