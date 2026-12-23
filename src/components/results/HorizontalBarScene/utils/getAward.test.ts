import { describe, expect, it } from "vitest";

import { getAward } from "./getAward";

describe("getAward", () => {
  describe("given an answer in favour", () => {
    it("gives its points to everyone the statement speaks for", () => {
      expect(getAward(4, 0, 0)).toEqual({ places: [1, 2], points: 2 });
      expect(getAward(4, 1, 1)).toEqual({ places: [1, 3], points: 1 });
    });
  });

  describe("given an answer against", () => {
    it("gives as many to everyone else", () => {
      expect(getAward(4, 0, 3)).toEqual({ places: [0, 3], points: 2 });
      expect(getAward(4, 0, 2)).toEqual({ places: [0, 3], points: 1 });
    });

    it("gives none where there is nobody else", () => {
      expect(getAward(1, 5, 3).places).toEqual([]);
    });
  });

  describe("given more answers than statements", () => {
    it("asks the statements again", () => {
      expect(getAward(3, 3, 0)).toEqual(getAward(3, 0, 0));
    });
  });
});
