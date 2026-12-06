import { describe, expect, it } from "vitest";

import type { Survey } from "@/types/survey";

import { toQuizCatalogueData } from "./toQuizCatalogueData";

const survey: Survey = {
  id: "s",
  isOfficial: true,
  supportedLanguages: ["pl"],
  orientations: [
    { id: "a", type: "party", name: "A", color: "#ff0000" },
    { id: "b", type: "identity", name: "B", color: "#00b3db" },
    { id: "c", type: "party", name: "C", color: "#ff0000" },
  ],
  categories: [],
  axes: [],
  questions: [
    { id: "q1", text: "?", answerType: "other", possibleAnswers: [] },
    { id: "q2", text: "?", answerType: "other", possibleAnswers: [] },
  ],
  resultModules: [],
};

describe("toQuizCatalogueData()", () => {
  describe("given a quiz with its time, takers and publication date", () => {
    it("keeps the counts, colours, kinds and the identities to draw", () => {
      expect(
        toQuizCatalogueData(
          { ...survey, averageFinishTime: 15, totalSolvedSurveys: 398_000 },
          { publishedAt: "2025-04-28T19:12:01.889Z" },
        ),
      ).toEqual({
        questionCount: 2,
        minutes: 15,
        takers: 398_000,
        publishedAt: "2025-04-28T19:12:01.889Z",
        colors: ["#FF0000", "#00B3DB"],
        resultKinds: ["identity", "party"],
        orientations: [{ name: "B", color: "#00b3db" }],
      });
    });
  });

  describe("given a quiz without time, takers or date", () => {
    it("leaves those facts out", () => {
      const data = toQuizCatalogueData(survey);

      expect(data).not.toHaveProperty("minutes");
      expect(data).not.toHaveProperty("takers");
      expect(data).not.toHaveProperty("publishedAt");
    });
  });

  describe("given the type of orientation its card draws", () => {
    it("draws those", () => {
      expect(
        toQuizCatalogueData(survey, { orientationType: "party" }).orientations,
      ).toEqual([
        { name: "A", color: "#ff0000" },
        { name: "C", color: "#ff0000" },
      ]);
    });
  });
});
