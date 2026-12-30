import { describe, expect, it } from "vitest";

import { DEMOGRAPHICS_VALUES } from "@/constants/survey";

import { isUnderProbeAge } from "./isUnderProbeAge";

describe("isUnderProbeAge()", () => {
  describe("given the code of an age range", () => {
    it("is under the line in the youngest range only", () => {
      expect(DEMOGRAPHICS_VALUES.age.filter(isUnderProbeAge)).toEqual(["101"]);
    });
  });

  describe("given an exact age stored before the ranges", () => {
    it.each([
      ["13", true],
      ["15", true],
      ["16", false],
      ["42", false],
    ])("reads %s as the range it is in", (age, expected) => {
      expect(isUnderProbeAge(age)).toBe(expected);
    });
  });

  describe("given no age", () => {
    it("is not under the line", () => {
      expect(isUnderProbeAge(undefined)).toBe(false);
      expect(isUnderProbeAge("")).toBe(false);
    });
  });
});
