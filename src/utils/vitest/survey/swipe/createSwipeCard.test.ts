import { afterEach, describe, expect, it } from "vitest";

import { createSwipeCard, SWIPE_CARD_REST } from "./createSwipeCard";

describe("createSwipeCard()", () => {
  afterEach(() => document.body.replaceChildren());

  it("puts the card with its parts on the page", () => {
    const { card, surface, screen, getAnswer } = createSwipeCard();

    expect(card).toBeInTheDocument();
    expect(surface).toContainElement(screen);
    expect(getAnswer("right")).toHaveAttribute("data-answer-type", "agree");
    expect(card.getBoundingClientRect()).toMatchObject(SWIPE_CARD_REST);
    expect(card.offsetWidth).toBe(SWIPE_CARD_REST.width);
  });
});
