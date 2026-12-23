import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import process from "node:process";

import { i18n } from "@lingui/core";
import { describe, expect, it } from "vitest";

import { EDU_QUIZZES } from "@/constants/edu";
import { QUIZ_PROJECT_IDS } from "@/constants/quiz";
import { QUIZ_CATALOGUE } from "@/constants/quiz-catalogue";
import { QUIZ_CATALOGUE_DATA } from "@/constants/quiz-catalogue-data";
import { quizListItemSchema } from "@/services/api/schemas/quizListItem";
import { toMockedQuiz } from "@/services/api/utils/mock/toMockedQuiz";
import type { MockSurveyReply } from "@/types/quiz-mock";
import type { QuizTag } from "@/types/quiz-tags";
import { readQuizText } from "@/utils/quiz-catalogue/readQuizText";
import { toQuizListEntry } from "@/utils/quiz-list/toQuizListEntry";

import { TEMPORARY_MOCKED_QUIZZES } from "./mocked-quizzes";
import quizList from "./quiz-list.json";

// The generator of quiz-list.json and its check. Every run makes the list
// from the quizzes and expects the file to be it. With
// UPDATE_QUIZ_LIST=true it rewrites the file: run it, then `yarn lint:fix`,
// then run it once more without the variable.
const isUpdate = process.env.UPDATE_QUIZ_LIST === "true";
const OUTPUT = resolve(__dirname, "quiz-list.json");
const LANGUAGE = "pl";

// The topics of the quizzes of /edu, which its lists do not show.
const EDU_TOPICS: Partial<Record<string, QuizTag[]>> = {
  europe: ["world", "politics"],
  "local-government": ["politics"],
  history: ["history"],
};

const readApiSurvey = (slug: string): MockSurveyReply =>
  JSON.parse(readFileSync(resolve(__dirname, `api-${slug}.json`), "utf8"))
    .surveys[LANGUAGE];

const readSurvey = async (slug: string): Promise<MockSurveyReply> => {
  if (Object.hasOwn(QUIZ_PROJECT_IDS, slug)) return readApiSurvey(slug);

  const { load, legacySurveyId } = TEMPORARY_MOCKED_QUIZZES[slug];

  return toMockedQuiz(await load(), legacySurveyId).survey;
};

// The quizzes in the order the lists show them, with the texts and the tags
// they are to have in the API.
const LISTED = [
  ...QUIZ_CATALOGUE.map(({ slug, name, description, tags, specialTags }) => ({
    slug,
    title: readQuizText(name, i18n),
    description: description && readQuizText(description, i18n),
    tags: [...(specialTags ?? []), ...tags],
  })),
  ...(["programme", "partners"] as const).flatMap((group) =>
    EDU_QUIZZES[group].map(({ slug, name, description }) => ({
      slug,
      title: readQuizText(name, i18n),
      description: description && readQuizText(description, i18n),
      tags: [
        group === "programme" ? "edu-programme" : "edu-partner",
        ...(EDU_TOPICS[slug] ?? []),
      ],
    })),
  ),
];

const toListItem = async ({
  slug,
  title,
  description,
  tags,
}: (typeof LISTED)[number]) => {
  const survey = await readSurvey(slug);
  const data = QUIZ_CATALOGUE_DATA[slug];

  return {
    id: survey.id,
    title,
    description: description ?? null,
    questionCount: survey.questions.length,
    averageFinishTime: survey.averageFinishTime,
    createdAt: data.publishedAt ?? null,
    tags,
    slugs: [slug],
    project: {
      id: survey.projectId,
      totalSolvedSurveys: data.takers ?? 0,
    },
    orientations: survey.orientations.map(
      ({ id, type, generalName, logoUrl, color, avatar, isHidden }) => ({
        id,
        type,
        generalName,
        logoUrl,
        color,
        avatar: avatar ?? null,
        isHidden: isHidden ?? false,
      }),
    ),
  };
};

describe("given the prepared list of quizzes", () => {
  it("holds the quizzes of the lists as the API will send them", async () => {
    const items = await Promise.all(LISTED.map(toListItem));

    if (isUpdate) {
      writeFileSync(OUTPUT, `${JSON.stringify(items, null, 2)}\n`, "utf8");
    } else {
      expect(quizList).toEqual(items);
    }
  });

  it.skipIf(isUpdate)("gives the cards what they showed before", () => {
    const entries = quizList.map((item) =>
      toQuizListEntry(quizListItemSchema.parse(item)),
    );

    for (const quiz of QUIZ_CATALOGUE) {
      expect(entries.find(({ slug }) => slug === quiz.slug)).toEqual({
        ...quiz,
        surveyId: expect.any(String),
        projectId: expect.any(String),
        takers: quiz.takers ?? 0,
        name: readQuizText(quiz.name, i18n),
        ...(quiz.description
          ? { description: readQuizText(quiz.description, i18n) }
          : {}),
        hasDetails: true,
      });
    }
  });
});
