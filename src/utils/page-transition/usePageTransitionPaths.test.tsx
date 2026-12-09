import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createPageTransitionWrapper } from "@/utils/vitest/createPageTransitionWrapper";

import { usePageTransitionPaths } from "./usePageTransitionPaths";

describe("usePageTransitionPaths()", () => {
  describe("given no transition", () => {
    it("is nothing", () => {
      const { result } = renderHook(() => usePageTransitionPaths());

      expect(result.current).toBeUndefined();
    });
  });

  describe("given a view giving way to another", () => {
    it("is the addresses of both", () => {
      const { result } = renderHook(() => usePageTransitionPaths(), {
        wrapper: createPageTransitionWrapper("/", "/quizzes/mypolitics"),
      });

      expect(result.current).toEqual({
        current: "/",
        next: "/quizzes/mypolitics",
      });
    });
  });
});
