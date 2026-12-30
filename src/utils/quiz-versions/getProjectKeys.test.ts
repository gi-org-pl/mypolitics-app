import { describe, expect, it } from "vitest";

import type { QuizListEntry } from "@/types/quiz-catalogue";
import { getPreparedQuizEntries } from "@/utils/vitest/getPreparedQuizEntries.fixtures";

import { getProjectKeys } from "./getProjectKeys";

const cardOf = (projectId: string): QuizListEntry => ({
  ...getPreparedQuizEntries()[0],
  projectId,
});

describe("getProjectKeys()", () => {
  describe("given cards that name the project", () => {
    it("takes it, for a version newer than the cards too", () => {
      const keys = getProjectKeys([
        { id: "c", previousVersionId: "b" },
        { id: "b", card: cardOf("p1") },
        { id: "a", card: cardOf("p1") },
      ]);

      expect([...keys.values()]).toEqual(["p1", "p1", "p1"]);
    });
  });

  describe("given no cards", () => {
    it("follows the versions back to the first one", () => {
      const keys = getProjectKeys([
        { id: "c", previousVersionId: "b" },
        { id: "b", previousVersionId: "a" },
        { id: "a" },
        { id: "other" },
        { id: "orphan", previousVersionId: "gone" },
      ]);

      expect(Object.fromEntries(keys)).toEqual({
        a: "a",
        b: "a",
        c: "a",
        other: "other",
        orphan: "orphan",
      });
    });

    it("does not run in circles", () => {
      const keys = getProjectKeys([
        { id: "a", previousVersionId: "b" },
        { id: "b", previousVersionId: "a" },
      ]);

      expect(keys.size).toBe(2);
    });
  });
});
