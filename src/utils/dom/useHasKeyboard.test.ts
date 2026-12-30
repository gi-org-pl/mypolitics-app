import { renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { stubPointer } from "@/utils/vitest/stubPointer";

import { useHasKeyboard } from "./useHasKeyboard";

describe("useHasKeyboard()", () => {
  afterEach(() => vi.unstubAllGlobals());

  it.each([
    ["fine", true],
    ["coarse", false],
  ] as const)("given a %s main pointer is %s", (pointer, hasKeyboard) => {
    stubPointer(pointer);

    expect(renderHook(() => useHasKeyboard()).result.current).toBe(hasKeyboard);
  });
});
