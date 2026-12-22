import { describe, expect, it } from "vitest";

import { leaveSessionDemographics } from "@/utils/survey/demographics/leaveSessionDemographics";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { showSessionShortResults } from "./showSessionShortResults";

describe("showSessionShortResults()", () => {
  const survey = createSurvey();
  const onDemographics = createStartedSession(survey, 5);
  const calculating = leaveSessionDemographics(survey, onDemographics, false, {
    isEmailSendingSetUp: false,
  });

  describe("when the session is in results calculation", () => {
    it("moves on to the short results and changes nothing else", () => {
      expect(showSessionShortResults(survey, calculating)).toEqual({
        ...calculating,
        phase: "short-results",
      });
    });
  });

  describe("when the session is anywhere else", () => {
    it("changes nothing", () => {
      const onQuestions = createStartedSession(survey, 2);
      const onShortResults = showSessionShortResults(survey, calculating);

      for (const session of [onQuestions, onDemographics, onShortResults]) {
        expect(showSessionShortResults(survey, session)).toBe(session);
      }
    });
  });
});
