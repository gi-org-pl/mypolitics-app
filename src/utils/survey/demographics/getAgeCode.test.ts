import { describe, expect, it } from "vitest";

import { getAgeCode } from "./getAgeCode";

describe("getAgeCode()", () => {
  describe("given a code of an age range", () => {
    it.each(["101", "102", "103", "104", "105", "106", "107"])(
      "keeps %s",
      (code) => {
        expect(getAgeCode(code)).toBe(code);
      },
    );
  });

  describe("given an exact age stored before the ranges", () => {
    it.each([
      ["13", "101"],
      ["15", "101"],
      ["16", "102"],
      ["17", "102"],
      ["18", "103"],
      ["29", "103"],
      ["30", "104"],
      ["39", "104"],
      ["40", "105"],
      ["49", "105"],
      ["50", "106"],
      ["59", "106"],
      ["60", "107"],
      ["99", "107"],
    ])("turns %s into %s", (age, code) => {
      expect(getAgeCode(age)).toBe(code);
    });
  });

  describe("given anything else", () => {
    it.each([
      ["a number", 34],
      ["a number as a code", 103],
      ["nothing", undefined],
      ["an empty text", ""],
      ["an age under 13", "12"],
      ["the age between the ages and the codes", "100"],
      ["an age over 107", "108"],
      ["an age with spaces", " 42"],
      ["an age with a leading zero", "042"],
      ["a decimal age", "42.5"],
      ["a range written as text", "18_24"],
    ])("has no code for %s", (_, value) => {
      expect(getAgeCode(value)).toBeUndefined();
    });
  });
});
