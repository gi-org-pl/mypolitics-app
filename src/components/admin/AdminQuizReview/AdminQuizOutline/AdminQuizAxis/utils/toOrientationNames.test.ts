import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";

import { toOrientationNames } from "./toOrientationNames";

const ORIENTATIONS = [
  createOrientation("a", "Miasto pieszych"),
  createOrientation("b", "Miasto kierowców"),
  createOrientation("c"),
];

describe("toOrientationNames()", () => {
  it("joins the names in the order of the ids", () => {
    expect(toOrientationNames(["b", "a"], ORIENTATIONS)).toBe(
      "Miasto kierowców, Miasto pieszych",
    );
  });

  it("leaves out an orientation without a name or not in the quiz", () => {
    expect(toOrientationNames(["c", "x", "a"], ORIENTATIONS)).toBe(
      "Miasto pieszych",
    );
  });

  it("is empty for no ids", () => {
    expect(toOrientationNames([], ORIENTATIONS)).toBe("");
  });
});
