import { describe, expect, it } from "vitest";

import { toShares } from "./toShares";

describe("toShares", () => {
  describe("given answers from every place of the scale", () => {
    it("is what part of the points each one gave", () => {
      expect(toShares([0, 1, 2, 3])).toEqual([1, 0.5, 0, 0]);
    });
  });
});
