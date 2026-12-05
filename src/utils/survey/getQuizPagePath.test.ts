import { describe, expect, it } from "vitest";

import { getQuizPagePath } from "./getQuizPagePath";

describe("getQuizPagePath()", () => {
  describe("given a quiz the app has a page for", () => {
    it("gives the address of its page, with the slug as the app writes it", () => {
      expect(getQuizPagePath("mypolitics")).toBe("/quizzes/mypolitics");
      expect(getQuizPagePath("Prezydencki2025")).toBe(
        "/quizzes/prezydencki2025",
      );
    });
  });

  describe("given a quiz the app has no page for yet", () => {
    it("gives nothing", () => {
      expect(getQuizPagePath("wyborczy-2023")).toBeUndefined();
    });
  });
});
