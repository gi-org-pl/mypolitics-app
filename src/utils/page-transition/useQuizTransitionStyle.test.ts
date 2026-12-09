import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createPageTransitionWrapper } from "@/utils/vitest/createPageTransitionWrapper";

import { useQuizTransitionStyle } from "./useQuizTransitionStyle";

describe("useQuizTransitionStyle()", () => {
  describe("given no transition", () => {
    it("is nothing", () => {
      const { result } = renderHook(() =>
        useQuizTransitionStyle("mypolitics", "card"),
      );

      expect(result.current).toBeUndefined();
    });
  });

  describe("given the card of the quiz whose landing page comes", () => {
    it("names its picture", () => {
      const { result } = renderHook(
        () => useQuizTransitionStyle("mypolitics", "card"),
        { wrapper: createPageTransitionWrapper("/", "/quizzes/mypolitics") },
      );

      expect(result.current).toEqual({
        viewTransitionName: "quiz-mypolitics",
        viewTransitionClass: "quiz-hero",
      });
    });
  });

  describe("given the card of another quiz", () => {
    it("is nothing", () => {
      const { result } = renderHook(
        () => useQuizTransitionStyle("8values", "card"),
        { wrapper: createPageTransitionWrapper("/", "/quizzes/mypolitics") },
      );

      expect(result.current).toBeUndefined();
    });
  });
});
