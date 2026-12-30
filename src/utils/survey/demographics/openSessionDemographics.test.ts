import { describe, expect, it } from "vitest";

import type { SurveySession } from "@/types/survey";
import { COMPLETE_DEMOGRAPHICS } from "@/utils/vitest/survey/completeDemographics";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { openSessionDemographics } from "./openSessionDemographics";

const survey = createSurvey();
const done = createStartedSession(survey, 5);

describe("openSessionDemographics()", () => {
  it("opens the form with nothing in it", () => {
    const onCheck: SurveySession = {
      ...done,
      phase: "demographics-check",
      demographics: COMPLETE_DEMOGRAPHICS,
      areDemographicsGiven: true,
    };

    expect(openSessionDemographics(survey, onCheck)).toEqual({
      ...onCheck,
      phase: "demographics",
      demographics: {},
      areDemographicsGiven: false,
    });
  });

  it("leaves a session in another phase as it is", () => {
    expect(openSessionDemographics(survey, done)).toBe(done);
  });
});
