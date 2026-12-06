import { describe, expect, it } from "vitest";

import { getNextAnswerIndex } from "./getNextAnswerIndex";

describe("getNextAnswerIndex()", () => {
  describe("given four answers", () => {
    it.each([
      ["ArrowRight", 1, 2],
      ["ArrowDown", 1, 2],
      ["ArrowLeft", 1, 0],
      ["ArrowUp", 1, 0],
      ["Home", 2, 0],
      ["End", 1, 3],
    ])("moves %s from %i to %i", (key, index, next) => {
      expect(getNextAnswerIndex(key, index, 4)).toBe(next);
    });

    it("goes round the ends", () => {
      expect(getNextAnswerIndex("ArrowRight", 3, 4)).toBe(0);
      expect(getNextAnswerIndex("ArrowLeft", 0, 4)).toBe(3);
    });

    it("moves nothing for any other key", () => {
      expect(getNextAnswerIndex("Enter", 1, 4)).toBeUndefined();
      expect(getNextAnswerIndex(" ", 1, 4)).toBeUndefined();
    });
  });

  describe("given no answers", () => {
    it("moves nothing", () => {
      expect(getNextAnswerIndex("ArrowRight", 0, 0)).toBeUndefined();
    });
  });
});
