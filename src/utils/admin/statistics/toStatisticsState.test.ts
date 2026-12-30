import { describe, expect, it } from "vitest";

import type { AdminQuizProjectsOutcome } from "@/types/admin-quizzes";

import { toStatisticsState } from "./toStatisticsState";

const READ = {
  kind: "read",
  report: { to: "2026-12-30T10:00:00.000Z", series: [] },
} as const;
const LISTED: AdminQuizProjectsOutcome = {
  kind: "listed",
  projects: [],
  hasCards: true,
};

describe("toStatisticsState()", () => {
  it("loads until both readings are there", () => {
    expect(toStatisticsState(READ, undefined, "all").kind).toBe("loading");
    expect(toStatisticsState(undefined, LISTED, "all").kind).toBe("loading");
  });

  it("fails when either of them does", () => {
    expect(toStatisticsState({ kind: "failed" }, LISTED, "all").kind).toBe(
      "failed",
    );
    expect(toStatisticsState(READ, { kind: "failed" }, "all").kind).toBe(
      "failed",
    );
  });

  it("is ready with the statistics", () => {
    expect(toStatisticsState(READ, LISTED, "all")).toMatchObject({
      kind: "ready",
      statistics: { counts: { total: 0, month: 0 }, ranking: [] },
    });
  });
});
