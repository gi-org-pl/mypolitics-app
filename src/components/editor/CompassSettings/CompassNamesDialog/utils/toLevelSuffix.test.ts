import { describe, expect, it } from "vitest";

import { toLevelSuffix } from "./toLevelSuffix";

describe("toLevelSuffix", () => {
  describe("given the moderate level", () => {
    it("ends a slot with Moderate", () => {
      expect(toLevelSuffix("moderate")).toBe("Moderate");
    });
  });

  describe("given the extreme level", () => {
    it("ends a slot with Extreme", () => {
      expect(toLevelSuffix("extreme")).toBe("Extreme");
    });
  });
});
