import { describe, expect, it } from "vitest";

import { createAdminQuiz } from "../createAdminQuiz.fixtures";
import { groupAdminQuizzes } from "./groupAdminQuizzes";
import { listProjectRepresentatives } from "./listProjectRepresentatives";

const representativesOf = (
  ...versions: Parameters<typeof createAdminQuiz>[0][]
) =>
  listProjectRepresentatives(
    groupAdminQuizzes(versions.map(createAdminQuiz))[0],
  ).map(({ id }) => id);

describe("listProjectRepresentatives()", () => {
  describe("given versions a newer one replaced", () => {
    it("leaves them out", () => {
      expect(
        representativesOf(
          { id: "a", status: "NEWER_VERSION_PUBLISHED" },
          { id: "b", status: "PUBLISHED", previousVersionId: "a" },
          { id: "c", status: "PUBLISHED", previousVersionId: "b" },
          { id: "d", status: "DRAFT", previousVersionId: "c" },
        ),
      ).toEqual(["c", "d"]);
    });
  });

  describe("given a replaced version alone", () => {
    it("keeps it", () => {
      expect(
        representativesOf({ id: "a", status: "NEWER_VERSION_PUBLISHED" }),
      ).toEqual(["a"]);
    });
  });
});
