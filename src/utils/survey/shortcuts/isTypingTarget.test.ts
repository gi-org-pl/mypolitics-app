import { describe, expect, it } from "vitest";

import { isTypingTarget } from "./isTypingTarget";

const create = (html: string): HTMLElement => {
  const container = document.createElement("div");

  container.innerHTML = html;

  return container.firstElementChild as HTMLElement;
};

describe("isTypingTarget()", () => {
  it.each([
    ['<input type="email">'],
    ["<textarea></textarea>"],
    ["<select></select>"],
  ])("is true for %s", (html) => {
    expect(isTypingTarget(create(html))).toBe(true);
  });

  it("is true for an editable area and what is inside it", () => {
    const area = create('<div contenteditable="true"><span>x</span></div>');

    expect(isTypingTarget(area.firstElementChild)).toBe(true);
  });

  it.each([["<button>1</button>"], ["<div></div>"]])(
    "is false for %s",
    (html) => {
      expect(isTypingTarget(create(html))).toBe(false);
    },
  );

  it("is false for no element, or the window", () => {
    expect(isTypingTarget(null)).toBe(false);
    expect(isTypingTarget(window)).toBe(false);
  });
});
