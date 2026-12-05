import { renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { ComparisonRequest } from "../../ResultsComparison.types";
import { useComparisonRequest } from "./useComparisonRequest";

type Props = { request?: ComparisonRequest };

describe("useComparisonRequest()", () => {
  it("starts nothing without a request", () => {
    const compare = vi.fn();

    renderHook(() => useComparisonRequest(undefined, compare));

    expect(compare).not.toHaveBeenCalled();
  });

  it("starts the comparison once per request", () => {
    const compare = vi.fn();
    const first = { orientationId: "green", count: 1 };
    const { rerender } = renderHook(
      ({ request }: Props) => useComparisonRequest(request, compare),
      { initialProps: { request: first } as Props },
    );

    rerender({ request: first });
    rerender({ request: { orientationId: "green", count: 2 } });

    expect(compare).toHaveBeenCalledTimes(2);
    expect(compare).toHaveBeenLastCalledWith("green");
  });
});
