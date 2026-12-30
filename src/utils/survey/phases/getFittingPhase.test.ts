import { describe, expect, it } from "vitest";

import type { SurveyPhase, SurveySession } from "@/types/survey";
import { createSession } from "@/utils/survey/session/createSession";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";
import { getFittingPhase } from "./getFittingPhase";

const EMAIL_ON = { isEmailSendingSetUp: true };
const EMAIL_OFF = { isEmailSendingSetUp: false };

const withCard = (session: SurveySession): SurveySession => ({
  ...session,
  checkpointRecord: { ...session.checkpointRecord, cardsShown: ["card"] },
});

describe("getFittingPhase()", () => {
  const survey = createSurvey();
  const fresh = createSession(survey);
  const midway = createStartedSession(survey, 2);
  const done = createStartedSession(survey, 5);

  describe("given a phase the entries allow", () => {
    it("keeps category select in a session with no entries", () => {
      expect(getFittingPhase(survey, fresh, "category-select", EMAIL_OFF)).toBe(
        "category-select",
      );
    });

    it("keeps the questions while a question is open", () => {
      expect(getFittingPhase(survey, fresh, "questions", EMAIL_OFF)).toBe(
        "questions",
      );
      expect(getFittingPhase(survey, midway, "questions", EMAIL_OFF)).toBe(
        "questions",
      );
    });

    it("keeps a card phase that has a card on record", () => {
      expect(
        getFittingPhase(survey, withCard(midway), "checkpoints", EMAIL_OFF),
      ).toBe("checkpoints");
    });

    it("keeps the closing phases when every question is done", () => {
      expect(getFittingPhase(survey, done, "demographics", EMAIL_ON)).toBe(
        "demographics",
      );
      expect(getFittingPhase(survey, done, "email-capture", EMAIL_ON)).toBe(
        "email-capture",
      );
      expect(
        getFittingPhase(survey, done, "results-calculation", EMAIL_ON),
      ).toBe("results-calculation");
    });

    it("keeps the survey of a study that was taken, and its offer", () => {
      const taken = {
        ...done,
        probe: { surveyId: "probe", isAccepted: true },
      };

      expect(getFittingPhase(survey, taken, "probe", EMAIL_OFF)).toBe("probe");
      expect(getFittingPhase(survey, taken, "probe-offer", EMAIL_OFF)).toBe(
        "probe-offer",
      );
    });

    it("does not read the phase of the session it is handed", () => {
      expect(done.phase).toBe("demographics");
      expect(
        getFittingPhase(survey, done, "results-calculation", EMAIL_OFF),
      ).toBe("results-calculation");
      expect(getFittingPhase(survey, done, "short-results", EMAIL_OFF)).toBe(
        "short-results",
      );
    });
  });

  describe("given a phase the entries do not allow", () => {
    it("repairs category select with entries", () => {
      expect(
        getFittingPhase(survey, midway, "category-select", EMAIL_OFF),
      ).toBe("questions");
      expect(getFittingPhase(survey, done, "category-select", EMAIL_OFF)).toBe(
        "demographics",
      );
    });

    it("repairs the questions with no question open", () => {
      expect(getFittingPhase(survey, done, "questions", EMAIL_OFF)).toBe(
        "demographics",
      );
    });

    it("repairs a card with no question open, with no card on record or with no question done", () => {
      expect(
        getFittingPhase(survey, withCard(done), "checkpoints", EMAIL_OFF),
      ).toBe("demographics");
      expect(getFittingPhase(survey, midway, "checkpoints", EMAIL_OFF)).toBe(
        "questions",
      );
      expect(
        getFittingPhase(
          survey,
          withCard(createStartedSession(survey)),
          "checkpoints",
          EMAIL_OFF,
        ),
      ).toBe("questions");
    });

    it.each<[SurveyPhase]>([
      ["demographics"],
      ["email-capture"],
      ["results-calculation"],
      ["short-results"],
    ])("repairs %s with open questions", (phase) => {
      expect(getFittingPhase(survey, midway, phase, EMAIL_ON)).toBe(
        "questions",
      );
      expect(getFittingPhase(survey, fresh, phase, EMAIL_ON)).toBe("questions");
    });
  });

  describe("given no phase", () => {
    it("is the questions when a question is open, demographics when none is", () => {
      expect(getFittingPhase(survey, fresh, undefined, EMAIL_ON)).toBe(
        "questions",
      );
      expect(getFittingPhase(survey, midway, undefined, EMAIL_ON)).toBe(
        "questions",
      );
      expect(getFittingPhase(survey, done, undefined, EMAIL_ON)).toBe(
        "demographics",
      );
    });
  });

  describe("given a phase that is not part of the session", () => {
    it("repairs category select in a quiz that no longer has that phase", () => {
      const withoutCategorySelect = createSurvey({ categories: [] });

      expect(
        getFittingPhase(
          withoutCategorySelect,
          createSession(withoutCategorySelect),
          "category-select",
          EMAIL_OFF,
        ),
      ).toBe("questions");
    });

    it("repairs the survey of a study that was not taken, and its offer when there was none", () => {
      const passed = {
        ...done,
        probe: { surveyId: "probe", isAccepted: false },
      };

      expect(getFittingPhase(survey, passed, "probe", EMAIL_OFF)).toBe(
        "demographics",
      );
      expect(getFittingPhase(survey, done, "probe-offer", EMAIL_OFF)).toBe(
        "demographics",
      );
    });

    it("repairs the survey of a study while a question is open", () => {
      const taken = {
        ...midway,
        probe: { surveyId: "probe", isAccepted: true },
      };

      expect(getFittingPhase(survey, taken, "probe", EMAIL_OFF)).toBe(
        "questions",
      );
    });

    it("repairs a card while checkpoints are off", () => {
      const optedOut = { ...withCard(midway), areCheckpointsOff: true };

      expect(getFittingPhase(survey, optedOut, "checkpoints", EMAIL_OFF)).toBe(
        "questions",
      );
    });

    it("moves e-mail capture to demographics while sending is not set up", () => {
      expect(getFittingPhase(survey, done, "email-capture", EMAIL_OFF)).toBe(
        "demographics",
      );
    });

    it("moves e-mail capture to demographics for an age under 18", () => {
      const minor = { ...done, demographics: { age: "102" } };
      const adult = { ...done, demographics: { age: "103" } };

      expect(getFittingPhase(survey, minor, "email-capture", EMAIL_ON)).toBe(
        "demographics",
      );
      expect(getFittingPhase(survey, adult, "email-capture", EMAIL_ON)).toBe(
        "email-capture",
      );
    });
  });
});
