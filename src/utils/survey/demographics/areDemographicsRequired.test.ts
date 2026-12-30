import { describe, expect, it } from "vitest";

import { areDemographicsRequired } from "./areDemographicsRequired";

describe("areDemographicsRequired()", () => {
  describe("given a quiz the survey of a study was taken in", () => {
    it("are", () => {
      expect(
        areDemographicsRequired({
          probe: { surveyId: "probe", isAccepted: true },
        }),
      ).toBe(true);
    });
  });

  describe("given a quiz without it", () => {
    it("are not", () => {
      expect(areDemographicsRequired({ probe: undefined })).toBe(false);
      expect(
        areDemographicsRequired({
          probe: { surveyId: "probe", isAccepted: false },
        }),
      ).toBe(false);
    });
  });
});
