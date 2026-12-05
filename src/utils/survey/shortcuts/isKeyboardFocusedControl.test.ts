import { afterEach, describe, expect, it, vi } from "vitest";

import { isKeyboardFocusedControl } from "./isKeyboardFocusedControl";

// The engine's own matching, for every selector a case does not decide.
const MATCHES = Element.prototype.matches;

const create = (html: string): HTMLElement => {
  const container = document.createElement("div");

  container.innerHTML = html;

  return container.firstElementChild as HTMLElement;
};

// Whether the engine shows a focus ring on an element: jsdom does not decide
// it the way a browser does, so each case says it.
const showFocusRing = (isShown: boolean) =>
  vi.spyOn(Element.prototype, "matches").mockImplementation(function (
    this: Element,
    selector: string,
  ) {
    return selector === ":focus-visible"
      ? isShown
      : MATCHES.call(this, selector);
  });

describe("isKeyboardFocusedControl()", () => {
  afterEach(() => vi.restoreAllMocks());

  describe("given a control with a focus ring", () => {
    it.each([
      ["<button>Inny</button>"],
      ['<a href="/">Link</a>'],
      ['<div role="button">Przycisk</div>'],
      ['<input type="text">'],
    ])("is true for %s", (html) => {
      const control = create(html);
      showFocusRing(true);

      expect(isKeyboardFocusedControl(control)).toBe(true);
    });

    it("is true for something inside it", () => {
      const button = create("<button><span>Inny</span></button>");
      showFocusRing(true);

      expect(isKeyboardFocusedControl(button.firstElementChild)).toBe(true);
    });
  });

  describe("given a control focused by a click", () => {
    it("is false", () => {
      const button = create("<button>Pomiń</button>");
      showFocusRing(false);

      expect(isKeyboardFocusedControl(button)).toBe(false);
    });
  });

  describe("given an engine that cannot tell a focus ring", () => {
    it("counts the focus as the keyboard's", () => {
      const button = create("<button>Pomiń</button>");
      vi.spyOn(Element.prototype, "matches").mockImplementation(() => {
        throw new SyntaxError(":focus-visible");
      });
      vi.spyOn(Element.prototype, "closest").mockReturnValue(button);

      expect(isKeyboardFocusedControl(button)).toBe(true);
    });
  });

  describe("given no control", () => {
    it("is false for the page and for no element", () => {
      expect(isKeyboardFocusedControl(document.body)).toBe(false);
      expect(isKeyboardFocusedControl(null)).toBe(false);
    });
  });
});
