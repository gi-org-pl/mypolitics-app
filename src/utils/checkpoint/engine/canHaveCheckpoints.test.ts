import { describe, expect, it } from "vitest";

import { createNineQuestionSurvey } from "@/utils/vitest/survey/createNineQuestionSurvey";

import { canHaveCheckpoints } from "./canHaveCheckpoints";

describe("canHaveCheckpoints()", () => {
  const { questions } = createNineQuestionSurvey();

  it("is true from the shortest quiz a card can appear in", () => {
    expect(canHaveCheckpoints({ questions })).toBe(true);
  });

  it("is false for a quiz one question shorter", () => {
    expect(canHaveCheckpoints({ questions: questions.slice(1) })).toBe(false);
  });
});
