import { afterEach, describe, expect, it } from "vitest";

import type { AnalyticsEventParams } from "@/types/analytics";

import { trackEvent } from "./trackEvent";

describe("trackEvent()", () => {
  afterEach(() => {
    delete window.dataLayer;
  });

  describe("given Google Tag Manager on the page", () => {
    it("sends the event with the quiz", () => {
      window.dataLayer = [];

      trackEvent("quiz_view", { quiz: "mypolitics" });

      expect(window.dataLayer).toEqual([
        { event: "quiz_view", quiz: "mypolitics" },
      ]);
    });

    it("sends a finished sign-in with the way it went", () => {
      window.dataLayer = [];

      trackEvent("sign_in_complete", { method: "password" });

      expect(window.dataLayer).toEqual([
        { event: "sign_in_complete", method: "password" },
      ]);
    });

    it("sends an event without parameters as just its name", () => {
      window.dataLayer = [];

      trackEvent("results_view");

      expect(window.dataLayer).toEqual([{ event: "results_view" }]);
    });

    it("never passes on anything an event may not carry", () => {
      window.dataLayer = [];

      trackEvent("results_view", {
        quiz: "mypolitics",
        resultId: "a1b2c3",
        answers: [1, 2],
        email: "ala.nowak@example.com",
        accountId: "8b1f",
      } as AnalyticsEventParams);

      expect(window.dataLayer).toEqual([
        { event: "results_view", quiz: "mypolitics" },
      ]);
    });
  });

  describe("given no Google Tag Manager", () => {
    it("sends nothing and starts no queue", () => {
      trackEvent("quiz_view", { quiz: "mypolitics" });

      expect(window.dataLayer).toBeUndefined();
    });
  });
});
