import { describe, expect, it } from "vitest";

import { getResultQuestions } from "@/utils/result-modules/getResultQuestions";
import { createSurveyCategory } from "@/utils/vitest/survey/createSurveyCategory";

import { SCENE_SOURCE } from "../sceneSource.fixtures";
import { getOrientationAnswers } from "./getOrientationAnswers";

const { survey, result } = SCENE_SOURCE;
const questions = getResultQuestions(survey, result.answers);

describe("getOrientationAnswers()", () => {
  describe("given an orientation some questions feed", () => {
    it("returns those questions, the ones that gave the most first", () => {
      expect(getOrientationAnswers(survey, questions, "Bywalec rynku")).toEqual(
        [
          {
            questionId: "market",
            thesis: "Warzywa kupuję na targu.",
            answer: "Zdecydowanie za",
            kind: "strongly-agree",
            points: 1,
            maximum: 1,
            best: "Zdecydowanie za",
          },
          {
            questionId: "friends",
            thesis: "Gdzie najczęściej spotykasz się ze znajomymi?",
            answer: "Na rynku",
            kind: "custom",
            points: 1,
            maximum: 1,
            best: "Na rynku",
          },
          {
            questionId: "district",
            thesis: "Każda dzielnica potrzebuje rynku.",
            answer: "Częściowo za",
            kind: "agree",
            points: 0.5,
            maximum: 1,
            best: "Zdecydowanie za",
          },
        ],
      );
    });
  });

  describe("given a question that was skipped", () => {
    it("returns it without an answer, with no points of what it could give", () => {
      expect(
        getOrientationAnswers(survey, questions, "Zawsze autem").find(
          ({ questionId }) => questionId === "two-cars",
        ),
      ).toEqual({
        questionId: "two-cars",
        thesis: "Rodzina potrzebuje dwóch aut.",
        answer: undefined,
        kind: undefined,
        points: 0,
        maximum: 1,
        best: "Zdecydowanie za",
      });
    });
  });

  describe("given a category the person put first", () => {
    it("counts its questions by its weight, as the result does", () => {
      const weighted = {
        ...survey,
        categories: [createSurveyCategory("streets", { weight: 4 })],
      };
      const inCategory = questions.map((done) =>
        done.question.id === "district"
          ? { ...done, question: { ...done.question, categoryId: "streets" } }
          : done,
      );
      const [first] = getOrientationAnswers(
        weighted,
        inCategory,
        "Bywalec rynku",
        ["streets"],
      );

      expect(first).toMatchObject({
        questionId: "district",
        points: 2,
        maximum: 4,
        best: "Zdecydowanie za",
      });
    });
  });

  describe("given an orientation no question feeds", () => {
    it("returns nothing", () => {
      expect(getOrientationAnswers(survey, questions, "nobody")).toEqual([]);
    });
  });
});
