import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { Survey } from "@/types/survey";

import { useOrientationComparisonRequest } from "./useOrientationComparisonRequest";

vi.mock("@/utils/comparison/getOfferedOrientations", () => ({
  getOfferedOrientations: () => [{ id: "green" }, { id: "liberal" }],
}));

const SURVEY = {} as Survey;

describe("useOrientationComparisonRequest()", () => {
  describe("given a screen with a comparison tab", () => {
    it("can compare with an offered orientation, and with no other", () => {
      const { result } = renderHook(() =>
        useOrientationComparisonRequest(SURVEY, true, vi.fn()),
      );

      expect(result.current.comparison?.canCompare("green")).toBe(true);
      expect(result.current.comparison?.canCompare("unknown")).toBe(false);
      expect(result.current.request).toBeUndefined();
    });

    it("shows the comparison tab and asks for the comparison, a new request every time", () => {
      const showTab = vi.fn();
      const { result } = renderHook(() =>
        useOrientationComparisonRequest(SURVEY, true, showTab),
      );

      act(() => result.current.comparison?.compare("green"));

      expect(showTab).toHaveBeenCalledWith("comparison");
      expect(result.current.request).toEqual({
        orientationId: "green",
        count: 1,
      });

      act(() => result.current.comparison?.compare("green"));

      expect(result.current.request).toEqual({
        orientationId: "green",
        count: 2,
      });
    });
  });

  describe("given a screen with no comparison tab", () => {
    it("offers no comparison", () => {
      const { result } = renderHook(() =>
        useOrientationComparisonRequest(SURVEY, false, vi.fn()),
      );

      expect(result.current.comparison).toBeUndefined();
    });
  });
});
