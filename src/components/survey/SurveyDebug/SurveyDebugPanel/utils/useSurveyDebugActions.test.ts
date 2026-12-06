import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { debugSurvey } from "@/utils/survey/debug/debugSurvey.fixtures";
import { toAnswerPicker } from "@/utils/survey/debug/toAnswerPicker";
import { getSurveySessionStore } from "@/utils/survey/session/getSurveySessionStore";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";

import { useSurveyDebugActions } from "./useSurveyDebugActions";

const store = getSurveySessionStore(debugSurvey);

describe("useSurveyDebugActions()", () => {
  beforeEach(() => {
    store.setState(createStartedSession(debugSurvey), true);
  });

  afterEach(() => sessionStorage.clear());

  describe("when it fills", () => {
    it("writes the answers to the quiz's session store", () => {
      const { result } = renderHook(() => useSurveyDebugActions(debugSurvey));

      act(() => result.current.fill(toAnswerPicker("right"), "all"));

      expect(store.getState().entries.map(({ answerId }) => answerId)).toEqual([
        "q1-a4",
        "q2-a4",
        "q3-a1",
      ]);
    });
  });

  describe("when it loads entries", () => {
    it("writes the ones that fit the quiz", () => {
      const { result } = renderHook(() => useSurveyDebugActions(debugSurvey));

      act(() =>
        result.current.load([
          { questionId: "q1", answerId: "q1-a2" },
          { questionId: "q3", answerId: "q3-a1" },
        ]),
      );

      expect(store.getState().entries).toEqual([
        { questionId: "q1", answerId: "q1-a2" },
      ]);
      expect(store.getState().phase).toBe("questions");
    });
  });

  it("keeps the same actions for the same quiz", () => {
    const { result, rerender } = renderHook(() =>
      useSurveyDebugActions(debugSurvey),
    );
    const first = result.current;

    rerender();

    expect(result.current).toBe(first);
  });
});
