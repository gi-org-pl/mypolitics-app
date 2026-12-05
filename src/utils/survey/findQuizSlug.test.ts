import { describe, expect, it } from "vitest";

import { QUIZ_PROJECT_IDS } from "@/constants/survey";

import { findQuizSlug } from "./findQuizSlug";

describe("findQuizSlug()", () => {
  describe("given the slug of a quiz the app knows", () => {
    it("gives it back as the app writes it", () => {
      for (const slug of Object.keys(QUIZ_PROJECT_IDS)) {
        expect(findQuizSlug(slug)).toBe(slug);
      }
    });

    it("finds it in any letter case", () => {
      expect(findQuizSlug("MyPolitics")).toBe("mypolitics");
      expect(findQuizSlug("PREZYDENCKI2025")).toBe("prezydencki2025");
    });
  });

  describe("given a slug the app does not know", () => {
    it.each([
      undefined,
      "",
      "wyborczy-2023",
    ])("gives nothing for %j", (slug) => {
      expect(findQuizSlug(slug)).toBeUndefined();
    });
  });
});
