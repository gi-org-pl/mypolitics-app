import {
  type QuizBundle,
  quizBundleSchema,
} from "@/services/api/schemas/quizBundle";
import { toMockId } from "@/services/api/utils/mock/toMockId";
import { toSurveyPayload } from "@/services/draft-store/utils/api-publish/toSurveyPayload";
import type { QuizBundleColors } from "@/types/quiz-mock";
import { migrateQuizDraft } from "@/utils/quiz-draft/migrations/migrateQuizDraft";

import { toBundleColors } from "./toBundleColors";

// The digits of a Mongo identifier, which the mock makes the identifiers of a
// question's answers from (`toMockId`).
const MONGO_ID_DIGITS = 24;

// The identifier of a question in the bundle: made from the draft's own, so
// that the mock can give its answers identifiers of their own.
const toBundleQuestionId = (draftId: string): string =>
  toMockId(draftId.replaceAll("-", "").slice(0, MONGO_ID_DIGITS));

// The upload bundle of a quiz made in the editor, from its draft file (what
// the editor exports a draft to): the same bodies the editor sends when the
// draft is published (`toSurveyPayload`), so the quiz is read back as the
// editor made it. The project is named after the quiz. `colors` are the
// colours of its orientations a draft does not give. A file that is not a
// draft, a draft in a language the API does not have, and a bundle the API
// would not take, throw.
export const toDraftQuizBundle = (
  document: unknown,
  tags: readonly string[] = [],
  colors: QuizBundleColors = {},
): QuizBundle => {
  const read = migrateQuizDraft(document);

  if (!read.ok) throw new Error(`Not a quiz draft: ${read.error}`);

  const result = toSurveyPayload(read.draft);

  if (!result.ok) throw new Error(`Not a quiz the API takes: ${result.reason}`);

  const { fields, categories, orientations, questions, axes, sections } =
    result.payload;

  return quizBundleSchema.parse({
    project: {
      name: fields.title,
      defaultLanguage: fields.defaultLanguage,
      supportedLanguages: fields.supportedLanguages,
    },
    survey: {
      ...fields,
      logoUrl: fields.logoUrl ?? null,
      imageUrl: fields.imageUrl ?? null,
      categories,
      orientations: toBundleColors(
        orientations.map((orientation) => ({
          ...orientation,
          logoUrl: orientation.logoUrl ?? null,
          explanation: orientation.explanation ?? null,
        })),
        colors,
      ),
      questions: questions.map(({ draftId, request }) => ({
        id: toBundleQuestionId(draftId),
        categoryId: request.categoryId ?? null,
        text: request.text,
        explanation: request.explanation ?? null,
        answerType: request.answerType,
        possibleAnswers: request.possibleAnswers,
      })),
    },
    axes,
    resultSections: sections.map(({ request }) => request),
    tags,
  });
};
