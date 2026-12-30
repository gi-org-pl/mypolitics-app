import { afterEach, describe, expect, it, vi } from "vitest";

import {
  createSwipeCard,
  SWIPE_CARD_REST,
} from "@/utils/vitest/survey/swipe/createSwipeCard";
import { createSwipeFrame } from "@/utils/vitest/survey/swipe/createSwipeFrame";

import { drawSwipeFrame } from "./drawSwipeFrame";
import { drawSwipeGlass } from "./drawSwipeGlass";

vi.mock("./drawSwipeGlass");

const FRAME = createSwipeFrame({
  x: 50,
  y: 10,
  degrees: 2,
  scale: 0.5,
  opacity: 0.8,
  fill: 0.4,
});

describe("drawSwipeFrame()", () => {
  afterEach(() => document.body.replaceChildren());

  it("moves the card, and draws its glass", () => {
    const { card } = createSwipeCard();

    drawSwipeFrame(card, SWIPE_CARD_REST, FRAME);

    expect(card.style.transform).toBe(
      "translate3d(50px, 10px, 0) rotate(2deg) scale(0.5)",
    );
    expect(card.style.opacity).toBe("0.8");
    expect(drawSwipeGlass).toHaveBeenCalledWith(card, SWIPE_CARD_REST, FRAME);
  });

  it("fills the answer of the side alone", () => {
    const { card, getAnswer } = createSwipeCard();

    drawSwipeFrame(card, SWIPE_CARD_REST, FRAME);

    expect(getAnswer("right").style.getPropertyValue("--answer-fill")).toBe(
      "0.4",
    );
    expect(getAnswer("left").style.getPropertyValue("--answer-fill")).toBe("0");
    expect(getAnswer("right")).not.toHaveAttribute("data-armed");
  });

  it("marks the answer once it is full, and not before", () => {
    const { card, getAnswer } = createSwipeCard();

    drawSwipeFrame(card, SWIPE_CARD_REST, { ...FRAME, fill: 0.99 });
    expect(getAnswer("right")).not.toHaveAttribute("data-armed");

    drawSwipeFrame(card, SWIPE_CARD_REST, { ...FRAME, fill: 1 });
    expect(getAnswer("right")).toHaveAttribute("data-armed");
    expect(getAnswer("left")).not.toHaveAttribute("data-armed");
  });
});
