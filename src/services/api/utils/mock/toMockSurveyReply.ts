import { MOCK_ALGORITHM, MOCK_ID_SUFFIXES } from "@/constants/quiz-mocks";
import type { BundleText, QuizBundle } from "@/services/api/schemas/quizBundle";
import type { MockSurveyReply } from "@/types/quiz-mock";

import { toMockId } from "./toMockId";

// The survey of an upload bundle as the API sends it once created
// (`GET /v1/survey/{id}`), in the bundle's default language, under the
// identifiers the mock gives the survey and its project, with the slug it
// serves the quiz at. The API gives the answers their identifiers; the mock
// makes them from their question's, by their place (`MOCK_ID_SUFFIXES.answer`). What the bundle does not hold -
// when the survey was made, its version - is null, as for a survey the API
// has just created.
export const toMockSurveyReply = (
  { survey, axes }: Pick<QuizBundle, "survey" | "axes">,
  ids: { surveyId: string; projectId: string; slug?: string },
): MockSurveyReply => {
  const language = survey.defaultLanguage;
  const read = (text: BundleText): string | null => text[language] ?? null;
  const readOptional = (text: BundleText | null): string | null =>
    text && read(text);

  return {
    id: ids.surveyId,
    slugs: ids.slug === undefined ? [] : [ids.slug],
    title: read(survey.title),
    description: read(survey.description),
    createdAt: null,
    type: survey.type,
    isPublic: survey.isPublic,
    logoUrl: survey.logoUrl,
    imageUrl: survey.imageUrl,
    averageFinishTime: survey.averageFinishTime,
    projectId: ids.projectId,
    version: null,
    algorithm: MOCK_ALGORITHM,
    authors: [],
    defaultLanguage: language,
    supportedLanguages: survey.supportedLanguages,
    orientations: survey.orientations.map((orientation) => ({
      id: orientation.id,
      type: orientation.type,
      generalName: read(orientation.generalName),
      description: read(orientation.description),
      color: orientation.color,
      logoUrl: orientation.logoUrl,
      avatar: orientation.avatar ?? null,
      explanation: readOptional(orientation.explanation),
      longDescription: readOptional(orientation.longDescription ?? null),
      slogan: readOptional(orientation.slogan ?? null),
      website: orientation.website ?? null,
      isHidden: orientation.isHidden ?? false,
      isOfficial: orientation.isOfficial ?? false,
      linkedOrientations: orientation.linkedOrientations,
      surveyId: ids.surveyId,
    })),
    categories: survey.categories.map((category) => ({
      id: category.id,
      name: read(category.name),
      weight: category.weight,
      isHidden: category.isHidden ?? false,
    })),
    axis: axes.map(({ name, categoryId, isMain, ...axis }) => ({
      ...axis,
      name: typeof name === "string" ? name : read(name),
      categoryId: categoryId ?? null,
      isMain: isMain ?? false,
    })),
    questions: survey.questions.map((question) => ({
      id: question.id,
      surveyId: ids.surveyId,
      categoryId: question.categoryId,
      text: read(question.text) ?? "",
      explanation: readOptional(question.explanation),
      answerType: question.answerType,
      status: "LIVE",
      possibleAnswers: question.possibleAnswers.map((answer, index) => ({
        id: toMockId(question.id, MOCK_ID_SUFFIXES.answer + index),
        text: read(answer.text) ?? "",
        type: answer.type ?? "CUSTOM",
        weight: answer.weight,
        questionId: question.id,
        orientationIds: answer.orientationIds,
      })),
    })),
  };
};
