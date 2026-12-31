import { renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { stubPointer } from "@/utils/vitest/stubPointer";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";
import { createSurveyQuestion } from "@/utils/vitest/survey/createSurveyQuestion";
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

    const survey = createSurvey({
      questions: [createSurveyQuestion("q", ["Rzym", "Praga"])],
    });

    expect(renderHook(() => useCanSwipe(survey)).result.current).toBe(false);
  });

  it("is not so where every scale question is held for its explanation", () => {
    stubPointer("coarse");

    const question = createSwipeQuestion("q", { explanation: "Bo tak." });
    const survey = createSurvey({
      questions: [
        {
          ...question,
          possibleAnswers: question.possibleAnswers.map((answer, place) => ({
            ...answer,
            weight: place === 0 ? 1 : 0,
            orientationIds: ["right"],
          })),
        },
      ],
    });

    expect(renderHook(() => useCanSwipe(survey)).result.current).toBe(false);
  });
});
