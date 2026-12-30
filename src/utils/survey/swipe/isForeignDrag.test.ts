import { afterEach, describe, expect, it, vi } from "vitest";

import { isForeignDrag } from "./isForeignDrag";

const createCard = (content: string) => {
  const card = document.body.appendChild(document.createElement("div"));

  card.innerHTML = content;

  return { card, target: card.querySelector("#at") };
};

describe("isForeignDrag()", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    document.body.replaceChildren();
  });

  it.each([
    ["a field", '<input id="at" />'],
    ["a slider", '<div role="slider"><i id="at"></i></div>'],
    ["a thing to drag", '<p draggable="true"><i id="at"></i></p>'],
  ])("is so on %s", (_, content) => {
    const { card, target } = createCard(content);

    expect(isForeignDrag(target, card)).toBe(true);
  });

  it.each([
    ["none", true],
    ["pinch-zoom", true],
    ["pan-y pinch-zoom", true],
    ["manipulation", false],
  ])("tells of a thing with its own way to be moved: %s", (touchAction, is) => {
    const { card, target } = createCard('<p><i id="at"></i></p>');

    // jsdom does not know the property.
    vi.spyOn(window, "getComputedStyle").mockImplementation(
      (element) =>
        ({
          overflowX: "visible",
          touchAction: element.matches("p") ? touchAction : "auto",
        }) as CSSStyleDeclaration,
    );

    expect(isForeignDrag(target, card)).toBe(is);
  });

  it("is so in a list that scrolls sideways, and only while it does", () => {
    const { card, target } = createCard(
      '<div style="overflow-x: auto"><i id="at"></i></div>',
    );

    expect(isForeignDrag(target, card)).toBe(false);

    Object.defineProperty(card.firstElementChild, "scrollWidth", {
      value: 500,
    });
    expect(isForeignDrag(target, card)).toBe(true);
  });

  it("is not so on a button or on the text", () => {
    const { card, target } = createCard(
      '<button type="button"><i id="at"></i></button>',
    );

    expect(isForeignDrag(target, card)).toBe(false);
    expect(isForeignDrag(null, card)).toBe(false);
  });
});
