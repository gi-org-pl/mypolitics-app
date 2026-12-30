import { i18n } from "@lingui/core";
import { describe, expect, it } from "vitest";

import { SURVEY_TYPE_OPTIONS } from "@/constants/admin-quizzes";

import { toAdminQuizFilterOptions } from "./toAdminQuizFilterOptions";

const getOptions = (counts?: { OFFICIAL?: number }) =>
  toAdminQuizFilterOptions(SURVEY_TYPE_OPTIONS, ["OFFICIAL"], counts, i18n).map(
    ({ count, isChosen }) => [count, isChosen],
  );

describe("toAdminQuizFilterOptions()", () => {
  describe("given the counts of a list", () => {
    it("marks what is chosen and counts none of what the list lacks", () => {
      expect(getOptions({ OFFICIAL: 4 })).toEqual([
        [4, true],
        [0, false],
      ]);
    });
  });

  describe("given no counts yet", () => {
    it("gives none", () => {
      expect(getOptions()).toEqual([
        [undefined, true],
        [undefined, false],
      ]);
    });
  });
});
