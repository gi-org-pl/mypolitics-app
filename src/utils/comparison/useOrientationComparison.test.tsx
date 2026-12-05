import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import {
  OrientationComparisonContext,
  useOrientationComparison,
} from "./useOrientationComparison";

describe("useOrientationComparison()", () => {
  it("is none outside a result screen", () => {
    const { result } = renderHook(() => useOrientationComparison());

    expect(result.current).toBeUndefined();
  });

  it("is what the result screen offers", () => {
    const value = { canCompare: vi.fn(), compare: vi.fn() };
    const wrapper = ({ children }: { children: ReactNode }) => (
      <OrientationComparisonContext.Provider value={value}>
        {children}
      </OrientationComparisonContext.Provider>
    );

    const { result } = renderHook(() => useOrientationComparison(), {
      wrapper,
    });

    expect(result.current).toBe(value);
  });
});
