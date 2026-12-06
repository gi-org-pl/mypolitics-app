import { describe, expect, it } from "vitest";

import { Agreement, DifferenceFilter } from "@/types/comparison";
import { createSurveyQuestion } from "@/utils/vitest/survey/createSurveyQuestion";

import type { ListedQuestion } from "../ComparisonQuestions.types";
import { filterComparedQuestions } from "./filterComparedQuestions";

const toListed = (
  id: string,
  text: string,
  distance?: number,
): ListedQuestion => ({
  question: createSurveyQuestion(id, ["Za", "Przeciw"], { text }),
  otherAnswers: [],
  agreement: distance === 0 ? Agreement.Agree : Agreement.Disagree,
  distance,
  answers: [],
});

const questions = [
  toListed("a", "Podatki", 1),
  toListed("b", "Mieszkania", 3),
  toListed("c", "Szkoły", 0),
  toListed("d", "Mieszkania komunalne"),
];

const ids = (listed: ListedQuestion[]) =>
  listed.map(({ question }) => question.id);

describe("filterComparedQuestions()", () => {
  describe("given every question", () => {
    it("lists them furthest apart first, those that cannot be compared last", () => {
      expect(
        ids(filterComparedQuestions(questions, "", DifferenceFilter.All)),
      ).toEqual(["b", "a", "c", "d"]);
    });
  });

  describe("given a filter", () => {
    it("lists the differences, or the agreements", () => {
      expect(
        ids(
          filterComparedQuestions(questions, "", DifferenceFilter.Difference),
        ),
      ).toEqual(["b", "a"]);
      expect(
        ids(filterComparedQuestions(questions, "", DifferenceFilter.Agreement)),
      ).toEqual(["c"]);
    });
  });

  describe("given a search", () => {
    it("lists the questions whose text contains it, ignoring case", () => {
      expect(
        ids(
          filterComparedQuestions(questions, "mieszka", DifferenceFilter.All),
        ),
      ).toEqual(["b", "d"]);
    });
  });
});
