import { describe, expect, it } from "vitest";

import { SURVEY_PHASES } from "@/constants/survey";
import type { SurveySession } from "@/types/survey";
import { turnSessionCheckpointsOff } from "@/utils/survey/checkpoints/turnSessionCheckpointsOff";
import { leaveSessionDemographics } from "@/utils/survey/demographics/leaveSessionDemographics";
import { setSessionDemographics } from "@/utils/survey/demographics/setSessionDemographics";

import { createSession } from "@/utils/survey/session/createSession";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";
import { createSurveyCategory } from "@/utils/vitest/survey/createSurveyCategory";
import { isPhaseInSession } from "./isPhaseInSession";

const EMAIL_ON = { isEmailSendingSetUp: true };
const EMAIL_OFF = { isEmailSendingSetUp: false };

describe("isPhaseInSession()", () => {
  const survey = createSurvey();
  const session = createSession(survey);
  const withAge = (age?: string): SurveySession =>
    setSessionDemographics(survey, createStartedSession(survey, 5), { age });

  describe("given the category select phase", () => {
    it("has category-select only with two or more visible categories", () => {
      const withOne = createSurvey({
        categories: [
          createSurveyCategory("only"),
          createSurveyCategory("hidden", { isHidden: true }),
        ],
      });
      const withNone = createSurvey({ categories: [] });

      expect(
        isPhaseInSession("category-select", survey, session, EMAIL_OFF),
      ).toBe(true);
      expect(
        isPhaseInSession(
          "category-select",
          withOne,
          createSession(withOne),
          EMAIL_OFF,
        ),
      ).toBe(false);
      expect(
        isPhaseInSession(
          "category-select",
          withNone,
          createSession(withNone),
          EMAIL_OFF,
        ),
      ).toBe(false);
    });
  });

  describe("given a phase every session has", () => {
    it("always has questions, demographics, results-calculation and short-results", () => {
      const bare = createSurvey({ categories: [] });
      const optedOut = turnSessionCheckpointsOff(bare, createSession(bare));

      for (const phase of [
        "questions",
        "demographics",
        "results-calculation",
        "short-results",
      ] as const) {
        expect(isPhaseInSession(phase, survey, session, EMAIL_ON)).toBe(true);
        expect(isPhaseInSession(phase, bare, optedOut, EMAIL_OFF)).toBe(true);
      }
    });
  });

  describe("given the question whether the remembered demographics are still right", () => {
    it("is there only for a survey of a study that was taken", () => {
      const isInSession = (probe: SurveySession["probe"]) =>
        isPhaseInSession(
          "demographics-check",
          survey,
          { ...session, probe },
          EMAIL_OFF,
        );

      expect(isInSession({ surveyId: "probe", isAccepted: true })).toBe(true);
      expect(isInSession({ surveyId: "probe", isAccepted: false })).toBe(false);
      expect(isInSession(undefined)).toBe(false);
    });
  });

  describe("given the checkpoints phase", () => {
    it("has checkpoints until they are turned off", () => {
      expect(isPhaseInSession("checkpoints", survey, session, EMAIL_OFF)).toBe(
        true,
      );
      expect(
        isPhaseInSession(
          "checkpoints",
          survey,
          turnSessionCheckpointsOff(survey, session),
          EMAIL_OFF,
        ),
      ).toBe(false);
    });
  });

  describe("given the e-mail capture phase", () => {
    it("has no email-capture while sending is not set up", () => {
      expect(
        isPhaseInSession("email-capture", survey, session, EMAIL_OFF),
      ).toBe(false);
      expect(
        isPhaseInSession("email-capture", survey, withAge("30"), EMAIL_OFF),
      ).toBe(false);
    });

    it("has no email-capture for an age under 18, whichever way demographics was left", () => {
      const minor = setSessionDemographics(
        survey,
        createStartedSession(survey, 5),
        {
          age: "102",
          gender: "female",
          residenceAreaSize: "village",
          education: "primary",
        },
      );
      const given = leaveSessionDemographics(survey, minor, true, EMAIL_ON);
      const skipped = leaveSessionDemographics(survey, minor, false, EMAIL_ON);

      expect(given.areDemographicsGiven).toBe(true);
      expect(skipped.areDemographicsGiven).toBe(false);
      expect(isPhaseInSession("email-capture", survey, given, EMAIL_ON)).toBe(
        false,
      );
      expect(isPhaseInSession("email-capture", survey, skipped, EMAIL_ON)).toBe(
        false,
      );
    });

    it("has no email-capture for the age ranges under 18", () => {
      for (const age of ["101", "102"]) {
        expect(
          isPhaseInSession("email-capture", survey, withAge(age), EMAIL_ON),
        ).toBe(false);
      }
    });

    it("has email-capture for the age ranges of 18 or more, and for no age", () => {
      for (const age of ["103", "104", "105", "106", "107", undefined]) {
        expect(
          isPhaseInSession("email-capture", survey, withAge(age), EMAIL_ON),
        ).toBe(true);
      }

      expect(isPhaseInSession("email-capture", survey, session, EMAIL_ON)).toBe(
        true,
      );
    });

    it("counts an age that is no range as no age", () => {
      const odd: SurveySession = { ...session, demographics: { age: "" } };

      expect(isPhaseInSession("email-capture", survey, odd, EMAIL_ON)).toBe(
        true,
      );
    });
  });

  describe("given the phases of the survey of a study", () => {
    const withProbe = (isAccepted: boolean): SurveySession => ({
      ...session,
      probe: { surveyId: "probe", isAccepted },
    });

    it("has the offer only when a survey was offered", () => {
      expect(isPhaseInSession("probe-offer", survey, session, EMAIL_ON)).toBe(
        false,
      );
      expect(
        isPhaseInSession("probe-offer", survey, withProbe(false), EMAIL_ON),
      ).toBe(true);
    });

    it("has the survey only when the offer was taken", () => {
      expect(isPhaseInSession("probe", survey, session, EMAIL_ON)).toBe(false);
      expect(
        isPhaseInSession("probe", survey, withProbe(false), EMAIL_ON),
      ).toBe(false);
      expect(isPhaseInSession("probe", survey, withProbe(true), EMAIL_ON)).toBe(
        true,
      );
    });
  });

  describe("given each phase of the list", () => {
    it("has them all in a session that took the survey of a study", () => {
      const taken = {
        ...session,
        probe: { surveyId: "probe", isAccepted: true },
      };

      expect(
        SURVEY_PHASES.filter(
          (phase) => !isPhaseInSession(phase, survey, taken, EMAIL_ON),
        ),
      ).toEqual([]);
    });
  });
});
