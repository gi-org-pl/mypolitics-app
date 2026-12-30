import { act, cleanup } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  SWIPE_CARD_ATTRIBUTE,
  SWIPE_LEAVE_MS,
  SWIPEABLE_ATTRIBUTE,
} from "@/constants/survey-swipe";
import { swipeGlow } from "@/utils/survey/swipe-glow/swipeGlow";
import { mockResizeObserver } from "@/utils/vitest/mockResizeObserver";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { stubPointer } from "@/utils/vitest/stubPointer";
import { dispatchTouch } from "@/utils/vitest/survey/swipe/dispatchTouch";

import { SurveyCheckpoint } from "./SurveyCheckpoint";

const CARD_WIDTH = 360;

const renderCard = (options?: ReactNode, isContinueAvailable?: boolean) => {
  const onContinue = vi.fn();
  const { container } = renderWithI18n(
    <div {...{ [SWIPE_CARD_ATTRIBUTE]: "" }}>
      <SurveyCheckpoint
        visual={<span>50%</span>}
        statement="Pozostałe pytania zajmą ok. 4 min."
        options={options}
        isContinueAvailable={isContinueAvailable}
        onContinue={onContinue}
        onOptOut={vi.fn()}
      />
    </div>,
  );
  const card = container.firstElementChild as HTMLElement;

  return { card, onContinue };
};

const swipe = (card: HTMLElement, x: number, y: number) => {
  dispatchTouch(card, "touchstart", [{ x: 200, y: 250 }]);
  dispatchTouch(card, "touchmove", [{ x: 200 + x, y: 250 + y }]);
  dispatchTouch(card, "touchend");
  act(() => vi.advanceTimersByTime(SWIPE_LEAVE_MS + 50));
};

describe("<SurveyCheckpoint /> - swiped", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    stubPointer("coarse");
    mockResizeObserver();
    vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(
      CARD_WIDTH,
    );
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("goes on once by a swipe to the right, and shows no colour", () => {
    const follow = vi.spyOn(swipeGlow, "follow");
    const { card, onContinue } = renderCard();

    swipe(card, 100, 0);
    swipe(card, 100, 0);

    expect(onContinue).toHaveBeenCalledOnce();
    expect(follow).not.toHaveBeenCalled();
  });

  it.each([
    ["left", -100, 0],
    ["up", 0, -100],
    ["down", 0, 100],
  ])("stays for a swipe %s", (_, x, y) => {
    const { card, onContinue } = renderCard();

    swipe(card, x, y);

    expect(onContinue).not.toHaveBeenCalled();
  });

  it("cannot be swiped while there is something to choose", () => {
    const { card } = renderCard(
      <button type="button">Wolny rynek</button>,
      false,
    );

    expect(card).not.toHaveAttribute(SWIPEABLE_ATTRIBUTE);
  });
});
