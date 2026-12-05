import { describe, expect, it, vi } from "vitest";

import { isShown } from "./isShown";

describe("isShown()", () => {
  it("is what the browser says when it can say it", () => {
    const element = document.createElement("div");

    element.checkVisibility = vi.fn(() => false);
    expect(isShown(element)).toBe(false);

    element.checkVisibility = vi.fn(() => true);
    expect(isShown(element)).toBe(true);
  });

  it("takes an element as shown where the browser cannot say", () => {
    const element = document.createElement("div");

    Object.defineProperty(element, "checkVisibility", { value: undefined });

    expect(isShown(element)).toBe(true);
  });
});
