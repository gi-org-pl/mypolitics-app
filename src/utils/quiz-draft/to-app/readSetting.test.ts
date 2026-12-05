import { describe, expect, it } from "vitest";

import { readSetting } from "./readSetting";

describe("readSetting()", () => {
  describe("given a stored value of the type asked for", () => {
    it("returns it", () => {
      expect(
        readSetting([{ key: "hidden", value: true }], "hidden", "boolean"),
      ).toBe(true);
    });
  });

  describe("given a value of another type, or none", () => {
    it("returns nothing - no default is applied", () => {
      expect(
        readSetting([{ key: "hidden", value: "yes" }], "hidden", "boolean"),
      ).toBeUndefined();
      expect(readSetting([], "importance", "number")).toBeUndefined();
    });
  });
});
