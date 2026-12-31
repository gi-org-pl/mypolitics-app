import { describe, expect, it } from "vitest";

import { SurveyResultState, type SurveySession } from "@/types/survey";
import { confirmSessionCategories } from "@/utils/survey/categories/confirmSessionCategories";
import { setSessionCategories } from "@/utils/survey/categories/setSessionCategories";
import { showSessionCheckpoint } from "@/utils/survey/checkpoints/showSessionCheckpoint";
import { leaveSessionDemographics } from "@/utils/survey/demographics/leaveSessionDemographics";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";
import { canReset } from "./canReset";
import { createSession } from "./createSession";

describe("canReset()", () => {
  const survey = createSurvey();
  const onDemographics = createStartedSession(survey, 5);

  describe("given a session on category select", () => {
    it("cannot reset on category select, even with categories picked", () => {
      const session = createSession(survey);

      expect(canReset(session)).toBe(false);
      expect(canReset(setSessionCategories(survey, session, ["economy"]))).toBe(
        false,
      );
    });
  });

  describe("given a session on the questions", () => {
    it("cannot reset on the first question with nothing to clear", () => {
      const withoutCategorySelect = createSurvey({ categories: [] });

      expect(canReset(createSession(withoutCategorySelect))).toBe(false);
      expect(canReset(createStartedSession(survey))).toBe(false);
    });

    it("can reset on the first question after categories were confirmed", () => {
      const session = confirmSessionCategories(
        survey,
        setSessionCategories(survey, createSession(survey), ["economy"]),
      );

      expect(session.entries).toEqual([]);
      expect(canReset(session)).toBe(true);
    });

    it("can reset once a question is done, answered or skipped", () => {
      expect(canReset(createStartedSession(survey, 1))).toBe(true);
      expect(canReset(createStartedSession(survey, 4))).toBe(true);
    });

    it("does not count categories that were never confirmed", () => {
      const session: SurveySession = {
        ...createStartedSession(survey),
        prioritizedCategoryIds: ["economy"],
        areCategoriesConfirmed: false,
      };

      expect(canReset(session)).toBe(false);
    });
  });

  describe("given a session on a card or on a closing card", () => {
    it("can reset on a card, on demographics and on e-mail capture", () => {
      const onCard = showSessionCheckpoint(
        survey,
        createStartedSession(survey, 1),
        "card",
      );
      const onEmail = leaveSessionDemographics(survey, onDemographics, false, {
        isEmailSendingSetUp: true,
      });

      expect(canReset(onCard)).toBe(true);
      expect(canReset(onDemographics)).toBe(true);
      expect(canReset(onEmail)).toBe(true);
    });
  });

  describe("given the survey of a study after the questions", () => {
    it("can reset on its offer and after it, and not in the middle of it", () => {
      const probe = { surveyId: "probe", isAccepted: true };

      expect(canReset({ ...onDemographics, phase: "probe-offer", probe })).toBe(
        true,
      );
      expect(canReset({ ...onDemographics, phase: "probe", probe })).toBe(
        false,
      );
      expect(
        canReset({ ...onDemographics, phase: "demographics-check", probe }),
      ).toBe(true);
    });
  });

  describe("given a session in results calculation", () => {
    it("can reset in results calculation only when it has failed", () => {
      const states: [SurveyResultState, boolean][] = [
        [SurveyResultState.NotSent, false],
        [SurveyResultState.Sending, false],
        [SurveyResultState.Created, false],
        [SurveyResultState.Calculated, false],
        [SurveyResultState.Failed, true],
      ];

      for (const [resultState, expected] of states) {
        const session: SurveySession = {
          ...onDemographics,
          phase: "results-calculation",
          resultState,
        };

        expect(canReset(session)).toBe(expected);
      }
    });
  });

  describe("given a session on short results", () => {
    it("cannot reset, even when the result state says failed", () => {
      expect(canReset({ ...onDemographics, phase: "short-results" })).toBe(
        false,
      );
      expect(
        canReset({
          ...onDemographics,
          phase: "short-results",
          resultState: SurveyResultState.Failed,
        }),
      ).toBe(false);
    });
  });
});
