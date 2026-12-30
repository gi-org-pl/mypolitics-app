import { describe, expect, it } from "vitest";

import { DEFAULT_ADMIN_QUIZ_FILTERS } from "@/constants/admin-quizzes";
import type { AdminQuizFilters } from "@/types/admin-quizzes";

import { createAdminQuiz } from "./createAdminQuiz.fixtures";
import { listAdminQuizRows } from "./listAdminQuizRows";
import { groupAdminQuizzes } from "./quiz-project/groupAdminQuizzes";

const PROJECTS = groupAdminQuizzes([
  createAdminQuiz({ id: "first", status: "NEWER_VERSION_PUBLISHED" }),
  createAdminQuiz({
    id: "live",
    status: "PUBLISHED",
    topics: ["history"],
    previousVersionId: "first",
  }),
  createAdminQuiz({ id: "waiting", previousVersionId: "live" }),
  createAdminQuiz({ id: "draft", status: "DRAFT", previousVersionId: "live" }),
]);

const frontOf = (change: Partial<AdminQuizFilters>) =>
  listAdminQuizRows(PROJECTS, {
    ...DEFAULT_ADMIN_QUIZ_FILTERS,
    ...change,
  }).map(({ front }) => front.id);

describe("listAdminQuizRows()", () => {
  describe("given a project with versions in several statuses", () => {
    it.each<[Partial<AdminQuizFilters>, string[]]>([
      [{ tab: "in-review" }, ["waiting"]],
      [{ tab: "approved" }, ["live"]],
      [{ tab: "draft" }, ["draft"]],
      [{ tab: "closed" }, []],
      [{ tab: "all" }, ["live"]],
      [{ tab: "all", topics: ["politics"] }, ["waiting"]],
      [{ tab: "in-review", topics: ["history"] }, []],
    ])("is one row at most, for the version that meets %o", (change, front) => {
      expect(frontOf(change)).toEqual(front);
    });
  });
});
