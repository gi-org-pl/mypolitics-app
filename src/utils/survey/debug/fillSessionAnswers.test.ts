import { describe, expect, it } from "vitest";

import type { SurveyQuestion } from "@/types/survey";
import { answerQuestion } from "@/utils/survey/questions/answerQuestion";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";

import { debugSurvey } from "./debugSurvey.fixtures";
import { fillSessionAnswers } from "./fillSessionAnswers";

const pickLast = (question: SurveyQuestion) =>
  question.possibleAnswers.at(-1)?.id;

const answeredFirst = answerQuestion(
  debugSurvey,
  createStartedSession(debugSurvey),
  "q1-a2",
);

describe("fillSessionAnswers()", () => {
  describe("given the remaining scope", () => {
    it("keeps the done questions, answers the rest and moves on to demographics", () => {
      const session = fillSessionAnswers(
        debugSurvey,
        answeredFirst,
        pickLast,
        "remaining",
      );

      expect(session.entries).toEqual([
        { questionId: "q1", answerId: "q1-a2" },
        { questionId: "q2", answerId: "q2-a4" },
        { questionId: "q3", answerId: "q3-a2" },
      ]);
      expect(session.phase).toBe("demographics");
    });
  });

  describe("given the all scope", () => {
    it("answers every question again", () => {
      const session = fillSessionAnswers(
        debugSurvey,
        answeredFirst,
        pickLast,
        "all",
      );

      expect(session.entries.map(({ answerId }) => answerId)).toEqual([
        "q1-a4",
        "q2-a4",
        "q3-a2",
      ]);
    });
  });

  describe("given a count", () => {
    it("answers the questions before it and opens the next one", () => {
      const session = fillSessionAnswers(
        debugSurvey,
        createStartedSession(debugSurvey),
        pickLast,
        "remaining",
        2,
      );

      expect(session.entries).toHaveLength(2);
      expect(session.phase).toBe("questions");
    });

    it("drops the entries past it", () => {
      const done = createStartedSession(debugSurvey, 3);
      const session = fillSessionAnswers(
        debugSurvey,
        done,
        pickLast,
        "remaining",
        1,
      );

      expect(session.entries).toEqual(done.entries.slice(0, 1));
      expect(session.phase).toBe("questions");
    });

    it("is kept within the quiz", () => {
      const over = fillSessionAnswers(
        debugSurvey,
        createStartedSession(debugSurvey),
        pickLast,
        "all",
        99,
      );
      const under = fillSessionAnswers(
        debugSurvey,
        createStartedSession(debugSurvey, 2),
        pickLast,
        "all",
        -1,
      );

      expect(over.entries).toHaveLength(3);
      expect(under.entries).toEqual([]);
    });
  });

  describe("given a picker that gives no answer", () => {
    it("skips the question", () => {
      const session = fillSessionAnswers(
        debugSurvey,
        createStartedSession(debugSurvey),
        () => undefined,
        "all",
      );

      expect(session.entries).toEqual([
        { questionId: "q1", answerId: undefined },
        { questionId: "q2", answerId: undefined },
        { questionId: "q3", answerId: undefined },
      ]);
    });
  });
});
