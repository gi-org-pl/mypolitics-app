import { describe, expect, it } from "vitest";

import { createSurveyQuestion } from "@/utils/vitest/survey/createSurveyQuestion";

import { getSwipeAnswers } from "./getSwipeAnswers";

const SCALE = ["Przeciw", "Zdecydowanie przeciw", "Za", "Zdecydowanie za"];

describe("getSwipeAnswers()", () => {
  it("gives every side its answer, whatever order the API sent", () => {
    expect(getSwipeAnswers(createSurveyQuestion("q1", SCALE))).toEqual({
      right: "q1-a3",
      left: "q1-a1",
      up: "q1-a4",
      down: "q1-a2",
    });
  });

  it.each([
    ["one step is missing", SCALE.slice(1)],
    ["there is one answer more", [...SCALE, "Nie mam zdania"]],
    ["a step is there twice", [...SCALE.slice(1), "Za"]],
    ["the answers are its own", ["Tak", "Nie", "Czasem", "Kawa"]],
  ])("is absent when %s", (_, texts) => {
    expect(getSwipeAnswers(createSurveyQuestion("q1", texts))).toBeUndefined();
  });
});
