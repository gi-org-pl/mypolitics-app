import { describe, expect, it } from "vitest";

import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { leaveSessionProbe } from "./leaveSessionProbe";

describe("leaveSessionProbe()", () => {
  const survey = createSurvey();
  const onDemographics = createStartedSession(survey, 5);

  describe("given the survey of the study on screen", () => {
    it("goes on to the demographics and keeps that it was taken", () => {
      const probe = { surveyId: "probe", isAccepted: true };

      expect(
        leaveSessionProbe(survey, { ...onDemographics, phase: "probe", probe }),
      ).toEqual({ ...onDemographics, probe });
    });
  });

  describe("given another phase", () => {
    it("changes nothing", () => {
      const session = createStartedSession(survey, 2);

      expect(leaveSessionProbe(survey, session)).toBe(session);
    });
  });
});
