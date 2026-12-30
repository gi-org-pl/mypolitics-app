import { describe, expect, it } from "vitest";

import { DEFAULT_ADMIN_QUIZ_FILTERS } from "@/constants/admin-quizzes";

import { countAdminQuizzes } from "./countAdminQuizzes";
import { createAdminQuiz } from "./createAdminQuiz.fixtures";
import { groupAdminQuizzes } from "./quiz-project/groupAdminQuizzes";

const PROJECTS = groupAdminQuizzes([
  createAdminQuiz({ id: "a", topics: ["politics"], slugs: [] }),
  createAdminQuiz({ id: "b", topics: ["history"], type: "OFFICIAL" }),
  createAdminQuiz({ id: "live", status: "PUBLISHED" }),
  createAdminQuiz({ id: "newer", previousVersionId: "live" }),
]);

describe("countAdminQuizzes()", () => {
  describe("given nothing chosen", () => {
    it("counts projects, not versions", () => {
      const counts = countAdminQuizzes(PROJECTS, DEFAULT_ADMIN_QUIZ_FILTERS);

      expect(counts.tabs).toEqual({
        "in-review": 3,
        approved: 1,
        draft: 0,
        closed: 0,
        all: 3,
      });
      expect(counts.topics).toMatchObject({ politics: 2, history: 1 });
      expect(counts.types).toEqual({ OFFICIAL: 1, COMMUNITY: 2 });
      expect(counts.gaps).toEqual({ address: 1, topic: 0 });
    });
  });

  describe("given a topic chosen", () => {
    it("narrows the tabs and the other groups, not the topics", () => {
      const counts = countAdminQuizzes(PROJECTS, {
        ...DEFAULT_ADMIN_QUIZ_FILTERS,
        topics: ["history"],
      });

      expect(counts.tabs["in-review"]).toBe(1);
      expect(counts.topics).toMatchObject({ politics: 2, history: 1 });
      expect(counts.types).toEqual({ OFFICIAL: 1, COMMUNITY: 0 });
    });
  });
});
