import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";

import { swipeOffFlag } from "./swipeFlags";
import { useIsSwipeOn } from "./useIsSwipeOn";

describe("useIsSwipeOn()", () => {
  beforeEach(() => swipeOffFlag.set(false));

  it("is so until the person switches it off, and when they switch it back", () => {
    const { result } = renderHook(() => useIsSwipeOn());

    expect(result.current).toBe(true);

    act(() => swipeOffFlag.set(true));
    expect(result.current).toBe(false);

    act(() => swipeOffFlag.set(false));
    expect(result.current).toBe(true);
  });
});
