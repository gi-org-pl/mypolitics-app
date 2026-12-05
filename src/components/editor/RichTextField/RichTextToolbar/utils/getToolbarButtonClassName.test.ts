import { describe, expect, it } from "vitest";

import { getToolbarButtonClassName } from "./getToolbarButtonClassName";

describe("getToolbarButtonClassName()", () => {
  describe("given a format that is on", () => {
    it("tints the button", () => {
      expect(getToolbarButtonClassName(true)).toContain("bg-gi-ash");
    });
  });

  describe("given a format that is off", () => {
    it("tints it only on hover", () => {
      expect(getToolbarButtonClassName(false)).not.toMatch(/(^| )bg-gi-ash/);
    });
  });
});
