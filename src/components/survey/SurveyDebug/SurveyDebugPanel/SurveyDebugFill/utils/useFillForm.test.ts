import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { RANDOM_FILL_SOURCE } from "@/constants/debug";
import { debugSurvey } from "@/utils/survey/debug/debugSurvey.fixtures";

import { useFillForm } from "./useFillForm";

const [firstQuestion] = debugSurvey.questions;

const renderForm = () => {
  const onFill = vi.fn();
  const { result } = renderHook(() => useFillForm(3, onFill));

  return { onFill, result };
};

describe("useFillForm()", () => {
  it("starts with random answers for the remaining questions and no number", () => {
    const { result } = renderForm();

    expect(result.current).toMatchObject({
      source: RANDOM_FILL_SOURCE,
      scope: "remaining",
      questionNumber: "",
      isQuestionNumberValid: false,
    });
  });

  describe("when it fills to the end", () => {
    it("hands over the picker of the source and the scope", () => {
      const { onFill, result } = renderForm();

      act(() => {
        result.current.setSource("left");
        result.current.setScope("all");
      });
      act(() => result.current.fillToEnd());

      expect(onFill).toHaveBeenCalledWith(expect.any(Function), "all");
      expect(onFill.mock.calls[0][0](firstQuestion)).toBe("q1-a1");
    });
  });

  describe("when a scope that is none is set", () => {
    it("keeps the scope it had", () => {
      const { result } = renderForm();

      act(() => result.current.setScope("everything"));

      expect(result.current.scope).toBe("remaining");
    });
  });

  describe("given a question number", () => {
    it.each([
      ["1", true],
      ["3", true],
      ["0", false],
      ["4", false],
      ["1.5", false],
      [" ", false],
    ])("%j is valid: %s", (questionNumber, isValid) => {
      const { result } = renderForm();

      act(() => result.current.setQuestionNumber(questionNumber));

      expect(result.current.isQuestionNumberValid).toBe(isValid);
    });

    it("jumps to a valid one: the questions before it are filled", () => {
      const { onFill, result } = renderForm();

      act(() => result.current.setQuestionNumber("2"));
      act(() => result.current.jumpToQuestion());

      expect(onFill).toHaveBeenCalledWith(expect.any(Function), "remaining", 1);
    });

    it("does nothing for an invalid one", () => {
      const { onFill, result } = renderForm();

      act(() => result.current.setQuestionNumber("9"));
      act(() => result.current.jumpToQuestion());

      expect(onFill).not.toHaveBeenCalled();
    });
  });
});
