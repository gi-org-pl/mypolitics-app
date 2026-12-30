import { afterEach, describe, expect, it } from "vitest";

import { createSwipeCard } from "@/utils/vitest/survey/swipe/createSwipeCard";

import { clearSwipeFrame } from "./clearSwipeFrame";

describe("clearSwipeFrame()", () => {
  afterEach(() => document.body.replaceChildren());

  it("puts the card and its answers back", () => {
    const { card, getAnswer } = createSwipeCard();
    const answer = getAnswer("up");

    card.style.transform = "translate3d(1px, 2px, 0)";
    card.style.opacity = "0.5";
    card.setAttribute("data-swipe-glass", "");
    answer.style.setProperty("--answer-fill", "1");
    answer.setAttribute("data-armed", "");

    clearSwipeFrame(card);

    expect(card.style.transform).toBe("");
    expect(card.style.opacity).toBe("");
    expect(card).not.toHaveAttribute("data-swipe-glass");
    expect(answer.style.getPropertyValue("--answer-fill")).toBe("");
    expect(answer).not.toHaveAttribute("data-armed");
  });
});
