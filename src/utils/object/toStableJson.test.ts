import { describe, expect, it } from "vitest";

import { toStableJson } from "./toStableJson";

describe("toStableJson()", () => {
  describe("given objects with the same content in another key order", () => {
    it("gives the same text, nested objects too", () => {
      expect(
        toStableJson({ b: 1, a: { d: [2, { f: 1, e: 0 }], c: null } }),
      ).toBe(toStableJson({ a: { c: null, d: [2, { e: 0, f: 1 }] }, b: 1 }));
      expect(toStableJson({ b: 1, a: 2 })).toBe('{"a":2,"b":1}');
    });
  });

  describe("given arrays in another order", () => {
    it("gives another text", () => {
      expect(toStableJson([1, 2])).not.toBe(toStableJson([2, 1]));
    });
  });

  describe("given a primitive", () => {
    it.each([
      ["text", '"text"'],
      [3, "3"],
      [null, "null"],
      [undefined, ""],
    ])("writes %j as %j", (value, text) => {
      expect(toStableJson(value)).toBe(text);
    });
  });
});
