import { describe, expect, it } from "vitest";

import {
  type SurveyPhase,
  SurveyResultState,
  type SurveySession,
} from "@/types/survey";
import { setSessionCategories } from "@/utils/survey/categories/setSessionCategories";
import { showSessionCheckpoint } from "@/utils/survey/checkpoints/showSessionCheckpoint";
import { leaveSessionDemographics } from "@/utils/survey/demographics/leaveSessionDemographics";
import { createSession } from "@/utils/survey/session/createSession";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";
import { canStepBack } from "./canStepBack";

const RESULT_STATES: SurveyResultState[] = [
  SurveyResultState.NotSent,
  SurveyResultState.Sending,
  SurveyResultState.Created,
  SurveyResultState.Calculated,
  SurveyResultState.Failed,
];

describe("canStepBack()", () => {
  const survey = createSurvey();
  const onDemographics = createStartedSession(survey, 5);

  describe("given a phase with something behind it", () => {
    it("can step back on a question once one is done", () => {
      expect(canStepBack(createStartedSession(survey, 1))).toBe(true);
      expect(canStepBack(createStartedSession(survey, 4))).toBe(true);
    });

    it("can step back on demographics and on e-mail capture", () => {
      const onEmail = leaveSessionDemographics(survey, onDemographics, false, {
        isEmailSendingSetUp: true,
      });

      expect(onEmail.phase).toBe("email-capture");
      expect(canStepBack(onDemographics)).toBe(true);
      expect(canStepBack(onEmail)).toBe(true);
    });
  });

  describe("given the survey of a study after the questions", () => {
    it.each([
      "probe-offer",
      "probe",
      "demographics-check",
    ] satisfies SurveyPhase[])("can step back on %s", (phase) => {
      expect(canStepBack({ ...onDemographics, phase })).toBe(true);
    });
  });

  describe("given a phase with nothing to go back to", () => {
    it("cannot step back on category select, on the first question, on a card or in results calculation", () => {
      const onCategorySelect = setSessionCategories(
        survey,
        createSession(survey),
        ["economy"],
      );
      const onCard = showSessionCheckpoint(
        survey,
        createStartedSession(survey, 2),
        "card",
      );
      const calculating = leaveSessionDemographics(
        survey,
        onDemographics,
        false,
        { isEmailSendingSetUp: false },
      );

      expect(onCard.phase).toBe("checkpoints");
      expect(calculating.phase).toBe("results-calculation");
      expect(canStepBack(onCategorySelect)).toBe(false);
      expect(canStepBack(createStartedSession(survey))).toBe(false);
      expect(canStepBack(onCard)).toBe(false);
      expect(canStepBack(calculating)).toBe(false);
    });

    it("cannot step back from results calculation in any result state", () => {
      for (const resultState of RESULT_STATES) {
        const session: SurveySession = {
          ...onDemographics,
          phase: "results-calculation",
          resultState,
        };

        expect(canStepBack(session)).toBe(false);
      }
    });

    it("cannot step back from short results", () => {
      expect(canStepBack({ ...onDemographics, phase: "short-results" })).toBe(
        false,
      );
    });
  });
});
