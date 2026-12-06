import { describe, expect, it } from "vitest";

import { createSurveyQuestion } from "@/utils/vitest/survey/createSurveyQuestion";

import { toPersonAnswers } from "./toPersonAnswers";

const question = createSurveyQuestion("q1", ["Za", "Przeciw", "Nie wiem"]);
const [agree, disagree, unsure] = question.possibleAnswers;

describe("toPersonAnswers()", () => {
  it("gives each person the answers they chose, in the order of the people", () => {
    expect(
      toPersonAnswers(
        {
          question,
          answers: [
            { answer: agree, people: [0, 2] },
            { answer: disagree, people: [1] },
            { answer: unsure, people: [2] },
          ],
          spread: 3,
        },
        4,
      ),
    ).toEqual([[agree], [disagree], [agree, unsure], []]);
  });
});
