import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { render, screen } from "@testing-library/react";
import axios from "axios";
import { createElement } from "react";
import { describe, expect, it, vi } from "vitest";

import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";

import { EDU_QUIZZES } from "@/constants/edu";
import { FUNDING_MARKS } from "@/constants/funding";
import { MOCK_ID_SUFFIXES } from "@/constants/quiz-mocks";
import {
  MOCKED_QUIZ_PROJECT_IDS,
  SURVEY_SCALE_ANSWER_KINDS_BY_LANGUAGE,
} from "@/constants/survey";
import { legacyEffectsSchema } from "@/services/api/schemas/legacyQuiz";
import { surveyResponseSchema } from "@/services/api/schemas/survey";
import { createMockAdapter } from "@/services/api/utils/mock/createMockAdapter";
import { toMockId } from "@/services/api/utils/mock/toMockId";
import { readProject } from "@/services/api/utils/project/readProject";
import { readSurvey } from "@/services/api/utils/survey/readSurvey";
import { SurveyLoadStatus } from "@/types/survey";
import { createMemoryStorage } from "@/utils/storage/createMemoryStorage";
import { getQuizFunding } from "@/utils/survey/getQuizFunding";
import { createApiReply } from "@/utils/vitest/api/createApiReply";

import { loadTemporaryMockedQuizzes } from "./index";
import {
  TEMPORARY_DRAFT_QUIZZES,
  TEMPORARY_MOCKED_QUIZZES,
} from "./mocked-quizzes";

// The questions whose effects on the old site feed nothing at all, by the
// identifiers the mock gives them: the old site asked them, and so does the
// mock, but no answer to them moves a result.
const readQuestionsWithNoEffect = (slug: string): string[] =>
  legacyEffectsSchema
    .parse(
      JSON.parse(
        readFileSync(
          resolve(`src/services/api/temporary-quiz-data/legacy-${slug}.json`),
          "utf8",
        ),
      ).effects,
    )
    .questions.filter(({ effects: { agree, disagree, custom } }) =>
      [agree, disagree, ...(custom ?? [])].every(
        (side) =>
          (side.ideologies ?? []).length === 0 &&
          (side.parties ?? []).length === 0,
      ),
    )
    .map(({ id }) => toMockId(id));

describe("TEMPORARY_MOCKED_QUIZZES", () => {
  it("names the quizzes of MOCKED_QUIZ_PROJECT_IDS, each with the project the mock makes for it", () => {
    expect(
      Object.fromEntries(
        Object.entries(TEMPORARY_MOCKED_QUIZZES).map(
          ([slug, { legacySurveyId }]) => [
            slug,
            toMockId(legacySurveyId, MOCK_ID_SUFFIXES.project),
          ],
        ),
      ),
    ).toEqual(MOCKED_QUIZ_PROJECT_IDS);
  });

  it("is what loadTemporaryMockedQuizzes loads", async () => {
    await expect(loadTemporaryMockedQuizzes()).resolves.toBe(
      TEMPORARY_MOCKED_QUIZZES,
    );
  });

  // Every mocked quiz, served from its bundle by the mock as the app asks for
  // it: the project, then the survey and its result sections, then a result
  // of the answers handed in.
  describe.each(Object.entries(TEMPORARY_MOCKED_QUIZZES))(
    "given the mocked quiz %s",
    (slug, { legacySurveyId }) => {
      const surveyId = toMockId(legacySurveyId);
      const projectId = toMockId(legacySurveyId, MOCK_ID_SUFFIXES.project);
      const realAdapter = vi.fn(createApiReply(404));
      const client = axios.create({
        adapter: createMockAdapter(
          realAdapter,
          TEMPORARY_MOCKED_QUIZZES,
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
          project: {
            id: projectId,
            latestSurveyId: surveyId,
            totalSolvedSurveys: 0,
          },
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

        const answers = read.survey.questions.map(
          ({ id, possibleAnswers }) => ({
            questionId: id,
            answerId: possibleAnswers[0].id,
          }),
        );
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

      // A quiz made as a draft has no data of the old site: its bundle is
      // checked against its draft (`toDraftQuizBundle.test.ts`).
      if (TEMPORARY_DRAFT_QUIZZES.includes(slug)) return;

      // A question whose effects on the old site feed nothing is asked as it
      // was there, and none of its steps feeds anything.
      it("has the four steps of the scale on every agree-or-disagree question, fed by the effects of the old site", async () => {
        const { data } = await client.get(`/v1/survey/${surveyId}`);
        const withNoEffect = readQuestionsWithNoEffect(slug);
        const scaleQuestions = data.questions.filter(
          ({ answerType }: { answerType: string }) =>
            answerType === "AGREE_OR_DISAGREE",
        );

        expect(scaleQuestions.length).toBeGreaterThan(0);

        for (const { id, possibleAnswers } of scaleQuestions) {
          expect(
            possibleAnswers.map(({ text }: { text: string }) =>
              SURVEY_SCALE_ANSWER_KINDS_BY_LANGUAGE.pl.get(text.toLowerCase()),
            ),
          ).toEqual([
            "strongly-agree",
            "agree",
            "disagree",
            "strongly-disagree",
          ]);
          expect(
            possibleAnswers.some(
              ({ orientationIds }: { orientationIds: string[] }) =>
                orientationIds.length > 0,
            ),
          ).toBe(!withNoEffect.includes(id));
        }
      });
    },
  );

  // The landing page of a quiz shows the marking its tags name, and every
  // quiz of the educational section is a result of the youth fund's grant.
  it.each(
    Object.values(EDU_QUIZZES).flatMap((quizzes) =>
      quizzes.map(({ slug }) => slug),
    ),
  )("carries the marking of the youth fund for %s", async (slug) => {
    const surveyId = toMockId(TEMPORARY_MOCKED_QUIZZES[slug].legacySurveyId);
    const client = axios.create({
      adapter: createMockAdapter(
        vi.fn(createApiReply(404)),
        TEMPORARY_MOCKED_QUIZZES,
        createMemoryStorage(),
      ),
    });
    const survey = await client.get(`/v1/survey/${surveyId}`);
    const read = readSurvey(survey.data, [], surveyId, "pl");

    if (read.status !== SurveyLoadStatus.Ready) throw new Error("not read");

    expect(getQuizFunding(read.survey.tags)).toEqual([FUNDING_MARKS.fm]);
  });

  // An ideology of a mocked quiz is drawn with an icon of the app's set in
  // place of the picture it had on the old site (#775).
  describe("given the mocked quiz eurowyborczy-2024", () => {
    const { legacySurveyId } = TEMPORARY_MOCKED_QUIZZES["eurowyborczy-2024"];
    const surveyId = toMockId(legacySurveyId);
    const client = axios.create({
      adapter: createMockAdapter(
        vi.fn(createApiReply(404)),
        TEMPORARY_MOCKED_QUIZZES,
        createMemoryStorage(),
      ),
    });

    it("shows the icon of an ideology in place of its old picture", async () => {
      const survey = await client.get(`/v1/survey/${surveyId}`);
      const read = readSurvey(survey.data, [], surveyId, "pl");

      if (read.status !== SurveyLoadStatus.Ready) throw new Error("not read");
      const proEuro = read.survey.orientations.find(
        ({ name }) => name === "Pro-Euro",
      );

      expect(proEuro?.avatar).toBeUndefined();
      expect(proEuro?.imageUrl).toMatch(/^data:image\/svg\+xml,/);

      render(
        createElement(OrientationAvatar, {
          imageUrl: proEuro?.imageUrl,
          color: proEuro?.color,
          avatar: proEuro?.avatar,
        }),
      );

      expect(screen.queryByTestId("avatar-renderer")).toBeNull();
      expect(
        document.querySelector(`img[src="${proEuro?.imageUrl}"]`),
      ).not.toBeNull();
    });
  });
});
