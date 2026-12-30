import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { identityResultQuiz } from "@/utils/result-modules/identityQuizResult.fixtures";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { useRandomResult } from "./useRandomResult";

describe("useRandomResult", () => {
  describe("given a quiz with results", () => {
    it("answers every question and resolves the modules of the quiz", () => {
      const { result } = renderHook(() => useRandomResult(identityResultQuiz));
      const { source, resolved } = result.current;

      expect(source.result.answers.map(({ questionId }) => questionId)).toEqual(
        identityResultQuiz.questions.map(({ id }) => id),
      );
      expect(resolved.header).toBeDefined();
      expect(resolved.modules.length).toBeGreaterThan(0);
    });

    it("draws other answers when it is asked to", () => {
      const { result } = renderHook(() => useRandomResult(identityResultQuiz));
      const { answers } = result.current.source.result;

      act(() => result.current.drawAnother());

      expect(result.current.source.result.answers).not.toEqual(answers);
    });
  });

  describe("given a quiz without results", () => {
    it("resolves nothing to draw", () => {
      const survey = createSurvey({ resultModules: [] });
      const { result } = renderHook(() => useRandomResult(survey));

      expect(result.current.resolved.modules).toEqual([]);
      expect(result.current.resolved.header).toBeUndefined();
    });
  });
});
