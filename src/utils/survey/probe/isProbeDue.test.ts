import { describe, expect, it } from "vitest";

import type { SurveySession } from "@/types/survey";
import { createSession } from "@/utils/survey/session/createSession";
import { createNineQuestionSurvey } from "@/utils/vitest/survey/createNineQuestionSurvey";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { isProbeDue } from "./isProbeDue";

describe("isProbeDue()", () => {
  const survey = createNineQuestionSurvey();

  describe("given a quiz being answered", () => {
    it("is due from five questions before the end", () => {
      expect(isProbeDue(survey, createStartedSession(survey, 3))).toBe(false);
      expect(isProbeDue(survey, createStartedSession(survey, 4))).toBe(true);
      expect(isProbeDue(survey, createStartedSession(survey, 8))).toBe(true);
    });

    it("is due on a card between the last questions as well", () => {
      const onCard: SurveySession = {
        ...createStartedSession(survey, 5),
        phase: "checkpoints",
      };

      expect(isProbeDue(survey, onCard)).toBe(true);
    });
  });

  describe("given a short quiz that was not started", () => {
    it("is not due while the categories are chosen", () => {
      const short = createSurvey();

      expect(isProbeDue(short, createSession(short))).toBe(false);
    });
  });

  describe("given a session past its questions", () => {
    const onDemographics = createStartedSession(survey, 9);

    it("is not due when nothing was offered", () => {
      expect(isProbeDue(survey, onDemographics)).toBe(false);
    });

    it("is due when a survey was offered, so that it is there after a reload", () => {
      expect(
        isProbeDue(survey, {
          ...onDemographics,
          probe: { surveyId: "probe", isAccepted: true },
        }),
      ).toBe(true);
    });
  });
});
