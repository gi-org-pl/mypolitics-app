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

  it("reads the same steps with icons chosen, for all or some, and whatever they say", () => {
    const steps = {
      "Zdecydowanie za": "strongly-agree",
      Za: "agree",
      Przeciw: "disagree",
      "Zdecydowanie przeciw": "strongly-disagree",
    };

    expect(
      readSteps([
        ["Zdecydowanie za", "strongly-agree"],
        ["Za", "agree"],
        ["Przeciw", "disagree"],
        ["Zdecydowanie przeciw", "strongly-disagree"],
      ]),
    ).toEqual(steps);
    expect(
      readSteps([
        ["Zdecydowanie za", "strongly-agree"],
        ["Za", "disagree"],
        ["Przeciw"],
        ["Zdecydowanie przeciw"],
      ]),
    ).toEqual(steps);
  });

  it.each<[string, Answer[]]>([
    [
      "the texts are the quiz's own, though each has the icon of a step",
      [
        ["Zygmunt III Waza", "strongly-agree"],
        ["Zygmunt II August", "agree"],
        ["Władysław IV Waza", "disagree"],
        ["Zygmunt I Stary", "strongly-disagree"],
      ],
    ],
    [
      "one text of the four is the quiz's own",
      [
        ["Zdecydowanie za", "strongly-agree"],
        ["Za", "agree"],
        ["Przeciw", "disagree"],
        ["Nie znoszę", "strongly-disagree"],
      ],
    ],
    [
      "an answer stands in the middle",
      [
        ["Zdecydowanie się nie zgadzam"],
        ["Raczej się nie zgadzam"],
        ["Ani się zgadzam, ani nie zgadzam"],
        ["Raczej się zgadzam"],
        ["Zdecydowanie się zgadzam"],
      ],
    ],
    [
      "an answer stands beside the four with their icons",
      [
        ["Zdecydowanie za", "strongly-agree"],
        ["Za", "agree"],
        ["Przeciw", "disagree"],
        ["Zdecydowanie przeciw", "strongly-disagree"],
        ["Nie mam zdania"],
      ],
    ],
    [
      "a step is there twice",
      [["Zdecydowanie za"], ["Za"], ["Częściowo za"], ["Zdecydowanie przeciw"]],
    ],
    ["the strong steps are missing", [["Za"], ["Przeciw"]]],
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
