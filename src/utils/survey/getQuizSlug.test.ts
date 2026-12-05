import { describe, expect, it } from "vitest";

import { QUIZ_PROJECT_IDS } from "@/constants/survey";

import { getQuizSlug } from "./getQuizSlug";

describe("getQuizSlug()", () => {
  describe("given the project of a quiz of the map", () => {
    it("returns the slug of every project of the map", () => {
      for (const [slug, projectId] of Object.entries(QUIZ_PROJECT_IDS)) {
        expect(getQuizSlug(projectId)).toBe(slug);
      }
    });

    it("matches an identifier whatever its letter case", () => {
      expect(getQuizSlug("5AB50822-E95E-4C7C-A1D6-14ACEB68F108")).toBe(
        "mypolitics",
      );
    });
  });

  describe("given anything else", () => {
    it.each([
      ["an unknown project", "044a0a2b-8fce-4308-927e-7f4a4c29be84"],
      ["a slug", "mypolitics"],
      ["an empty identifier", ""],
      ["no identifier", undefined],
    ])("returns undefined for %s", (_, projectId) => {
      expect(getQuizSlug(projectId)).toBeUndefined();
    });
  });
});
