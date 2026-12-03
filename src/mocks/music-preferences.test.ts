import { describe, expect, it } from "vitest";
import {
  MOCK_MUSIC_PROJECT_ID,
  MOCK_MUSIC_SURVEY_ID,
} from "@/mocks/music-preferences";
import { createResult } from "@/services/api/client/createResult";
import { getLatestSurvey } from "@/services/api/client/getLatestSurvey";
import { getResult } from "@/services/api/client/getResult";
import {
  CreateResultOutcome,
  type ResultInput,
  ResultLoadStatus,
  SurveyLoadStatus,
} from "@/types/survey";

describe("local music preferences quiz", () => {
  describe("given its local project", () => {
    it("loads the supplied quiz with usable questions, axes and result modules", async () => {
      const result = await getLatestSurvey(MOCK_MUSIC_PROJECT_ID, "pl");

      expect(result.status).toBe(SurveyLoadStatus.Ready);
      if (result.status !== SurveyLoadStatus.Ready) return;

      expect(result.survey).toMatchObject({
        id: MOCK_MUSIC_SURVEY_ID,
        name: "Test preferencji muzycznych",
        questions: expect.any(Array),
        axes: expect.any(Array),
        resultModules: expect.any(Array),
      });
      expect(result.survey.questions).toHaveLength(61);
      expect(result.survey.questions[0].possibleAnswers).toHaveLength(4);
      expect(result.survey.axes).toHaveLength(6);
      expect(result.survey.resultModules.map(({ type }) => type)).toEqual([
        "header",
        "archetype",
      ]);
    });
  });

  describe("when answers are submitted", () => {
    it("changes the illustrative scores to match the answers instead of always choosing Boomeryzm", async () => {
      const surveyLoad = await getLatestSurvey(MOCK_MUSIC_PROJECT_ID, "pl");

      expect(surveyLoad.status).toBe(SurveyLoadStatus.Ready);
      if (surveyLoad.status !== SurveyLoadStatus.Ready) return;

      const createInput = (
        sessionId: string,
        answerIndex: number,
      ): ResultInput => ({
        surveyId: MOCK_MUSIC_SURVEY_ID,
        sessionId,
        prioritizedCategories: [],
        answers: surveyLoad.survey.questions.map((question) => ({
          questionId: question.id,
          answerId: question.possibleAnswers[answerIndex].id,
        })),
      });
      const positiveInput = createInput(
        "d8a6c9e0-0600-4000-8000-000000000601",
        0,
      );
      const negativeInput = createInput(
        "d8a6c9e0-0600-4000-8000-000000000602",
        3,
      );

      expect(await createResult(positiveInput)).toBe(
        CreateResultOutcome.Stored,
      );
      expect(await createResult(negativeInput)).toBe(
        CreateResultOutcome.Stored,
      );

      const positiveResult = await getResult(positiveInput.sessionId);
      const negativeResult = await getResult(negativeInput.sessionId);

      expect(positiveResult.status).toBe(ResultLoadStatus.Ready);
      expect(negativeResult.status).toBe(ResultLoadStatus.Ready);
      if (
        positiveResult.status !== ResultLoadStatus.Ready ||
        negativeResult.status !== ResultLoadStatus.Ready
      ) {
        return;
      }

      expect(positiveResult.result.scores["606b02019e9c38000617c532"]).toEqual({
        points: 44,
        maximum: 44,
      });
      expect(negativeResult.result.scores["606b02359e9c38000617c6fc"]).toEqual({
        points: 44,
        maximum: 44,
      });
      expect(positiveResult.result.scores["606b02359e9c38000617c6fc"]).toEqual({
        points: 0,
        maximum: 44,
      });
    });
  });
});
