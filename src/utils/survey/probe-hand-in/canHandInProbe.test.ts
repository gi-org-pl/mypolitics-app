import { describe, expect, it } from "vitest";

import { canHandInProbe } from "./canHandInProbe";

describe("canHandInProbe()", () => {
  describe("given demographics with an age", () => {
    it.each([
      ["101", false],
      ["102", true],
      ["107", true],
    ])("reads the range %s as %s", (age, expected) => {
      expect(
        canHandInProbe({ demographics: { age }, areDemographicsGiven: true }),
      ).toBe(expected);
    });
  });

  describe("given an age that is not known", () => {
    it("sends nothing on a guess", () => {
      expect(
        canHandInProbe({
          demographics: { age: "103" },
          areDemographicsGiven: false,
        }),
      ).toBe(false);
      expect(
        canHandInProbe({ demographics: {}, areDemographicsGiven: true }),
      ).toBe(false);
    });
  });
});
