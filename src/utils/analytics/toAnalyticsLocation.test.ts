import { describe, expect, it } from "vitest";

import { toAnalyticsLocation } from "./toAnalyticsLocation";

describe("toAnalyticsLocation()", () => {
  describe("given the address of a result", () => {
    it("hides the identifier, and drops the query and the fragment", () => {
      expect(
        toAnalyticsLocation(
          "https://mypolitics.pl/results/3f0c2a52-6f7b?compare=5218cde2#top",
        ),
      ).toBe("https://mypolitics.pl/results/:resultId");
    });
  });

  describe("given another page of the app", () => {
    it("keeps its path and drops the query", () => {
      expect(
        toAnalyticsLocation("https://mypolitics.pl/quizzes/mypolitics?x=1"),
      ).toBe("https://mypolitics.pl/quizzes/mypolitics");
    });
  });

  describe("given no address, or one that cannot be read", () => {
    it.each(["", "not an address"])("returns nothing for %j", (href) => {
      expect(toAnalyticsLocation(href)).toBe("");
    });
  });
});
