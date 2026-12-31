import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { saveConsent } from "@/utils/vitest/consent/saveConsent";

import { capturePosthogEvent } from "./posthog/capturePosthogEvent";
import { sendPosthogEvent } from "./sendPosthogEvent";

vi.mock("./posthog/capturePosthogEvent", () => ({
  capturePosthogEvent: vi.fn(),
}));
vi.mock("@/constants/analytics", async (importOriginal) => ({
  ...(await importOriginal<object>()),
  POSTHOG_KEY: "phc_Test1",
}));

// A visitor whose browser has not loaded PostHog yet.
const importFresh = async () => {
  vi.resetModules();

  return (await import("./sendPosthogEvent")).sendPosthogEvent;
};

describe("sendPosthogEvent()", () => {
  beforeEach(() => {
    vi.mocked(capturePosthogEvent).mockReset();
  });

  afterEach(() => {
    localStorage.clear();
  });

  describe("given a project and the consent", () => {
    it("hands the event over", async () => {
      saveConsent("posthog");
      sendPosthogEvent("quiz_view", { quiz: "mypolitics" });
      await vi.dynamicImportSettled();

      expect(capturePosthogEvent).toHaveBeenCalledExactlyOnceWith(
        "phc_Test1",
        "quiz_view",
        { quiz: "mypolitics" },
      );
    });

    it("hands it over within the call once PostHog is loaded, so it leaves a page that is closing", async () => {
      saveConsent("posthog");
      sendPosthogEvent("quiz_started");
      await vi.dynamicImportSettled();
      sendPosthogEvent("quiz_abandoned");

      expect(capturePosthogEvent).toHaveBeenCalledTimes(2);
    });

    it("breaks nothing when PostHog fails, now or on a later event", async () => {
      vi.mocked(capturePosthogEvent).mockImplementation(() => {
        throw new Error("blocked");
      });
      saveConsent("posthog");

      expect(() => sendPosthogEvent("quiz_view")).not.toThrow();
      await vi.dynamicImportSettled();
      expect(() => sendPosthogEvent("quiz_view")).not.toThrow();
    });
  });

  describe("given no project in the build, or no consent", () => {
    it.each([
      ["no project", "", ["posthog"]],
      ["PostHog refused", "phc_Test1", ["ga4"]],
    ] as const)("sends nothing with %s", async (_, key, allowed) => {
      saveConsent(...allowed);
      sendPosthogEvent("quiz_view", {}, key);
      await vi.dynamicImportSettled();

      expect(capturePosthogEvent).not.toHaveBeenCalled();
    });
  });

  describe("when the consent is withdrawn while PostHog is loading", () => {
    it("sends nothing", async () => {
      const send = await importFresh();

      saveConsent("posthog");
      send("quiz_view");
      saveConsent();
      await vi.dynamicImportSettled();

      expect(capturePosthogEvent).not.toHaveBeenCalled();
    });
  });
});
