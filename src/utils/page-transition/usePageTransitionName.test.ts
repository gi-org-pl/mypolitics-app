import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createPageTransitionWrapper } from "@/utils/vitest/createPageTransitionWrapper";

import { usePageTransitionName } from "./usePageTransitionName";

describe("usePageTransitionName()", () => {
  describe("given no transition", () => {
    it("is nothing", () => {
      const { result } = renderHook(() => usePageTransitionName("site-header"));

      expect(result.current).toBeUndefined();
    });
  });

  describe("given a view giving way to another", () => {
    it("names the element", () => {
      const { result } = renderHook(
        () => usePageTransitionName("site-header"),
        {
          wrapper: createPageTransitionWrapper("/", "/quizzes"),
        },
      );

      expect(result.current).toEqual({ viewTransitionName: "site-header" });
    });
  });
});
