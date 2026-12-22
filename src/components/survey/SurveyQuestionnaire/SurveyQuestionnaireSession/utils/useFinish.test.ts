import { act, renderHook } from "@testing-library/react";
import { createElement, type ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import type { Survey } from "@/types/survey";
import { findOwnResult } from "@/utils/comparison/own-results/findOwnResult";
import { getComparisonStorage } from "@/utils/comparison/people/getComparisonStorage";
import { createLocalSessionStore } from "@/utils/survey/session/createLocalSessionStore";
import { LocalSessionContext } from "@/utils/survey/session/localSessionContext";
import { useSurveySession } from "@/utils/survey/session/useSurveySession";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { useFinish } from "./useFinish";

// A session whose result is waited for, in a store of its own.
const renderFinish = (
  survey: Survey,
  { isLocal, onFinish }: { isLocal: boolean; onFinish?: () => void },
) => {
  const store = createLocalSessionStore(survey);

  const view = renderHook(
    () => {
      const session = useSurveySession(survey);

      return { session, finish: useFinish(session, onFinish) };
    },
    isLocal
      ? {
          wrapper: ({ children }: { children: ReactNode }) =>
            createElement(LocalSessionContext, { value: store }, children),
        }
      : {},
  );

  return { ...view, store };
};

describe("useFinish()", () => {
  afterEach(() => {
    sessionStorage.clear();
  });

  describe("when the result is calculated", () => {
    it("remembers the result as handed in from this browser and tells who asked", () => {
      const survey = createSurvey({ id: crypto.randomUUID() });
      const onFinish = vi.fn();
      const { result } = renderFinish(survey, { isLocal: false, onFinish });
      const { id } = result.current.session.session;

      act(() => result.current.finish());

      expect(findOwnResult(getComparisonStorage(), survey.id)).toBe(id);
      expect(onFinish).toHaveBeenCalledTimes(1);
    });
  });

  describe("given a local run", () => {
    it("remembers nothing and moves on to the short results", () => {
      const survey = createSurvey({ id: crypto.randomUUID() });
      const { result, store } = renderFinish(survey, { isLocal: true });

      act(() =>
        store.setState(
          {
            ...createStartedSession(survey, survey.questions.length),
            phase: "results-calculation",
          },
          true,
        ),
      );
      act(() => result.current.finish());

      expect(findOwnResult(getComparisonStorage(), survey.id)).toBeUndefined();
      expect(result.current.session.session.phase).toBe("short-results");
    });
  });
});
