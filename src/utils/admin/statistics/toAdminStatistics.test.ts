import { describe, expect, it } from "vitest";

import type { SurveyType } from "@/types/admin";
import type { AdminQuizProject } from "@/types/admin-quizzes";
import { createAdminQuiz } from "@/utils/admin/quiz-list/createAdminQuiz.fixtures";

import { toAdminStatistics } from "./toAdminStatistics";

const toProject = (
  key: string,
  type: SurveyType,
  takers?: number,
): AdminQuizProject => ({
  key,
  versions: [createAdminQuiz({ id: key, type })],
  hasNewVersion: false,
  takers,
});

const PROJECTS = [
  toProject("ours", "OFFICIAL", 500),
  toProject("theirs", "COMMUNITY", 40),
  toProject("unsolved", "COMMUNITY"),
];

// The community quiz was an official one on the first of the days.
const REPORT = {
  to: "2026-12-30T10:00:00.000Z",
  series: [
    { projectId: "ours", type: "OFFICIAL" as const, counts: [10, 20] },
    { projectId: "theirs", type: "OFFICIAL" as const, counts: [3, 0] },
    { projectId: "theirs", type: "COMMUNITY" as const, counts: [0, 4] },
    { type: "COMMUNITY" as const, counts: [0, 1] },
  ],
};

describe("toAdminStatistics()", () => {
  describe("given which project is which quiz", () => {
    const quizzes = { projects: PROJECTS, hasCards: true };

    it("has the solves of every quiz", () => {
      const { counts, daily, ranking } = toAdminStatistics(
        REPORT,
        quizzes,
        "all",
      );

      expect(counts).toEqual({ total: 540, month: 38, week: 38, day: 25 });
      expect(daily.to).toBe(REPORT.to);
      expect(daily.counts).toHaveLength(90);
      expect(daily.counts.slice(-3)).toEqual([0, 13, 25]);
      expect(ranking.map(({ project }) => project.key)).toEqual([
        "ours",
        "theirs",
      ]);
    });

    it("narrows all of it to the type a quiz has now", () => {
      const { counts, ranking } = toAdminStatistics(
        REPORT,
        quizzes,
        "COMMUNITY",
      );

      expect(counts).toEqual({ total: 40, month: 8, week: 8, day: 5 });
      expect(ranking.map(({ solves }) => solves)).toEqual([7]);
    });
  });

  describe("given a reviewer, whom the API does not tell it", () => {
    it("has the last days only, by the type they are counted under", () => {
      const { counts, ranking } = toAdminStatistics(
        REPORT,
        { projects: PROJECTS, hasCards: false },
        "OFFICIAL",
      );

      expect(counts).toEqual({
        total: undefined,
        month: 33,
        week: 33,
        day: 20,
      });
      expect(ranking).toEqual([]);
    });
  });
});
