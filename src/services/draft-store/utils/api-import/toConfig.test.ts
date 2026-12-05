import { describe, expect, it } from "vitest";

import { toConfig } from "./toConfig";

describe("toConfig()", () => {
  describe("given values, some missing or empty", () => {
    it("returns a setting for each present value, false and 0 included", () => {
      expect(toConfig({ a: "x", b: undefined, c: "", d: false, e: 0 })).toEqual(
        [
          { key: "a", value: "x" },
          { key: "d", value: false },
          { key: "e", value: 0 },
        ],
      );
    });
  });
});
