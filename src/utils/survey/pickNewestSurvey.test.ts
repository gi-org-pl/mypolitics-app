import { describe, expect, it } from "vitest";

import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { pickNewestSurvey } from "./pickNewestSurvey";

const OLDER = createSurvey({ id: "c", createdAt: "2026-01-01T10:00:00.000Z" });
const NEWER = createSurvey({ id: "d", createdAt: "2026-02-01T10:00:00.000Z" });

describe("pickNewestSurvey()", () => {
  describe("given quizzes made on different days", () => {
    it("is the one made last, wherever it stands", () => {
      expect(pickNewestSurvey([OLDER, NEWER])).toBe(NEWER);
      expect(pickNewestSurvey([NEWER, OLDER])).toBe(NEWER);
    });
  });

  describe("given two made at the same moment", () => {
    it("is the same one in any order", () => {
      const twin = createSurvey({ ...NEWER, id: "a" });

      expect(pickNewestSurvey([NEWER, twin])).toBe(twin);
      expect(pickNewestSurvey([twin, NEWER])).toBe(twin);
    });
  });

  describe("given a quiz without a readable day", () => {
    it.each([undefined, "yesterday"])(
      "counts %s as the oldest",
      (createdAt) => {
        const undated = createSurvey({ id: "a", createdAt });

        expect(pickNewestSurvey([undated, OLDER])).toBe(OLDER);
      },
    );
  });

  describe("given no quiz", () => {
    it("is nothing", () => {
      expect(pickNewestSurvey([])).toBeUndefined();
    });
  });
});
