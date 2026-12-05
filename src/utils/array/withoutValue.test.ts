import { describe, expect, it } from "vitest";

import { withoutValue } from "./withoutValue";

describe("withoutValue()", () => {
  describe("given a list holding the value, also twice", () => {
    it("returns the list without it, in order", () => {
      expect(withoutValue(["a", "b", "a", "c"], "a")).toEqual(["b", "c"]);
    });
  });

  describe("given a list without the value", () => {
    it("returns an equal list", () => {
      expect(withoutValue(["b"], "a")).toEqual(["b"]);
    });
  });
});
