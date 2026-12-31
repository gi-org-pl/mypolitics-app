import { describe, expect, it } from "vitest";

import type { SurveySession } from "@/types/survey";
import { createSession } from "@/utils/survey/session/createSession";
import { createProbeSurvey } from "@/utils/vitest/survey/createProbeSurvey";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { openSessionQuestion } from "./openSessionQuestion";

describe("openSessionQuestion()", () => {
  const probe = createProbeSurvey();

  describe("given a new session", () => {
    it("opens the first question, with no cards in between", () => {
      const session = openSessionQuestion(probe, createSession(probe));

      expect(session.phase).toBe("questions");
      expect(session.entries).toEqual([]);
      expect(session.areCheckpointsOff).toBe(true);
    });

    it("asks for no categories in a survey that has them", () => {
      const survey = createSurvey();

      expect(createSession(survey).phase).toBe("category-select");
      expect(openSessionQuestion(survey, createSession(survey)).phase).toBe(
        "questions",
      );
    });
  });

  describe("given a session left in the middle", () => {
    it("opens the first question with no entry", () => {
      const session = createStartedSession(probe, 2);

      expect(openSessionQuestion(probe, session)).toEqual({
        ...session,
        areCheckpointsOff: true,
      });
    });
  });

  describe("given a session with every question done", () => {
    it("opens the last question again", () => {
      const session = openSessionQuestion(
        probe,
        createStartedSession(probe, 3),
      );

      expect(session.phase).toBe("questions");
      expect(session.entries.map(({ questionId }) => questionId)).toEqual([
        "p1",
        "p2",
      ]);
    });
  });

  describe("given a session past its questions", () => {
    it("starts a new one", () => {
      const session: SurveySession = {
        ...createStartedSession(probe, 3),
        phase: "results-calculation",
      };
      const opened = openSessionQuestion(probe, session);

      expect(opened.id).not.toBe(session.id);
      expect(opened.phase).toBe("questions");
      expect(opened.entries).toEqual([]);
      expect(opened.areCheckpointsOff).toBe(true);
    });
  });
});
