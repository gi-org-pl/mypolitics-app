import { describe, expect, it } from "vitest";

import type { QuizCatalogueData } from "@/types/quiz-catalogue";

import { getEduQuizzes } from "./getEduQuizzes";

const DATA: QuizCatalogueData = {
  questionCount: 30,
  colors: ["#0092B8"],
  resultKinds: ["identity"],
  orientations: [],
};

describe("getEduQuizzes", () => {
  describe("given a group with a quiz whose data is read", () => {
    it("joins what the section knows to the quiz's own data", () => {
      const [quiz] = getEduQuizzes(
        "programme",
        {
          programme: [{ slug: "historia", name: { id: "Historia" } }],
          partners: [],
        },
        { historia: DATA },
      );

      expect(quiz).toMatchObject({
        slug: "historia",
        questionCount: 30,
        category: "social",
      });
    });
  });

  describe("given a quiz whose data is not read yet", () => {
    it("leaves it out", () => {
      expect(
        getEduQuizzes(
          "partners",
          { programme: [], partners: [{ slug: "nowy", name: { id: "Nowy" } }] },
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
