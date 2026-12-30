import { describe, expect, it } from "vitest";

import { getPreparedQuizEntries } from "@/utils/vitest/getPreparedQuizEntries.fixtures";

import { createAdminQuiz } from "../createAdminQuiz.fixtures";
import { groupAdminQuizzes } from "./groupAdminQuizzes";

const [CARD] = getPreparedQuizEntries();
const cardOf = (takers?: number) => ({ ...CARD, projectId: "p", takers });

describe("groupAdminQuizzes()", () => {
  describe("given versions of one project and another quiz", () => {
    it("is two projects, the versions newest first and the solves counted once", () => {
      const [project, other] = groupAdminQuizzes([
        createAdminQuiz({
          id: "old",
          status: "PUBLISHED",
          createdAt: "2026-01-01T10:00:00.000Z",
          card: cardOf(300),
        }),
        createAdminQuiz({ id: "other" }),
        createAdminQuiz({
          id: "new",
          previousVersionId: "old",
          slugs: [],
          createdAt: "2026-12-01T10:00:00.000Z",
          card: cardOf(300),
        }),
      ]);

      expect(project).toMatchObject({
        key: "p",
        liveId: "old",
        hasNewVersion: true,
        takers: 300,
      });
      expect(project.versions.map(({ id }) => id)).toEqual(["new", "old"]);
      expect(project.versions[0].takenOverSlugs).toEqual(["budzet"]);
      expect(other).toMatchObject({ key: "other", hasNewVersion: false });
      expect(other.liveId).toBeUndefined();
      expect(other.takers).toBeUndefined();
    });
  });
});
