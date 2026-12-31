import { describe, expect, it } from "vitest";

import type { Survey } from "@/types/survey";
import { renderHookWithI18n } from "@/utils/vitest/renderHookWithI18n";
import { createProbeSurvey } from "@/utils/vitest/survey/createProbeSurvey";

import { useQuizSizeFacts } from "./useQuizSizeFacts";

const getFacts = (survey: Survey) =>
  renderHookWithI18n(() => useQuizSizeFacts(survey)).result.current.map(
    ({ key, label }) => [key, label.replaceAll("\u00a0", " ")],
  );

describe("useQuizSizeFacts()", () => {
  describe("given a quiz with questions and a time", () => {
    it("returns both, in that order", () => {
      expect(getFacts(createProbeSurvey())).toEqual([
        ["questions", "3 pytania"],
        ["time", "ok. 1 min"],
      ]);
    });
  });

  describe("given a quiz with neither", () => {
    it("returns nothing", () => {
      expect(
        getFacts(
          createProbeSurvey({ questions: [], averageFinishTime: undefined }),
        ),
      ).toEqual([]);
    });
  });
});
