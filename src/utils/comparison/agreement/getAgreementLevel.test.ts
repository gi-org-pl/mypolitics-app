import { describe, expect, it } from "vitest";

import { AgreementLevel } from "@/types/comparison";

import { getAgreementLevel } from "./getAgreementLevel";

describe("getAgreementLevel()", () => {
  describe("given a score", () => {
    it.each([
      [0, AgreementLevel.StrongDifference],
      [35, AgreementLevel.StrongDifference],
      [36, AgreementLevel.Difference],
      [45, AgreementLevel.Difference],
      [46, AgreementLevel.Even],
      [55, AgreementLevel.Even],
      [56, AgreementLevel.Agreement],
      [65, AgreementLevel.Agreement],
      [66, AgreementLevel.StrongAgreement],
      [100, AgreementLevel.StrongAgreement],
    ])("puts %i on the step %s", (score, level) => {
      expect(getAgreementLevel(score)).toBe(level);
    });
  });
});
