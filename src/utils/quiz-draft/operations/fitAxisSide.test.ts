import { describe, expect, it } from "vitest";

import { fitAxisSide } from "./fitAxisSide";

describe("fitAxisSide()", () => {
  describe("given no limit, or an end within it", () => {
    it("keeps every orientation", () => {
      expect(fitAxisSide(["a", "b"], undefined)).toEqual(["a", "b"]);
      expect(fitAxisSide(["a"], 1)).toEqual(["a"]);
    });
  });

  describe("given an end over the limit", () => {
    it("keeps the chosen orientation", () => {
      expect(fitAxisSide(["a", "b", "c"], 1, "c")).toEqual(["c"]);
    });

    it("keeps the first ones when the choice is missing or not at that end", () => {
      expect(fitAxisSide(["a", "b"], 1)).toEqual(["a"]);
      expect(fitAxisSide(["a", "b"], 1, "x")).toEqual(["a"]);
    });
  });
});
