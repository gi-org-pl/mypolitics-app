import { renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { useFundingReport } from "./useFundingReport";

describe("useFundingReport", () => {
  it("reports the tags, and the change of them", () => {
    const onChange = vi.fn();
    const { rerender } = renderHook(
      ({ tags }) => useFundingReport(tags, onChange),
      { initialProps: { tags: ["funding-fm"] as string[] | undefined } },
    );

    rerender({ tags: undefined });

    expect(onChange).toHaveBeenNthCalledWith(1, ["funding-fm"]);
    expect(onChange).toHaveBeenNthCalledWith(2, undefined);
  });

  it("does nothing without a listener", () => {
    expect(() =>
      renderHook(() => useFundingReport(["funding-fm"])),
    ).not.toThrow();
  });
});
