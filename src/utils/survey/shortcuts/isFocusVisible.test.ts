import { afterEach, describe, expect, it, vi } from "vitest";

import { isFocusVisible } from "./isFocusVisible";

describe("isFocusVisible()", () => {
  afterEach(() => vi.restoreAllMocks());

  const button = document.createElement("button");

  describe("given an engine that shows the focus ring", () => {
    it("is true", () => {
      vi.spyOn(button, "matches").mockReturnValue(true);

      expect(isFocusVisible(button)).toBe(true);
      expect(button.matches).toHaveBeenCalledWith(":focus-visible");
    });
  });

  describe("given focus from a click", () => {
    it("is false", () => {
      vi.spyOn(button, "matches").mockReturnValue(false);

      expect(isFocusVisible(button)).toBe(false);
    });
  });

  describe("given an engine that does not know the selector", () => {
    it("counts the focus as the keyboard's", () => {
      vi.spyOn(button, "matches").mockImplementation(() => {
        throw new SyntaxError(":focus-visible");
      });

      expect(isFocusVisible(button)).toBe(true);
    });
  });
});
