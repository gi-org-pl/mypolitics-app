import { describe, expect, it } from "vitest";

import type { SurveySession } from "@/types/survey";
import { createSession } from "@/utils/survey/session/createSession";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { applyHandedOverAnswer } from "./applyHandedOverAnswer";

describe("applyHandedOverAnswer()", () => {
  const survey = createSurvey();

  describe("given a new session on category select", () => {
    describe("when an answer of the first question is handed over", () => {
      it("skips the category select and saves the answer as the first entry", () => {
        const session = applyHandedOverAnswer(
          survey,
          createSession(survey),
          "q1-agree",
        );

        expect(session.phase).toBe("questions");
        expect(session.areCategoriesConfirmed).toBe(true);
        expect(session.prioritizedCategoryIds).toEqual([]);
        expect(session.entries).toEqual([
          { questionId: "q1", answerId: "q1-agree" },
        ]);
      });
    });

    describe("when the answer is not one of the first question", () => {
      it("leaves the session as it was, on category select", () => {
        const session = createSession(survey);

        expect(applyHandedOverAnswer(survey, session, "q2-wind")).toBe(session);
        expect(applyHandedOverAnswer(survey, session, "gone")).toBe(session);
      });
    });
  });

  describe("given a session that is on the first question", () => {
    it("saves the answer and stands at the second question", () => {
      const session = applyHandedOverAnswer(
        survey,
        createStartedSession(survey),
        "q1-strongly-disagree",
      );

      expect(session.entries).toEqual([
        { questionId: "q1", answerId: "q1-strongly-disagree" },
      ]);
      expect(session.phase).toBe("questions");
    });
  });

  describe("given a session with entries already", () => {
    it("keeps them and ignores the answer", () => {
      const session = createStartedSession(survey, 2);

      expect(applyHandedOverAnswer(survey, session, "q1-agree")).toBe(session);
    });
  });

  describe("given a finished session", () => {
    it("starts a new one with the answer as its first entry", () => {
      const finished: SurveySession = {
        ...createStartedSession(survey, 3),
        phase: "short-results",
      };
      const session = applyHandedOverAnswer(survey, finished, "q1-agree");

      expect(session.id).not.toBe(finished.id);
      expect(session.phase).toBe("questions");
      expect(session.entries).toEqual([
        { questionId: "q1", answerId: "q1-agree" },
      ]);
    });
  });
});
