import { describe, expect, it } from "vitest";

import { createAdminQuiz } from "../createAdminQuiz.fixtures";
import { findLiveQuizId } from "./findLiveQuizId";

describe("findLiveQuizId()", () => {
  describe("given several published versions", () => {
    it("is the one no published version was made from", () => {
      expect(
        findLiveQuizId([
          createAdminQuiz({
            id: "c",
            status: "READY_FOR_REVIEW",
            previousVersionId: "b",
          }),
          createAdminQuiz({ id: "a", status: "PUBLISHED" }),
          createAdminQuiz({
            id: "b",
            status: "PUBLISHED",
            previousVersionId: "a",
          }),
        ]),
      ).toBe("b");
    });
  });

  describe("given none published", () => {
    it("is none", () => {
      expect(findLiveQuizId([createAdminQuiz({ status: "DRAFT" })])).toBe(
        undefined,
      );
    });
  });
});
