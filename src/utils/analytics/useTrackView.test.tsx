import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { ConsentCategory } from "@/types/consent";
import { ConsentContext } from "@/utils/consent/consentContext";
import { createConsentValue } from "@/utils/vitest/consent/createConsentValue";

import { sendPosthogEvent } from "./sendPosthogEvent";
import { trackEvent } from "./trackEvent";
import { useTrackView } from "./useTrackView";

vi.mock("./sendPosthogEvent", () => ({ sendPosthogEvent: vi.fn() }));
vi.mock("./trackEvent", () => ({ trackEvent: vi.fn() }));

const allowed = new Set<ConsentCategory>();

const wrapper = ({ children }: { children: ReactNode }) => (
  <ConsentContext
    value={createConsentValue({ hasConsent: (id) => allowed.has(id) })}
  >
    {children}
  </ConsentContext>
);

const renderView = (view?: string, gtmId?: string) =>
  renderHook(
    (props: { view?: string }) =>
      useTrackView({ name: "quiz_view", quiz: "woda", ...props }, gtmId),
    { wrapper, initialProps: { view } },
  );

describe("useTrackView()", () => {
  beforeEach(() => {
    allowed.clear();
    vi.mocked(sendPosthogEvent).mockClear();
    vi.mocked(trackEvent).mockClear();
  });

  describe("given both tools allowed", () => {
    it("reports every view once to each, without what tells it apart", () => {
      allowed.add("ga4").add("posthog");

      const { rerender } = renderView("a", "GTM-TEST1");

      rerender({ view: "a" });
      expect(trackEvent).toHaveBeenCalledOnce();
      expect(sendPosthogEvent).toHaveBeenCalledOnce();

      rerender({ view: "b" });
      expect(vi.mocked(trackEvent).mock.calls).toEqual([
        ["quiz_view", { quiz: "woda" }],
        ["quiz_view", { quiz: "woda" }],
      ]);
      expect(vi.mocked(sendPosthogEvent).mock.calls).toEqual([
        ["quiz_view", { quiz: "woda" }],
        ["quiz_view", { quiz: "woda" }],
      ]);
    });
  });

  describe("when one tool is allowed while the view is on screen", () => {
    it("reports it to that tool and not again to the other", () => {
      allowed.add("ga4");

      const { rerender } = renderView("a", "GTM-TEST1");

      expect(sendPosthogEvent).not.toHaveBeenCalled();

      allowed.add("posthog");
      rerender({ view: "a" });

      expect(sendPosthogEvent).toHaveBeenCalledOnce();
      expect(trackEvent).toHaveBeenCalledOnce();
    });
  });

  describe("given nothing on screen yet, or no container", () => {
    it("reports nothing there", () => {
      allowed.add("ga4").add("posthog");
      renderView(undefined, "GTM-TEST1");

      expect(trackEvent).not.toHaveBeenCalled();
      expect(sendPosthogEvent).not.toHaveBeenCalled();

      renderView("a", undefined);

      expect(trackEvent).not.toHaveBeenCalled();
    });
  });

  describe("given no consent around the component", () => {
    it("reports nothing", () => {
      renderHook(() =>
        useTrackView({ name: "quiz_view", view: "a" }, "GTM-TEST1"),
      );

      expect(trackEvent).not.toHaveBeenCalled();
      expect(sendPosthogEvent).not.toHaveBeenCalled();
    });
  });
});
