import { describe, expect, it } from "vitest";

import { isNoIndexBuild } from "./isNoIndexBuild";

describe("isNoIndexBuild()", () => {
  describe("given no value", () => {
    it.each([
      undefined,
      null,
      "",
      "   ",
    ])("leaves the build indexable for %j", (value) => {
      expect(isNoIndexBuild(value)).toBe(false);
    });
  });

  describe("given a value that turns the switch off", () => {
    it.each([
      "false",
      "FALSE",
      " 0 ",
    ])("leaves the build indexable for %j", (value) => {
      expect(isNoIndexBuild(value)).toBe(false);
    });
  });

  describe("given any other value", () => {
    it.each([
      "true",
      "1",
      "yes",
      "ture",
    ])("keeps the build out of search engines for %j", (value) => {
      expect(isNoIndexBuild(value)).toBe(true);
    });
  });
});
