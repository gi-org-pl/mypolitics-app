import { describe, expect, it } from "vitest";

import { COMPLETE_DEMOGRAPHICS } from "@/utils/vitest/survey/completeDemographics";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { fillSessionDemographics } from "./fillSessionDemographics";

describe("fillSessionDemographics()", () => {
  const survey = createSurvey();
  const onDemographics = createStartedSession(survey, 5);

  it.each([
    [false, "results-calculation"],
    [true, "email-capture"],
  ])(
    "gives the remembered values and goes on, with sending set up: %s to %s",
    (isEmailSendingSetUp, phase) => {
      expect(
        fillSessionDemographics(survey, onDemographics, COMPLETE_DEMOGRAPHICS, {
          isEmailSendingSetUp,
        }),
      ).toEqual({
        ...onDemographics,
        demographics: COMPLETE_DEMOGRAPHICS,
        areDemographicsGiven: true,
        phase,
      });
    },
  );

  it("stays when nothing is remembered", () => {
    expect(fillSessionDemographics(survey, onDemographics, undefined)).toBe(
      onDemographics,
    );
  });

  it("changes nothing before the last question", () => {
    const onQuestions = createStartedSession(survey, 4);

    expect(
      fillSessionDemographics(survey, onQuestions, COMPLETE_DEMOGRAPHICS),
    ).toBe(onQuestions);
  });
});
