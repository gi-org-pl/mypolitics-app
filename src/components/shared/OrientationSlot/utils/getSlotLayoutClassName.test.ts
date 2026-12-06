import { describe, expect, it } from "vitest";

import { getSlotLayoutClassName } from "./getSlotLayoutClassName";

describe("getSlotLayoutClassName()", () => {
  describe("given a slot that is not stacked", () => {
    it("wraps a row, whatever the edge", () => {
      expect(getSlotLayoutClassName(false, "end")).toBe(
        "flex-wrap items-center",
      );
    });
  });

  describe("given a stack", () => {
    it("is a column at the start or the end edge", () => {
      expect(getSlotLayoutClassName(true, "start")).toBe(
        "flex-col items-start",
      );
      expect(getSlotLayoutClassName(true, "end")).toBe("flex-col items-end");
    });
  });
});
