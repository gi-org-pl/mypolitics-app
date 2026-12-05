import { afterEach, describe, expect, it } from "vitest";

import { trackPageView } from "./trackPageView";

describe("trackPageView()", () => {
  afterEach(() => {
    delete window.dataLayer;
  });

  describe("given Google Tag Manager on the page", () => {
    it("sets the address of the page and reports its view, the result hidden", () => {
      window.dataLayer = [];

      trackPageView("https://mypolitics.pl/results/3f0c2a52?compare=1");

      const [setCommand, event] = window.dataLayer;

      expect(Array.from(setCommand as ArrayLike<unknown>)).toEqual([
        "set",
        { page_location: "https://mypolitics.pl/results/:resultId" },
      ]);
      expect(event).toEqual({
        event: "virtual_page_view",
        page_location: "https://mypolitics.pl/results/:resultId",
      });
    });
  });

  describe("given no Google Tag Manager", () => {
    it("reports nothing", () => {
      trackPageView("https://mypolitics.pl/");

      expect(window.dataLayer).toBeUndefined();
    });
  });
});
