import { describe, expect, it } from "vitest";

import type { SurveyAnswerKind } from "@/types/survey";

import { getSwipeAnswers } from "./getSwipeAnswers";

const createQuestion = (
  answers: readonly (readonly [text: string, step?: SurveyAnswerKind])[],
) => ({
  possibleAnswers: answers.map(([text, step], index) => ({
    id: `a${index + 1}`,
    text,
    step,
    weight: 1,
    orientationIds: [],
  })),
});

describe("getSwipeAnswers()", () => {
  it("gives every side the answer with its icon, whatever order they come in", () => {
    const question = createQuestion([
      ["Przeciw", "disagree"],
      ["Zdecydowanie przeciw", "strongly-disagree"],
      ["Za", "agree"],
      ["Zdecydowanie za", "strongly-agree"],
    ]);

    expect(getSwipeAnswers(question)).toEqual({
      right: "a3",
      left: "a1",
      up: "a4",
      down: "a2",
    });
  });

  it("goes by the icons when the texts are the quiz's own or say otherwise", () => {
    const question = createQuestion([
      ["Uwielbiam", "strongly-agree"],
      ["Przeciw", "agree"],
      ["Za", "disagree"],
      ["Nie znoszę", "strongly-disagree"],
    ]);

    expect(getSwipeAnswers(question)).toEqual({
      right: "a2",
      left: "a3",
      up: "a1",
      down: "a4",
    });
  });

  it.each([
    [
      "the texts are the scale but no icon is chosen",
      [["Zdecydowanie za"], ["Za"], ["Przeciw"], ["Zdecydowanie przeciw"]],
    ],
    [
      "one answer has no icon",
      [
        ["Zdecydowanie za", "strongly-agree"],
        ["Za", "agree"],
        ["Przeciw", "disagree"],
        ["Zdecydowanie przeciw"],
      ],
    ],
    [
      "an icon is there twice",
      [
        ["Zdecydowanie za", "agree"],
        ["Za", "agree"],
        ["Przeciw", "disagree"],
        ["Zdecydowanie przeciw", "strongly-disagree"],
      ],
    ],
    [
      "there is one answer more",
      [
        ["Zdecydowanie za", "strongly-agree"],
        ["Za", "agree"],
        ["Przeciw", "disagree"],
        ["Zdecydowanie przeciw", "strongly-disagree"],
        ["Nie mam zdania"],
      ],
    ],
    [
      "a step is missing",
      [
        ["Za", "agree"],
        ["Przeciw", "disagree"],
      ],
    ],
  ] as const)("is absent when %s", (_, answers) => {
    expect(getSwipeAnswers(createQuestion(answers))).toBeUndefined();
  });
});
