import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { SurveyAnswerEntry } from "@/types/survey";

import { useReopenedAnswerId } from "./useReopenedAnswerId";

const FIRST: SurveyAnswerEntry = { questionId: "q1", answerId: "q1-a2" };
const SECOND: SurveyAnswerEntry = { questionId: "q2", answerId: "q2-a1" };

const renderReopened = (
  entries: readonly SurveyAnswerEntry[],
  questionId: string,
) =>
  renderHook(
    (props: { entries: readonly SurveyAnswerEntry[]; questionId: string }) =>
      useReopenedAnswerId(props.entries, props.questionId),
    { initialProps: { entries, questionId } },
  );

describe("useReopenedAnswerId()", () => {
  describe("given a question opened for the first time", () => {
    it("has no answer given before", () => {
      const { result } = renderReopened([FIRST], "q2");

      expect(result.current).toBeUndefined();
    });
  });

  describe("when the taker steps back to the last done question", () => {
    it("returns the answer they gave to it", () => {
      const { result, rerender } = renderReopened([FIRST, SECOND], "q3");

      rerender({ entries: [FIRST], questionId: "q2" });

      expect(result.current).toBe("q2-a1");
    });

    it("keeps it while nothing else changes", () => {
      const entries = [FIRST];
      const { result, rerender } = renderReopened([FIRST, SECOND], "q3");

      rerender({ entries, questionId: "q2" });
      rerender({ entries, questionId: "q2" });

      expect(result.current).toBe("q2-a1");
    });

    it("has none for a question that was skipped", () => {
      const { result, rerender } = renderReopened(
        [FIRST, { questionId: "q2" }],
        "q3",
      );

      rerender({ entries: [FIRST], questionId: "q2" });

      expect(result.current).toBeUndefined();
    });
  });

  describe("when the reopened question is answered again", () => {
    it("forgets the answer given before", () => {
      const { result, rerender } = renderReopened([FIRST, SECOND], "q3");

      rerender({ entries: [FIRST], questionId: "q2" });
      rerender({
        entries: [FIRST, { questionId: "q2", answerId: "q2-a3" }],
        questionId: "q3",
      });

      expect(result.current).toBeUndefined();
    });
  });
});
