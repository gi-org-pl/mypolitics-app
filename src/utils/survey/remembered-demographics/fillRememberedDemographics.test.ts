import { afterEach, describe, expect, it } from "vitest";

import { COMPLETE_DEMOGRAPHICS } from "@/utils/vitest/survey/completeDemographics";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { fillRememberedDemographics } from "./fillRememberedDemographics";
import { rememberDemographics } from "./rememberDemographics";

describe("fillRememberedDemographics()", () => {
  const survey = createSurvey();
  const onDemographics = {
    ...createStartedSession(survey),
    phase: "demographics" as const,
  };

  afterEach(() => localStorage.clear());

  describe("given demographics remembered in the browser", () => {
    it("goes past the demographics with them", () => {
      rememberDemographics(COMPLETE_DEMOGRAPHICS);

      expect(fillRememberedDemographics(survey, onDemographics)).toMatchObject({
        phase: "results-calculation",
        areDemographicsGiven: true,
        demographics: COMPLETE_DEMOGRAPHICS,
      });
    });

    it("leaves a session alone while something else is on screen", () => {
      rememberDemographics(COMPLETE_DEMOGRAPHICS);

      const onOffer = { ...onDemographics, phase: "probe-offer" as const };

      expect(fillRememberedDemographics(survey, onOffer)).toBe(onOffer);
    });
  });

  describe("given nothing remembered", () => {
    it("stays, so that the person is asked", () => {
      expect(fillRememberedDemographics(survey, onDemographics)).toBe(
        onDemographics,
      );
    });
  });
});
