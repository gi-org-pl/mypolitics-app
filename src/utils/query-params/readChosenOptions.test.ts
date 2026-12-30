import { describe, expect, it } from "vitest";

import { readChosenOptions } from "./readChosenOptions";

const OPTIONS = [{ value: "a" }, { value: "b" }, { value: "c" }];

describe("readChosenOptions()", () => {
  describe("given a comma list", () => {
    it("keeps the known options once each, in the order of the options", () => {
      expect(readChosenOptions("c,x,a,c", OPTIONS)).toEqual(["a", "c"]);
    });
  });

  describe("given no value", () => {
    it("is empty", () => {
      expect(readChosenOptions(null, OPTIONS)).toEqual([]);
    });
  });
});
