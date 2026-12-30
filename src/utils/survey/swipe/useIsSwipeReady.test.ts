import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { stubPointer } from "@/utils/vitest/stubPointer";

import { swipeOffFlag } from "./swipeFlags";
import { useIsSwipeReady } from "./useIsSwipeReady";

describe("useIsSwipeReady()", () => {
  beforeEach(() => swipeOffFlag.set(false));
  afterEach(() => vi.unstubAllGlobals());

  it("is so where the device can and the person wants it", () => {
    stubPointer("coarse");

    const { result } = renderHook(() => useIsSwipeReady());

    expect(result.current).toBe(true);

    act(() => swipeOffFlag.set(true));
    expect(result.current).toBe(false);
  });

  it("is not so with a mouse", () => {
    stubPointer("fine");

    expect(renderHook(() => useIsSwipeReady()).result.current).toBe(false);
  });
});
