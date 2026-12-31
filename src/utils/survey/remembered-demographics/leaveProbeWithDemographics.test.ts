import { afterEach, describe, expect, it } from "vitest";

import { REMEMBERED_DEMOGRAPHICS_STORAGE_KEY } from "@/constants/survey";
import type { SurveySession } from "@/types/survey";
import { COMPLETE_DEMOGRAPHICS } from "@/utils/vitest/survey/completeDemographics";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { forgetDemographics } from "./forgetDemographics";
import { leaveProbeWithDemographics } from "./leaveProbeWithDemographics";
import { rememberDemographics } from "./rememberDemographics";

const survey = createSurvey();
const onProbe: SurveySession = {
  ...createStartedSession(survey, 5),
  phase: "probe",
  probe: { surveyId: "probe", isAccepted: true },
};

const storeElsewhere = (text: string) =>
  localStorage.setItem(REMEMBERED_DEMOGRAPHICS_STORAGE_KEY, text);

describe("leaveProbeWithDemographics()", () => {
  afterEach(forgetDemographics);

  it("asks about demographics of an earlier visit, and fills none of them in", () => {
    storeElsewhere(JSON.stringify(COMPLETE_DEMOGRAPHICS));

    expect(leaveProbeWithDemographics(survey, onProbe)).toEqual({
      ...onProbe,
      phase: "demographics-check",
    });
  });

  it("asks when another tab changed what was given on this visit", () => {
    rememberDemographics(COMPLETE_DEMOGRAPHICS);
    storeElsewhere(JSON.stringify({ ...COMPLETE_DEMOGRAPHICS, age: "107" }));

    expect(leaveProbeWithDemographics(survey, onProbe).phase).toBe(
      "demographics-check",
    );
  });

  it("uses demographics given on this visit without asking", () => {
    rememberDemographics(COMPLETE_DEMOGRAPHICS);

    const session = leaveProbeWithDemographics(survey, onProbe);

    expect(session.phase).toBe("results-calculation");
    expect(session.demographics).toEqual(COMPLETE_DEMOGRAPHICS);
  });

  it.each([
    ["nothing", undefined],
    ["something that cannot be read", "{"],
  ])("opens the form when %s is remembered", (_name, text) => {
    if (text) storeElsewhere(text);

    expect(leaveProbeWithDemographics(survey, onProbe).phase).toBe(
      "demographics",
    );
  });

  it("leaves a session that is not in the survey as it is", () => {
    storeElsewhere(JSON.stringify(COMPLETE_DEMOGRAPHICS));
    const onQuestion = createStartedSession(survey, 2);

    expect(leaveProbeWithDemographics(survey, onQuestion)).toBe(onQuestion);
  });
});
