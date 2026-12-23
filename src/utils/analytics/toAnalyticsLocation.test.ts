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

  describe("given another spelling of the address of a result", () => {
    it.each([
      "https://mypolitics.pl/RESULTS/3f0c2a52",
      "https://mypolitics.pl/Results/3f0c2a52/",
      "https://mypolitics.pl/%72esults/3f0c2a52",
      "https://mypolitics.pl//results/3f0c2a52",
    ])("hides the identifier of %s", (href) => {
      expect(toAnalyticsLocation(href)).not.toContain("3f0c2a52");
      expect(toAnalyticsLocation(href)).toMatch(/results\/:resultId$/i);
    });
  });

  describe("given the address of a session in the legacy app", () => {
    it.each([
      "/surveys/qt-2025/3f0c2a52",
      "/pl/surveys/qt-2025/3f0c2a52/?debug#top",
      "/Surveys//qt-2025//3f0c2a52",
      "/surveys/qt-2025%2F3f0c2a52",
      "/surveys/qt-2025/3f0c2a52/1",
    ])("hides the session of %s and keeps the quiz", (path) => {
      expect(toAnalyticsLocation(`https://mypolitics.pl${path}`)).toMatch(
        /^https:\/\/mypolitics\.pl(\/pl)?\/surveys\/qt-2025\/:sessionId$/,
      );
    });
  });

  describe("given the address a quiz is taken at", () => {
    it.each(["/surveys/qt-2025", "/surveys/qt-2025/", "/surveys/results"])(
      "keeps %s",
      (path) => {
        expect(toAnalyticsLocation(`https://mypolitics.pl${path}`)).toBe(
          `https://mypolitics.pl${path}`,
        );
      },
    );
  });

  describe("given a path with a malformed escape", () => {
    it("still hides the identifier", () => {
      expect(
        toAnalyticsLocation("https://mypolitics.pl/results/3f0c%E0%A4%A"),
      ).toBe("https://mypolitics.pl/results/:resultId");
    });
  });

  describe("given a page of a draft, an account or a quiz under review", () => {
    it.each([
      ["/editor/3f0c2a52?tab=results", "/editor/:draftId"],
      ["/editor/3f0c2a52/try", "/editor/:draftId/try"],
      ["/admin/accounts/3f0c2a52", "/admin/accounts/:accountId"],
      ["/admin/quizzes/3f0c2a52", "/admin/quizzes/:surveyId"],
    ])("hides the identifier of %s", (path, expected) => {
      expect(toAnalyticsLocation(`https://mypolitics.pl${path}`)).toBe(
        `https://mypolitics.pl${expected}`,
      );
    });

    it.each([
      "/Editor/3f0c2a52/",
      "/editor//3f0c2a52",
      "/%65ditor/3f0c2a52/try/",
      "/editor/new%2F3f0c2a52",
      "/ADMIN/accounts/3f0c2a52/",
      "/admin//quizzes/3f0c2a52",
    ])("hides it in another spelling, %s", (path) => {
      const location = toAnalyticsLocation(`https://mypolitics.pl${path}`);

      expect(location).not.toContain("3f0c2a52");
      expect(location).toMatch(/\/:(draftId|accountId|surveyId)/);
    });
  });

  describe("given a page of the editor or the panel with no identifier", () => {
    it.each([
      "/editor",
      "/editor/",
      "/editor/new",
      "/editor/new/",
      "/admin",
      "/admin/accounts",
      "/admin/quizzes",
    ])("keeps %s", (path) => {
      expect(toAnalyticsLocation(`https://mypolitics.pl${path}`)).toBe(
        `https://mypolitics.pl${path}`,
      );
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
