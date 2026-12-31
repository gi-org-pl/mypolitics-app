import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { stubPointer } from "@/utils/vitest/stubPointer";
import { createSwipeCard } from "@/utils/vitest/survey/swipe/createSwipeCard";

import { refuseSwipes } from "./refuseSwipes";
import { swipeOffFlag } from "./swipeFlags";
import { useSwipeRefusal } from "./useSwipeRefusal";

vi.mock("./refuseSwipes");

describe("useSwipeRefusal()", () => {
  const stop = vi.fn();

  beforeEach(() => {
    vi.mocked(refuseSwipes).mockReturnValue(stop);
  });

  afterEach(() => {
    act(() => swipeOffFlag.set(false));
    vi.unstubAllGlobals();
    vi.clearAllMocks();
    document.body.replaceChildren();
  });

  it("watches the card on a phone, until swiping is switched off", () => {
    stubPointer("coarse");

    const { card } = createSwipeCard();

    renderHook(() => useSwipeRefusal());
    expect(refuseSwipes).toHaveBeenCalledExactlyOnceWith(card);
    expect(stop).not.toHaveBeenCalled();

    act(() => swipeOffFlag.set(true));
    expect(stop).toHaveBeenCalledOnce();
    expect(refuseSwipes).toHaveBeenCalledOnce();
  });

  it("does nothing with a mouse", () => {
    stubPointer("fine");
    createSwipeCard();
    renderHook(() => useSwipeRefusal());

    expect(refuseSwipes).not.toHaveBeenCalled();
  });
});
