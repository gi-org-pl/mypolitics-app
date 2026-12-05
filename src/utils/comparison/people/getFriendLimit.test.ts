import { describe, expect, it } from "vitest";

import { getFriendLimit } from "./getFriendLimit";

describe("getFriendLimit()", () => {
  describe("given a comparison with the taker in it", () => {
    it("leaves five places for the others", () => {
      expect(getFriendLimit(true)).toBe(5);
    });
  });

  describe("given a comparison opened from a link, without the taker", () => {
    it("leaves six places", () => {
      expect(getFriendLimit(false)).toBe(6);
    });
  });
});
