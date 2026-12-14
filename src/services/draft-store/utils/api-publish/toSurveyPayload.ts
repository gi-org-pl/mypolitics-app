import type { QuizDraft } from "@/types/quiz-draft";
import type {
  ApiLanguage,
  SurveyApiFeatures,
  SurveyPayloadResult,
} from "@/types/survey-publish";

import { toApiLanguage } from "./toApiLanguage";
import { toAxisRequest } from "./toAxisRequest";
import { toCategoryRequest } from "./toCategoryRequest";
import { toOrientationRequest } from "./toOrientationRequest";
import { toQuestionRequest } from "./toQuestionRequest";
import { toSectionRequest } from "./toSectionRequest";
import { toSurveyFields } from "./toSurveyFields";

// The API refuses a survey with exactly this many categories.
const REFUSED_CATEGORY_COUNT = 1;

// A draft as the requests that build its copy on the API, in the draft's
// order: the inverse of the import (`surveyToQuizDraft`), so that what the
// API holds reads back as the same draft. Refused when the quiz has a
// language the API does not have. Every request holds only what the API in
// use takes (`features`).
export const toSurveyPayload = (
  draft: QuizDraft,
  features: SurveyApiFeatures,
): SurveyPayloadResult => {
  const { languages } = draft;
  const defaultLanguage = toApiLanguage(languages.default);

  if (
    defaultLanguage === undefined ||
    languages.supported.some((lang) => toApiLanguage(lang) === undefined)
  ) {
    return { ok: false, reason: "language" };
  }

  const supported = [
    ...new Set(
      languages.supported
        .map(toApiLanguage)
        .filter((lang): lang is ApiLanguage => lang !== undefined),
    ),
  ];
  // A quiz with one category sends none; its questions and axes then name
  // none either.
  const categories =
    draft.categories.length === REFUSED_CATEGORY_COUNT ? [] : draft.categories;

  return {
    ok: true,
    payload: {
      fields: toSurveyFields(draft, { default: defaultLanguage, supported }),
      categories: categories.map((category) =>
        toCategoryRequest(category, languages, features),
      ),
      orientations: draft.orientations.map((orientation) =>
        toOrientationRequest(orientation, languages, features),
      ),
      questions: draft.questions.map((question) => ({
        draftId: question.id,
        request: toQuestionRequest(
          question,
          languages,
          categories.length > 0,
          features,
        ),
      })),
      axes: draft.axes.map((axis) =>
        toAxisRequest(axis, categories, languages.default, features),
      ),
      sections: draft.resultModules.map((module, position) => ({
        moduleId: module.id,
        request: toSectionRequest(module, position, languages),
      })),
    },
  };
};
