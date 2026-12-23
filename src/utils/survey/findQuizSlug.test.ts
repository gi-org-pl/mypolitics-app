import { describe, expect, it } from "vitest";

import { QUIZ_PROJECT_IDS } from "@/constants/quiz";

import { findQuizSlug } from "./findQuizSlug";

describe("findQuizSlug()", () => {
  describe("given the slug of a quiz the app knows", () => {
    it("gives it back as the app writes it", () => {
      for (const slug of Object.keys(QUIZ_PROJECT_IDS)) {
        expect(findQuizSlug(slug)).toBe(slug);
      }
    });

    it("finds it in any letter case", () => {
      expect(findQuizSlug("QT-2025")).toBe("qt-2025");
      expect(findQuizSlug("PREZYDENCKI2025")).toBe("prezydencki2025");
    });
  });

  describe("given a slug the app does not know", () => {
    it.each([undefined, "", "wyborczy-2023"])(
      "gives nothing for %j",
      (slug) => {
        expect(findQuizSlug(slug)).toBeUndefined();
      },
    );
  });

  describe("given a map of fewer quizzes", () => {
    it("knows only the quizzes of that map", () => {
      const projectIds = { "qt-2025": "5ab50822-e95e-4c7c-a1d6-14aceb68f108" };

      expect(findQuizSlug("QT-2025", projectIds)).toBe("qt-2025");
      expect(findQuizSlug("prezydencki2025", projectIds)).toBeUndefined();
    });
  });
});
