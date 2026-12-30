import { renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { stubPointer } from "@/utils/vitest/stubPointer";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";
import { createSwipeQuestion } from "@/utils/vitest/survey/swipe/createSwipeQuestion";

import { useCanSwipe } from "./useCanSwipe";

const swipeSurvey = createSurvey({ questions: [createSwipeQuestion("q")] });

describe("useCanSwipe()", () => {
  afterEach(() => vi.unstubAllGlobals());

  it.each([
    ["coarse", true],
    ["fine", false],
  ] as const)("given a %s main pointer is %s", (pointer, canSwipe) => {
    stubPointer(pointer);

    expect(renderHook(() => useCanSwipe(swipeSurvey)).result.current).toBe(
      canSwipe,
    );
  });

  it("is not so in a quiz with nothing to swipe", () => {
    stubPointer("coarse");

    expect(renderHook(() => useCanSwipe(createSurvey())).result.current).toBe(
      false,
    );
  });

  it("is not so in a quiz that checks knowledge", () => {
    stubPointer("coarse");

    const [question] = swipeSurvey.questions;
    const [right, ...wrong] = question.possibleAnswers;
    const survey = createSurvey({
      questions: [
        {
          ...question,
          answerType: "one-of-many",
          possibleAnswers: [{ ...right, orientationIds: ["right"] }, ...wrong],
        },
      ],
    });

    expect(renderHook(() => useCanSwipe(survey)).result.current).toBe(false);
  });
});
