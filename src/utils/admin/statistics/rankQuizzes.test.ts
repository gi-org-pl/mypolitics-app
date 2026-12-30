import { describe, expect, it } from "vitest";

import type { AdminQuizProject } from "@/types/admin-quizzes";
import { createAdminQuiz } from "@/utils/admin/quiz-list/createAdminQuiz.fixtures";

import { rankQuizzes } from "./rankQuizzes";

const toProject = (key: string): AdminQuizProject => ({
  key,
  versions: [
    createAdminQuiz({ id: `${key}-new` }),
    createAdminQuiz({ id: key }),
  ],
  liveId: key,
  hasNewVersion: true,
});

describe("rankQuizzes()", () => {
  it("puts the most solved first, a project once with all of its solves", () => {
    const ranking = rankQuizzes(
      [
        { projectId: "a", type: "OFFICIAL", counts: [3, 3] },
        { projectId: "b", type: "COMMUNITY", counts: [2, 2] },
        { projectId: "b", type: "OFFICIAL", counts: [1, 4] },
      ],
      [toProject("a"), toProject("b")],
    );

    expect(ranking.map(({ front, solves }) => [front.id, solves])).toEqual([
      ["b", 9],
      ["a", 6],
    ]);
  });

  it("leaves out a quiz nobody solved and one the panel does not list", () => {
    expect(
      rankQuizzes(
        [
          { projectId: "a", counts: [0, 0] },
          { projectId: "gone", counts: [5] },
          { counts: [5] },
        ],
        [toProject("a"), toProject("b")],
      ),
    ).toEqual([]);
  });

  it("is the first ten", () => {
    const keys = Array.from({ length: 12 }, (_, index) => `p${index}`);

    expect(
      rankQuizzes(
        keys.map((projectId, index) => ({ projectId, counts: [index + 1] })),
        keys.map(toProject),
      ).map(({ solves }) => solves),
    ).toEqual([12, 11, 10, 9, 8, 7, 6, 5, 4, 3]);
  });
});
