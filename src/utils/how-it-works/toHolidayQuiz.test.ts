import { i18n } from "@lingui/core";
import { describe, expect, it } from "vitest";

import { toHolidayQuiz } from "./toHolidayQuiz";

describe("toHolidayQuiz()", () => {
  const quiz = toHolidayQuiz(i18n);

  it("gives every question the four answers of the scale", () => {
    for (const { possibleAnswers } of quiz.questions) {
      expect(possibleAnswers.map(({ text, weight }) => [text, weight])).toEqual(
        [
          ["Zdecydowanie za", 2],
          ["Częściowo za", 1],
          ["Częściowo przeciw", 1],
          ["Zdecydowanie przeciw", 2],
        ],
      );
    }
  });

  it("counts an answer for its side and for the characters on that side", () => {
    const [trail] = quiz.questions;

    expect(
      trail.possibleAnswers.map(({ orientationIds }) => orientationIds),
    ).toEqual([
      ["mountains", "climber", "shepherd"],
      ["mountains", "climber", "shepherd"],
      ["sea", "sailor", "sunbather"],
      ["sea", "sailor", "sunbather"],
    ]);
  });

  it("names the topics, and lets both be marked as important", () => {
    expect(quiz.categories).toEqual([
      { id: "place", name: "Miejsce", weight: 1.5, isHidden: false },
      { id: "pace", name: "Tempo", weight: 1.5, isHidden: false },
    ]);
  });
});
