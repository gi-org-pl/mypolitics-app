import { describe, expect, it } from "vitest";

import { QUIZ_PROJECT_IDS } from "@/constants/survey";

import { getProjectId } from "./getProjectId";
import { getQuizSlug } from "./getQuizSlug";

describe("getQuizSlug()", () => {
  describe("given the project of a quiz the app has an address for", () => {
    it("returns its slug", () => {
      expect(getQuizSlug(QUIZ_PROJECT_IDS.mypolitics)).toBe("mypolitics");
      expect(getQuizSlug(QUIZ_PROJECT_IDS.prezydencki2025)).toBe(
        "prezydencki2025",
      );
    });

    it("matches the project whatever its letter case", () => {
      expect(getQuizSlug(QUIZ_PROJECT_IDS.mypolitics.toUpperCase())).toBe(
        "mypolitics",
      );
    });

    it("is the way back of getProjectId()", () => {
      for (const slug of Object.keys(QUIZ_PROJECT_IDS)) {
        expect(getProjectId(getQuizSlug(getProjectId(slug)))).toBe(
          getProjectId(slug),
        );
      }
    });
  });

  describe("given another project, or none", () => {
    it("returns nothing", () => {
      expect(getQuizSlug("another-project")).toBeUndefined();
      expect(getQuizSlug(undefined)).toBeUndefined();
    });
  });
});
