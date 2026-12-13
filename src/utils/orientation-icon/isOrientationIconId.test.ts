import { describe, expect, it } from "vitest";

import { isOrientationIconId } from "./isOrientationIconId";

describe("isOrientationIconId()", () => {
  describe("given the id of an icon of the set", () => {
    it.each(["fa-dove", "mp-hammer-sickle"])("is true for %s", (id) => {
      expect(isOrientationIconId(id)).toBe(true);
    });
  });

  describe("given anything else", () => {
    it.each([
      "fa-nothing",
      "https://example.org/icon.svg",
      "",
      "toString",
      undefined,
      42,
    ])("is false for %j", (value) => {
      expect(isOrientationIconId(value)).toBe(false);
    });
  });
});
