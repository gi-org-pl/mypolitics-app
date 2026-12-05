import axios from "axios";
import { describe, expect, it, vi } from "vitest";

import { surveyResponseSchema } from "@/services/api/schemas/survey";
import { createMockAdapter } from "@/services/api/utils/mock/createMockAdapter";
import { toMockId } from "@/services/api/utils/mock/toMockId";
import { readProject } from "@/services/api/utils/project/readProject";
import { readSurvey } from "@/services/api/utils/survey/readSurvey";
import { SurveyLoadStatus } from "@/types/survey";
import { createMemoryStorage } from "@/utils/storage/createMemoryStorage";
import { createApiReply } from "@/utils/vitest/api/createApiReply";

import {
  MOCK_ID_SUFFIXES,
  MOCK_SCALE_ANSWERS,
  MOCKED_QUIZ_SOURCES,
} from "./quiz-mocks";
import {
  MOCKED_QUIZ_PROJECT_IDS,
  SURVEY_SCALE_ANSWER_KINDS_BY_LANGUAGE,
} from "./survey";

describe("the constants of the mocks of whole quizzes", () => {
  describe("MOCKED_QUIZ_SOURCES and MOCKED_QUIZ_PROJECT_IDS", () => {
    it("name the same quizzes, each with the project the mock makes for it", () => {
      expect(
        Object.fromEntries(
          Object.entries(MOCKED_QUIZ_SOURCES).map(
            ([slug, { legacySurveyId }]) => [
              slug,
              toMockId(legacySurveyId, MOCK_ID_SUFFIXES.project),
            ],
          ),
        ),
      ).toEqual(MOCKED_QUIZ_PROJECT_IDS);
    });
  });

  // Every mocked quiz, served from its bundle by the mock as the app asks for
  // it: the project, then the survey and its result sections, then a result
  // of the answers handed in.
  describe.each(
    Object.entries(MOCKED_QUIZ_SOURCES),
  )("given the mocked quiz %s", (_, { legacySurveyId }) => {
    const surveyId = toMockId(legacySurveyId);
    const projectId = toMockId(legacySurveyId, MOCK_ID_SUFFIXES.project);
    const realAdapter = vi.fn(createApiReply(404));
    const client = axios.create({
      adapter: createMockAdapter(
        realAdapter,
        MOCKED_QUIZ_SOURCES,
        createMemoryStorage(),
      ),
    });

    it("is served without the API: the project, the survey, its sections and a result of it", async () => {
      const project = await client.get(`/v1/project/${projectId}`);
      const survey = await client.get(`/v1/survey/${surveyId}`, {
        params: { lang: "pl" },
      });
      const sections = await client.get(
        `/v1/survey/${surveyId}/result-sections`,
        { params: { lang: "pl" } },
      );

      expect(readProject(project.data, projectId)).toEqual({
        status: SurveyLoadStatus.Ready,
        project: { id: projectId, latestSurveyId: surveyId },
      });
      expect(surveyResponseSchema.safeParse(survey.data).success).toBe(true);
      expect(sections.data.length).toBeGreaterThan(0);

      const read = readSurvey(survey.data, sections.data, surveyId, "pl");

      expect(read.status).toBe(SurveyLoadStatus.Ready);

      if (read.status !== SurveyLoadStatus.Ready) return;

      // Every question of the bundle can be answered: the app reads each with
      // its answers.
      expect(read.survey.questions.map(({ id }) => id)).toEqual(
        survey.data.questions.map(({ id }: { id: string }) => id),
      );
      expect(
        read.survey.questions.every(
          ({ possibleAnswers }) => possibleAnswers.length > 0,
        ),
      ).toBe(true);

      const answers = read.survey.questions.map(({ id, possibleAnswers }) => ({
        questionId: id,
        answerId: possibleAnswers[0].id,
      }));
      const result = await client.post("/v1/result", {
        surveyId,
        sessionId: crypto.randomUUID(),
        prioritizedCategories: [],
        answers,
      });

      expect(result.status).toBe(201);
      expect(result.data.answers).toEqual(answers);
      expect(realAdapter).not.toHaveBeenCalled();
    });

    it("has the four steps of the scale on every agree-or-disagree question, fed by the effects of the old site", async () => {
      const { data } = await client.get(`/v1/survey/${surveyId}`);
      const scaleQuestions = data.questions.filter(
        ({ answerType }: { answerType: string }) =>
          answerType === "AGREE_OR_DISAGREE",
      );

      expect(scaleQuestions.length).toBeGreaterThan(0);

      for (const { possibleAnswers } of scaleQuestions) {
        expect(
          possibleAnswers.map(({ text }: { text: string }) =>
            SURVEY_SCALE_ANSWER_KINDS_BY_LANGUAGE.pl.get(text.toLowerCase()),
          ),
        ).toEqual(["strongly-agree", "agree", "disagree", "strongly-disagree"]);
        expect(
          possibleAnswers.some(
            ({ orientationIds }: { orientationIds: string[] }) =>
              orientationIds.length > 0,
          ),
        ).toBe(true);
      }
    });
  });

  describe("MOCK_ID_SUFFIXES", () => {
    it("keeps the identifiers made from a survey apart: the survey, its project and its sections", () => {
      expect(MOCK_ID_SUFFIXES.project).toBeGreaterThan(0);
      expect(MOCK_ID_SUFFIXES.resultSection).toBeGreaterThan(
        MOCK_ID_SUFFIXES.project,
      );
    });

    it("keeps the identifiers made from a question apart: the question and its answers", () => {
      expect(MOCK_ID_SUFFIXES.answer).toBeGreaterThan(0);
    });
  });

  describe("MOCK_SCALE_ANSWERS", () => {
    it("are the four steps of the scale in the app's Polish wordings, in order", () => {
      expect(
        MOCK_SCALE_ANSWERS.map(({ text }) =>
          SURVEY_SCALE_ANSWER_KINDS_BY_LANGUAGE.pl.get(text.toLowerCase()),
        ),
      ).toEqual(["strongly-agree", "agree", "disagree", "strongly-disagree"]);
    });

    it("weigh the strong steps twice the others, agreeing then disagreeing", () => {
      expect(
        MOCK_SCALE_ANSWERS.map(({ weight, side }) => [weight, side]),
      ).toEqual([
        [2, "agree"],
        [1, "agree"],
        [1, "disagree"],
        [2, "disagree"],
      ]);
    });
  });
});
