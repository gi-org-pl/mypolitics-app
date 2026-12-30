import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { skipQuestion } from "@/utils/survey/questions/skipQuestion";
import { COMPLETE_DEMOGRAPHICS } from "@/utils/vitest/survey/completeDemographics";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { forgetDemographics } from "./forgetDemographics";
import { rememberDemographics } from "./rememberDemographics";
import { withRememberedDemographics } from "./withRememberedDemographics";

describe("withRememberedDemographics()", () => {
  const survey = createSurvey();
  const skip = withRememberedDemographics(skipQuestion);

  beforeEach(() => rememberDemographics(COMPLETE_DEMOGRAPHICS));
  afterEach(() => localStorage.clear());

  it("goes past the demographics after the last question", () => {
    const session = skip(survey, createStartedSession(survey, 4), 3);

    expect(session.phase).toBe("results-calculation");
    expect(session.demographics).toEqual(COMPLETE_DEMOGRAPHICS);
    expect(session.checkpointRecord.timeSamples).toHaveLength(1);
  });

  it("stops at the demographics when nothing is remembered", () => {
    forgetDemographics();

    expect(skip(survey, createStartedSession(survey, 4)).phase).toBe(
      "demographics",
    );
  });

  it("leaves a session its action did not change, on the demographics too", () => {
    const onDemographics = createStartedSession(survey, 5);

    expect(skip(survey, onDemographics)).toBe(onDemographics);
  });
});
