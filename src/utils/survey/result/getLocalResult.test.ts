import { describe, expect, it } from "vitest";

import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";
import { toAppSurvey } from "@/utils/quiz-draft/to-app/toAppSurvey";
import { resolveResult } from "@/utils/result-modules/resolveResult";
import { confirmSessionCategories } from "@/utils/survey/categories/confirmSessionCategories";
import { setSessionCategories } from "@/utils/survey/categories/setSessionCategories";
import { leaveSessionDemographics } from "@/utils/survey/demographics/leaveSessionDemographics";
import { setSessionDemographics } from "@/utils/survey/demographics/setSessionDemographics";
import { answerQuestion } from "@/utils/survey/questions/answerQuestion";
import { createSession } from "@/utils/survey/session/createSession";

import { getLocalResult } from "./getLocalResult";

const survey = toAppSurvey(createTestDraft(), "pl");
const [question] = survey.questions;
const [orientationA, orientationB] = survey.orientations;
const answerId = question.possibleAnswers[0].id;
const EMAIL_OFF = { isEmailSendingSetUp: false };

const answered = answerQuestion(
  survey,
  confirmSessionCategories(
    survey,
    setSessionCategories(survey, createSession(survey), []),
  ),
  answerId,
  3,
);

describe("getLocalResult()", () => {
  describe("given a session with no answers", () => {
    const session = createSession(survey);
    const { result } = getLocalResult(survey, session);

    it("has the identifier of the session and of the quiz", () => {
      expect(result.id).toBe(session.id);
      expect(result.surveyId).toBe(survey.id);
    });

    it("is calculated, with nothing answered and nothing prioritized", () => {
      expect(result.isCalculated).toBe(true);
      expect(result.answers).toEqual([]);
      expect(result.prioritizedCategoryIds).toEqual([]);
    });

    it("scores every orientation of the quiz with zero points", () => {
      expect(Object.keys(result.scores).sort()).toEqual(
        [orientationA.id, orientationB.id].sort(),
      );
      expect(result.scores[orientationA.id]?.points).toBe(0);
    });
  });

  describe("given a session with an answer", () => {
    it("holds the answer in the result", () => {
      const { result } = getLocalResult(survey, answered);

      expect(result.answers).toEqual([{ questionId: question.id, answerId }]);
    });

    it("maps the scores to points and maximum only", () => {
      const { result } = getLocalResult(survey, answered);
      const score = result.scores[orientationA.id];

      expect(Object.keys(score ?? {}).sort()).toEqual(["maximum", "points"]);
      expect(score?.points).toBeGreaterThan(0);
      expect(score?.maximum).toBeGreaterThan(0);
    });

    it("resolves the result by the result screen's own resolveResult", () => {
      const { result, resolved } = getLocalResult(survey, answered);

      expect(resolved).toEqual(resolveResult(survey, result, undefined));
    });
  });

  describe("given a session with demographics given", () => {
    const withDemographics = leaveSessionDemographics(
      survey,
      setSessionDemographics(survey, answered, {
        age: "105",
        gender: "female",
        residenceAreaSize: "village",
        education: "higher",
      }),
      true,
      EMAIL_OFF,
    );

    it("resolves the result with the gender the taker declared", () => {
      const { result, resolved } = getLocalResult(survey, withDemographics);

      expect(resolved).toEqual(resolveResult(survey, result, "female"));
    });
  });
});
