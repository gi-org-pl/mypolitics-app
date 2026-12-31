import { describe, expect, it } from "vitest";

import type { SurveyAnswerKind } from "@/types/survey";

import { getScaleSteps } from "./getScaleSteps";

type Answer = readonly [text: string, step?: SurveyAnswerKind];

const readSteps = (answers: readonly Answer[]) => {
  const steps = getScaleSteps({
    possibleAnswers: answers.map(([text, step]) => ({
      id: text,
      text,
      step,
      weight: 1,
      orientationIds: [],
    })),
  });

  return steps && Object.fromEntries(steps);
};

describe("getScaleSteps()", () => {
  it.each([
    ["Zdecydowanie za", "Za", "Przeciw", "Zdecydowanie przeciw"],
    [
      "Zdecydowanie za",
      "Częściowo za",
      "Częściowo przeciw",
      "Zdecydowanie przeciw",
    ],
    ["Zdecydowanie za", "Raczej za", "Raczej przeciw", "Zdecydowanie przeciw"],
    [
      "Zdecydowanie się zgadzam",
      "Raczej się zgadzam",
      "Raczej się nie zgadzam",
      "Zdecydowanie się nie zgadzam",
    ],
    [
      " ZDECYDOWANIE zgadzam się ",
      "Zgadzam się",
      "Nie zgadzam się",
      "Zdecydowanie nie zgadzam się",
    ],
    ["Strongly agree", "Agree", "Disagree", "Strongly disagree"],
  ])("reads the steps of %s / %s / %s / %s in any order", (...texts) => {
    const [firmYes, mildYes, mildNo, firmNo] = texts;

    expect(readSteps([[mildNo], [firmYes], [firmNo], [mildYes]])).toEqual({
      [firmYes]: "strongly-agree",
      [mildYes]: "agree",
      [mildNo]: "disagree",
      [firmNo]: "strongly-disagree",
    });
  });

  it("goes by the icons alone when any is chosen", () => {
    expect(
      readSteps([
        ["Uwielbiam", "strongly-agree"],
        ["Przeciw", "agree"],
        ["Za", "disagree"],
        ["Nie znoszę", "strongly-disagree"],
        ["Zdecydowanie za"],
      ]),
    ).toEqual({
      Uwielbiam: "strongly-agree",
      Przeciw: "agree",
      Za: "disagree",
      "Nie znoszę": "strongly-disagree",
    });
  });

  it.each<[string, Answer[]]>([
    [
      "one answer has no icon, though its text is a step",
      [
        ["Zdecydowanie za", "strongly-agree"],
        ["Za", "agree"],
        ["Przeciw", "disagree"],
        ["Zdecydowanie przeciw"],
      ],
    ],
    [
      "a step is there twice",
      [
        ["Zdecydowanie za"],
        ["Za"],
        ["Częściowo za"],
        ["Przeciw"],
        ["Zdecydowanie przeciw"],
      ],
    ],
    ["a step is missing", [["Zdecydowanie za"], ["Za"], ["Przeciw"]]],
    [
      "a text only begins like a step",
      [
        ["Zdecydowanie za"],
        ["Za, ale nie wszędzie"],
        ["Przeciw"],
        ["Zdecydowanie przeciw"],
      ],
    ],
    [
      "the scale is not one of agreement",
      [
        ["Zdecydowanie nie"],
        ["Raczej nie"],
        ["Raczej tak"],
        ["Zdecydowanie tak"],
      ],
    ],
  ])("is absent when %s", (_, answers) => {
    expect(readSteps(answers)).toBeUndefined();
  });
});
