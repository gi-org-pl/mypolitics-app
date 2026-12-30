import { describe, expect, it } from "vitest";

import type { QuizListEntry } from "@/types/quiz-catalogue";
import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";

import { keepQuizDetails } from "./keepQuizDetails";

const known: QuizListEntry = {
  ...createCatalogueQuiz({
    name: "Old name",
    takers: 10,
    minutes: 7,
    publishedAt: "2026-12-01T10:00:00.000Z",
  }),
  surveyId: "a",
  hasDetails: true,
};
const listed: QuizListEntry = {
  ...known,
  name: "New name",
  takers: 25,
  specialTags: ["listing", "hero"],
  minutes: undefined,
  publishedAt: undefined,
  colors: [],
  resultKinds: [],
  orientations: [],
  hasDetails: false,
};

describe("keepQuizDetails()", () => {
  describe("given a quiz that was read before", () => {
    it("takes what the list says from the list and the rest from before", () => {
      expect(keepQuizDetails(listed, known)).toEqual({
        ...known,
        name: "New name",
        takers: 25,
        specialTags: ["listing", "hero"],
      });
    });
  });

  describe("given a known quiz with a logo", () => {
    it("keeps the logo", () => {
      expect(
        keepQuizDetails(listed, {
          ...known,
          logoUrl: "https://assets.mypolitics.pl/assets/library/a.12345678.svg",
        }).logoUrl,
      ).toBe("https://assets.mypolitics.pl/assets/library/a.12345678.svg");
    });
  });

  describe("given details without a time or a day", () => {
    it("leaves those out", () => {
      const untimed: QuizListEntry = {
        ...createCatalogueQuiz({ minutes: undefined }),
        surveyId: "a",
        hasDetails: true,
      };
      const kept = keepQuizDetails({ ...untimed, hasDetails: false }, untimed);

      expect(kept.hasDetails).toBe(true);
      expect(kept.minutes).toBeUndefined();
      expect(kept.publishedAt).toBeUndefined();
    });
  });
});
