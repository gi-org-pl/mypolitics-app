import { describe, expect, it } from "vitest";

import { getAppQuizPage } from "./getAppQuizPage";

describe("getAppQuizPage()", () => {
  describe("given a quiz the app has a head for, in any letter case", () => {
    it.each(["prezydencki2025", "PREZYDENCKI2025"])(
      "gives the texts of its page for %j",
      (slug) => {
        expect(getAppQuizPage(slug)).toEqual({
          slug: "prezydencki2025",
          name: "Quiz Prezydencki 2025",
          description: expect.stringMatching(/^Sprawdź, który kandydat /),
        });
      },
    );
  });

  describe("given any other quiz", () => {
    it.each(["wyborczy-2023", "", undefined])(
      "gives nothing for %j",
      (slug) => {
        expect(getAppQuizPage(slug)).toBeUndefined();
      },
    );
  });
});
