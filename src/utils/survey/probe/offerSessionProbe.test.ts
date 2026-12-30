import { describe, expect, it } from "vitest";

import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { offerSessionProbe } from "./offerSessionProbe";

const PROBE = { id: "probe", projectId: "probe-project" };

describe("offerSessionProbe()", () => {
  const survey = createSurvey();
  const onDemographics = createStartedSession(survey, 5);

  describe("given a session with every question done", () => {
    it("puts the offer before the demographics, not taken yet", () => {
      expect(offerSessionProbe(survey, onDemographics, PROBE)).toEqual({
        ...onDemographics,
        phase: "probe-offer",
        probe: {
          surveyId: "probe",
          projectId: "probe-project",
          isAccepted: false,
        },
      });
    });
  });

  describe("given a session it is not the time for", () => {
    it("changes nothing with a question open", () => {
      const session = createStartedSession(survey, 4);

      expect(offerSessionProbe(survey, session, PROBE)).toBe(session);
    });

    it("does not offer a second time", () => {
      const session = {
        ...onDemographics,
        probe: { surveyId: "probe", isAccepted: false },
      };

      expect(offerSessionProbe(survey, session, PROBE)).toBe(session);
    });
  });
});
