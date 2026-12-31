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

  it("gives every side its answer by the words when no icon is chosen, and none to the middle one", () => {
    const question = createQuestion([
      ["Zdecydowanie się nie zgadzam"],
      ["Raczej się nie zgadzam"],
      ["Ani się zgadzam, ani nie zgadzam"],
      ["Raczej się zgadzam"],
      ["Zdecydowanie się zgadzam"],
    ]);

    expect(getSwipeAnswers(question)).toEqual({
      right: "a4",
      left: "a2",
      up: "a5",
      down: "a1",
    });
  });

  it("is absent when the answers are no scale from for to against", () => {
    const question = createQuestion([
      ["Budowa tanich mieszkań"],
      ["Dopłaty do kredytów"],
      ["Uproszczenie prawa"],
      ["Podatek od pustych mieszkań"],
    ]);

    expect(getSwipeAnswers(question)).toBeUndefined();
  });
});
