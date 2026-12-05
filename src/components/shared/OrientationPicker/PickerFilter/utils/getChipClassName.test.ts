import { describe, expect, it } from "vitest";

import { getChipClassName } from "./getChipClassName";

describe("getChipClassName()", () => {
  describe("given a pressed chip", () => {
    it("is filled", () => {
      expect(getChipClassName(true)).toContain("bg-gi-primary");
    });
  });

  describe("given a chip that is not pressed", () => {
    it("is outlined", () => {
      expect(getChipClassName(false)).toContain("border-gi-light-gray-dark");
    });
  });
});
