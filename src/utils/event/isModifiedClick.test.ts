import { describe, expect, it } from "vitest";

import { isModifiedClick } from "./isModifiedClick";

const click = (init: Partial<MouseEvent> = {}) =>
  ({
    button: 0,
    metaKey: false,
    ctrlKey: false,
    shiftKey: false,
    altKey: false,
    ...init,
  }) as unknown as Parameters<typeof isModifiedClick>[0];

describe("isModifiedClick()", () => {
  describe("given a plain click of the main button", () => {
    it("is not modified", () => {
      expect(isModifiedClick(click())).toBe(false);
    });
  });

  describe("given a click with a modifier key or another button", () => {
    it.each([
      { metaKey: true },
      { ctrlKey: true },
      { shiftKey: true },
      { altKey: true },
      { button: 1 },
      { button: 2 },
    ])("is modified with %j", (init) => {
      expect(isModifiedClick(click(init))).toBe(true);
    });
  });
});
