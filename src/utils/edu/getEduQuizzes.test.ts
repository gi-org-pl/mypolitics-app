import { describe, expect, it } from "vitest";

import type { QuizCatalogueData } from "@/types/quiz-catalogue";

import { getEduQuizzes } from "./getEduQuizzes";

const DATA: QuizCatalogueData = {
  questionCount: 30,
  colors: ["#0092B8"],
  resultKinds: ["identity"],
  orientations: [],
};

const PROJECT_IDS = { history: "36aaa85d-e49e-4419-8d82-e0addd000001" };

describe("getEduQuizzes", () => {
  describe("given a group with a quiz whose data is read", () => {
    it("joins what the section knows to the quiz's own data", () => {
      const [quiz] = getEduQuizzes(
        "programme",
        {
          programme: [{ slug: "history", name: { id: "Historia" } }],
          partners: [],
        },
        { history: DATA },
        PROJECT_IDS,
      );

      expect(quiz).toMatchObject({
        slug: "history",
        questionCount: 30,
      });
    });
  });

  describe("given a quiz whose data is not read yet", () => {
    it("leaves it out", () => {
      expect(
        getEduQuizzes(
          "partners",
          {
            programme: [],
            partners: [{ slug: "history", name: { id: "Nowy" } }],
          },
          {},
          PROJECT_IDS,
        ),
      ).toEqual([]);
    });
  });

  describe("given a quiz this build cannot open", () => {
    it("leaves it out", () => {
      expect(
        getEduQuizzes(
          "programme",
          {
            programme: [{ slug: "history", name: { id: "Historia" } }],
            partners: [],
          },
          { history: DATA },
          {},
        ),
      ).toEqual([]);
    });
  });

  describe("given the section's own lists", () => {
    it("reads them by default", () => {
      expect(Array.isArray(getEduQuizzes("programme"))).toBe(true);
    });
  });
});
