import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";

import { toAxisLabel } from "./toAxisLabel";

const left = createOrientation("left", "Lewica");
const right = createOrientation("right");

describe("toAxisLabel()", () => {
  describe("given a two-sided axis", () => {
    it("prints both sides with their values", () => {
      expect(
        toAxisLabel({
          id: "axis",
          kind: "two-sided",
          answered: 2,
          start: { orientation: left, value: 75 },
          end: { orientation: right, value: 25 },
          lean: -50,
          leadingSide: "start",
        }),
      ).toBe("Lewica 75.0% / right 25.0%");
    });
  });

  describe("given an axis with one side", () => {
    it("prints that side", () => {
      expect(
        toAxisLabel({
          id: "axis",
          kind: "single",
          answered: 0,
          entry: { orientation: left },
        }),
      ).toBe("Lewica -");
    });
  });
});
