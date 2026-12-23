import {
  authorResponseSchema,
  axisResponseSchema,
  categoryResponseSchema,
  questionResponseSchema,
  surveyResponseSchema,
} from "@/services/api/schemas/survey";
import { readQuizOrientations } from "@/services/api/utils/orientation/readQuizOrientations";
import { readSurveyResultModules } from "@/services/api/utils/result-module/readSurveyResultModules";
import { type SurveyLoadResult, SurveyLoadStatus } from "@/types/survey";
import { uniqueBy } from "@/utils/array/uniqueBy";
import { getQuizSlug } from "@/utils/survey/getQuizSlug";
import { parseItems } from "@/utils/zod/parseItems";
import { trimmedTextSchema } from "@/utils/zod/trimmedTextSchema";

import { toSurveyAxis } from "./toSurveyAxis";
import { toSurveyCategory } from "./toSurveyCategory";
import { toSurveyQuestion } from "./toSurveyQuestion";

const OFFICIAL_SURVEY_TYPE = "OFFICIAL";

// `sections` is the reply of the result sections of the survey, which the API
// sends apart from the survey. `language` is the one the quiz was asked for
// in. The API has already put its texts into one language; the app's own list
// of result modules is put into this one. A question without answers cannot
// be asked, and a quiz with no question that can be asked is not found -
// unless `isDraft`: the editor reads a draft that is still being written, as
// it is.
export const readSurvey = (
  response: unknown,
  sections: unknown,
  surveyId: string,
  language: string,
  { isDraft = false }: { isDraft?: boolean } = {},
): SurveyLoadResult => {
  const { success, data } = surveyResponseSchema.safeParse(response);

  if (!success) return { status: SurveyLoadStatus.Failed };

  const isOfficial = data.type === OFFICIAL_SURVEY_TYPE;
  const orientations = readQuizOrientations(data.orientations, {
    isOfficialQuiz: isOfficial,
  });
  const orientationIds = new Set(orientations.map(({ id }) => id));

  const categories = uniqueBy(
    parseItems(data.categories, categoryResponseSchema),
    ({ id }) => id,
  ).map(toSurveyCategory);
  const categoryIds = new Set(categories.map(({ id }) => id));

  const axes = uniqueBy(
    parseItems(data.axis, axisResponseSchema),
    ({ id }) => id,
  ).map((axis) => toSurveyAxis(axis, { orientationIds, categoryIds }));
  const axisIds = new Set(axes.map(({ id }) => id));

  // A question is dropped before the duplicates are, so that the one kept is
  // the first that can be asked.
  const questions = uniqueBy(
    parseItems(data.questions, questionResponseSchema)
      .map((question) =>
        toSurveyQuestion(question, { categoryIds, orientationIds }),
      )
      .filter(({ possibleAnswers }) => isDraft || possibleAnswers.length > 0),
    ({ id }) => id,
  );

  if (questions.length === 0 && !isDraft)
    return { status: SurveyLoadStatus.NotFound };

  const slugs = parseItems(data.slugs, trimmedTextSchema);

  return {
    status: SurveyLoadStatus.Ready,
    survey: {
      id: surveyId,
      projectId: data.projectId,
      slugs: slugs.length > 0 ? slugs : undefined,
      status: data.status,
      createdAt: data.createdAt,
      name: data.title,
      description: data.description,
      logoUrl: data.logoUrl,
      imageUrl: data.imageUrl,
      isOfficial,
      averageFinishTime: data.averageFinishTime,
      algorithm: data.algorithm,
      defaultLanguage: data.defaultLanguage,
      supportedLanguages: parseItems(
        data.supportedLanguages,
        trimmedTextSchema,
      ),
      orientations,
      categories,
      axes,
      questions,
      authors: uniqueBy(
        parseItems(data.authors, authorResponseSchema),
        ({ id }) => id,
      ),
      tags: parseItems(data.tags, trimmedTextSchema),
      resultModules: readSurveyResultModules(
        sections,
        { slug: getQuizSlug(data.projectId) ?? slugs[0], language },
        { orientationIds, axisIds },
        orientations,
      ),
    },
  };
};
