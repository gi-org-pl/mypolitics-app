import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { saveConsent } from "@/utils/vitest/consent/saveConsent";

import { capturePosthogEvent } from "./posthog/capturePosthogEvent";
import { sendPosthogEvent } from "./sendPosthogEvent";

vi.mock("./posthog/capturePosthogEvent", () => ({
  capturePosthogEvent: vi.fn(),
}));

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
      sendPosthogEvent("quiz_view", { quiz: "mypolitics" }, "phc_Test1");
      await vi.dynamicImportSettled();

      expect(capturePosthogEvent).toHaveBeenCalledExactlyOnceWith(
        "phc_Test1",
        "quiz_view",
        { quiz: "mypolitics" },
      );
    });

    it("breaks nothing when PostHog fails", async () => {
      vi.mocked(capturePosthogEvent).mockImplementation(() => {
        throw new Error("blocked");
      });
      saveConsent("posthog");

      expect(() =>
        sendPosthogEvent("quiz_view", {}, "phc_Test1"),
      ).not.toThrow();
      await vi.dynamicImportSettled();
    });
  });

  describe("given no project in the build, or no consent", () => {
    it.each([
      ["no project", undefined, ["posthog"]],
      ["PostHog refused", "phc_Test1", ["ga4"]],
    ] as const)("sends nothing with %s", async (_, key, allowed) => {
      saveConsent(...allowed);
      sendPosthogEvent("quiz_view", {}, key);
      await vi.dynamicImportSettled();

      expect(capturePosthogEvent).not.toHaveBeenCalled();
    });
  });
});
