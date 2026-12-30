import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { SWIPE_THRESHOLD_FILL } from "@/constants/survey-swipe";
import {
  createSwipeCard,
  SWIPE_CARD_REST,
} from "@/utils/vitest/survey/swipe/createSwipeCard";
import { createSwipeFrame } from "@/utils/vitest/survey/swipe/createSwipeFrame";

import { canShowSwipeGlass } from "./canShowSwipeGlass";
import { drawSwipeGlass } from "./drawSwipeGlass";

vi.mock("./canShowSwipeGlass");

const draw = (card: HTMLElement, fill: number) =>
  drawSwipeGlass(card, SWIPE_CARD_REST, createSwipeFrame({ fill }));

describe("drawSwipeGlass()", () => {
  beforeEach(() => {
    vi.mocked(canShowSwipeGlass).mockReturnValue(true);
  });

  afterEach(() => document.body.replaceChildren());

  it.each([
    [SWIPE_THRESHOLD_FILL / 2, "0.5"],
    [SWIPE_THRESHOLD_FILL, "1"],
    [1, "1"],
  ])("is as clear as the card is far: filled to %f", (fill, glass) => {
    const { card, surface } = createSwipeCard();

    draw(card, fill);

    expect(card).toHaveAttribute("data-swipe-glass");
    expect(Number(surface.style.getPropertyValue("--swipe-glass"))).toBeCloseTo(
      Number(glass),
    );
    expect(surface.style.getPropertyValue("--swipe-light-x")).toBe("100%");
    expect(surface.style.getPropertyValue("--swipe-light-y")).toBe("50%");
  });

  it("is gone when the card is back", () => {
    const { card } = createSwipeCard();

    draw(card, 0.4);
    draw(card, 0);

    expect(card).not.toHaveAttribute("data-swipe-glass");
  });

  it("leaves the card solid where there may be no glass", () => {
    vi.mocked(canShowSwipeGlass).mockReturnValue(false);

    const { card } = createSwipeCard();

    draw(card, 1);

    expect(card).not.toHaveAttribute("data-swipe-glass");
  });

  it("leaves a card without the layers solid", () => {
    const { card, surface } = createSwipeCard();

    surface.remove();
    draw(card, 1);

    expect(card).not.toHaveAttribute("data-swipe-glass");
  });
});
