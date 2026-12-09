import { describe, expect, it } from "vitest";

import { isDeepEqual } from "./isDeepEqual";

describe("isDeepEqual()", () => {
  describe("given two identical primitives", () => {
    it.each([
      [1, 1],
      ["a", "a"],
      [null, null],
      [undefined, undefined],
      [Number.NaN, Number.NaN],
    ])("treats %j and %j as equal", (a, b) => {
      expect(isDeepEqual(a, b)).toBe(true);
    });
  });

  describe("given two different primitives or kinds of value", () => {
    it.each([
      [1, 2],
      ["a", 1],
      [null, {}],
      [{}, null],
      [[], {}],
      [{}, []],
      [{ a: 1 }, "a"],
    ])("treats %j and %j as different", (a, b) => {
      expect(isDeepEqual(a, b)).toBe(false);
    });
  });

  describe("given arrays", () => {
    it("compares them item by item", () => {
      expect(isDeepEqual([1, { a: [2] }], [1, { a: [2] }])).toBe(true);
      expect(isDeepEqual([1, { a: [2] }], [1, { a: [3] }])).toBe(false);
    });

    it("tells apart a different length and a different order", () => {
      expect(isDeepEqual([1], [1, 2])).toBe(false);
      expect(isDeepEqual([1, 2], [2, 1])).toBe(false);
    });
  });

  describe("given objects", () => {
    it("ignores the order of keys", () => {
      expect(isDeepEqual({ a: 1, b: 2 }, { b: 2, a: 1 })).toBe(true);
    });

    it("counts a key whose value is undefined as absent", () => {
      expect(isDeepEqual({ a: 1, b: undefined }, { a: 1 })).toBe(true);
      expect(isDeepEqual({ a: 1 }, { a: 1, b: undefined })).toBe(true);
    });

    it("tells apart a differing value or an extra key with a value", () => {
      expect(isDeepEqual({ a: 1 }, { a: 2 })).toBe(false);
      expect(isDeepEqual({ a: 1 }, { a: 1, b: 0 })).toBe(false);
    });
  });
});
