import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";

import { describeAxis } from "./describeAxis";

const start = { orientation: createOrientation("a", "Lewica"), value: 30 };
const end = { orientation: createOrientation("b", "Prawica"), value: 10 };

describe("describeAxis()", () => {
  describe("given two sides", () => {
    it("says the numbers of the bar, by its scale", () => {
      expect(describeAxis(start, end)).toBe("Lewica 75%, Prawica 25%");
      expect(describeAxis(start, end, "separate")).toBe(
        "Lewica 30%, Prawica 10%",
      );
    });
  });

  describe("given two sides without points", () => {
    it("shares nothing between them", () => {
      expect(describeAxis({ ...start, value: 0 }, { ...end, value: 0 })).toBe(
        "Lewica 0%, Prawica 0%",
      );
    });
  });

  describe("given one side", () => {
    it("says its own percent", () => {
      expect(describeAxis(start)).toBe("Lewica 30%");
    });
  });
});
