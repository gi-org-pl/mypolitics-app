import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { stubPointer } from "@/utils/vitest/stubPointer";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";
import { createSwipeQuestion } from "@/utils/vitest/survey/swipe/createSwipeQuestion";

import { swipeOffFlag } from "./swipeFlags";
import { useIsSwipeReady } from "./useIsSwipeReady";

const survey = createSurvey({ questions: [createSwipeQuestion("q")] });

describe("useIsSwipeReady()", () => {
  beforeEach(() => swipeOffFlag.set(false));
  afterEach(() => vi.unstubAllGlobals());

  it("is so where the device can and the person wants it", () => {
    stubPointer("coarse");

    const { result } = renderHook(() => useIsSwipeReady(survey));

    expect(result.current).toBe(true);

    act(() => swipeOffFlag.set(true));
    expect(result.current).toBe(false);
  });

  it("is not so with a mouse", () => {
    stubPointer("fine");

    expect(renderHook(() => useIsSwipeReady(survey)).result.current).toBe(
      false,
    );
  });
});
