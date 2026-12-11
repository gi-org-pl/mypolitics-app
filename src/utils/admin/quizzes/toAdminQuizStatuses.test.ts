import { describe, expect, it } from "vitest";

import type { AdminQuizFilter, SurveyReviewStatus } from "@/types/admin";

import { toAdminQuizStatuses } from "./toAdminQuizStatuses";

describe("toAdminQuizStatuses()", () => {
  describe("given a filter of the panel", () => {
    it.each<[AdminQuizFilter, SurveyReviewStatus[]]>([
      ["in-review", ["READY_FOR_REVIEW"]],
      ["approved", ["PUBLISHED"]],
      ["draft", ["DRAFT", "BACK_FOR_FIXES"]],
      ["closed", ["REJECTED", "REMOVED", "NEWER_VERSION_PUBLISHED"]],
      [
        "all",
        [
          "READY_FOR_REVIEW",
          "PUBLISHED",
          "DRAFT",
          "BACK_FOR_FIXES",
          "REJECTED",
          "REMOVED",
          "NEWER_VERSION_PUBLISHED",
        ],
      ],
    ])("%s lets %j through", (filter, statuses) => {
      expect(toAdminQuizStatuses(filter)).toEqual(statuses);
    });
  });

  describe("given a filter the panel does not have", () => {
    it("lets nothing through", () => {
      expect(toAdminQuizStatuses("other" as AdminQuizFilter)).toEqual([]);
    });
  });
});
