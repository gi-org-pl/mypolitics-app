import { describe, expect, it } from "vitest";

import { createProbeSurvey } from "@/utils/vitest/survey/createProbeSurvey";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { buildProbeInput } from "./buildProbeInput";

describe("buildProbeInput()", () => {
  describe("given the sessions of a quiz and of the survey taken in it", () => {
    const survey = createSurvey();
    const probe = createProbeSurvey();
    const session = {
      ...createStartedSession(survey, 5),
      demographics: {
        age: "103",
        gender: "female",
        residenceAreaSize: "village",
        education: "higher",
      },
      areDemographicsGiven: true,
    };
    const probeSession = {
      ...createStartedSession(probe, 0),
      entries: [{ questionId: "p1", answerId: "p1-a2" }, { questionId: "p2" }],
    };
    const input = buildProbeInput(probe, probeSession, session);

    it("sends the answers under the survey and the session of their own", () => {
      expect(input).toMatchObject({
        surveyId: probe.id,
        sessionId: probeSession.id,
        prioritizedCategories: [],
        answers: [{ questionId: "p1", answerId: "p1-a2" }],
      });
    });

    it("takes the demographics of the quiz", () => {
      expect(input.demographics).toMatchObject({ age: 103, gender: "female" });
    });

    it("names neither the quiz nor its session", () => {
      const sent = JSON.stringify(input);

      expect(Object.keys(input).sort()).toEqual([
        "answers",
        "demographics",
        "prioritizedCategories",
        "sessionId",
        "surveyId",
      ]);
      expect(sent).not.toContain(session.id);
      expect(sent).not.toContain(`"${survey.id}"`);
    });
  });
});
