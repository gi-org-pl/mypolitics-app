import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { QUIZ_BACKGROUND_DARK_BASE } from "@/constants/quiz-background";
import { getQuizBackgroundBase } from "@/utils/quiz-background/getQuizBackgroundBase";

import { useQuizBackgroundBase } from "./useQuizBackgroundBase";

describe("useQuizBackgroundBase()", () => {
  describe("given the quiz's colours", () => {
    it("is the base of its dark background", () => {
      const { result } = renderHook(() => useQuizBackgroundBase(["#E53935"]));

      expect(result.current).toBe(getQuizBackgroundBase(["#E53935"], "dark"));
    });
  });

  describe("given no colour", () => {
    it("is the brand's dark base", () => {
      const { result } = renderHook(() => useQuizBackgroundBase([]));

      expect(result.current).toBe(QUIZ_BACKGROUND_DARK_BASE);
    });
  });
});
