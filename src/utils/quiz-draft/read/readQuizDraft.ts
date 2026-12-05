import { QUIZ_DRAFT_SCHEMA_VERSION } from "@/constants/quiz-draft";
import { quizDraftSchema } from "@/services/draft-store/schemas/quizDraft";
import type { QuizDraftNotice, QuizDraftReadResult } from "@/types/quiz-draft";
import { hasDuplicates } from "@/utils/array/hasDuplicates";

import { collectDraftIds } from "./collectDraftIds";
import { keepKnownId } from "./keepKnownId";
import { keepKnownIds } from "./keepKnownIds";
import { renumberByPosition } from "./renumberByPosition";
import { reportKeys } from "./reportKeys";

// Reads a stored or imported document of the current version. The shape is
// checked by the schema; then what holds between the parts: identifiers are
// unique, references point at what the draft has, positions run from 0.
// What can be repaired is repaired and reported; unknown keys and refused values are
// kept as they are and reported. Older versions go through the migrations first.
export const readQuizDraft = (input: unknown): QuizDraftReadResult => {
  const version =
    typeof input === "object" && input !== null && "schemaVersion" in input
      ? input.schemaVersion
      : undefined;

  if (!Number.isInteger(version)) {
    return { ok: false, error: "not-a-draft" };
  }

  if (version !== QUIZ_DRAFT_SCHEMA_VERSION) {
    return { ok: false, error: "version", version: version as number };
  }

  const parsed = quizDraftSchema.safeParse(input);

  if (!parsed.success) {
    return { ok: false, error: "not-a-draft" };
  }

  const draft = parsed.data;

  if (hasDuplicates(collectDraftIds(draft))) {
    return { ok: false, error: "duplicate-id" };
  }

  const notices: QuizDraftNotice[] = [];
  const orientationIds = new Set(draft.orientations.map(({ id }) => id));
  const categoryIds = new Set(draft.categories.map(({ id }) => id));
  const axisIds = new Set(draft.axes.map(({ id }) => id));

  reportKeys("quiz", draft, "quiz", notices);

  const orientations = renumberByPosition(
    draft.orientations,
    "orientations",
    notices,
  ).map((orientation, index) => {
    reportKeys("orientation", orientation, `orientations.${index}`, notices);

    return {
      ...orientation,
      linkedOrientationIds: keepKnownIds(
        orientation.linkedOrientationIds,
        orientationIds,
        `orientations.${index}.linkedOrientationIds`,
        notices,
      ),
    };
  });

  const categories = renumberByPosition(
    draft.categories,
    "categories",
    notices,
  );

  for (const [index, category] of categories.entries()) {
    reportKeys("category", category, `categories.${index}`, notices);
  }

  const questions = renumberByPosition(
    draft.questions,
    "questions",
    notices,
  ).map((question, index) => {
    const path = `questions.${index}`;

    reportKeys("question", question, path, notices);

    return {
      ...question,
      categoryId: keepKnownId(
        question.categoryId,
        categoryIds,
        `${path}.categoryId`,
        notices,
      ),
      answers: renumberByPosition(
        question.answers,
        `${path}.answers`,
        notices,
      ).map((answer, answerIndex) => {
        const answerPath = `${path}.answers.${answerIndex}`;

        reportKeys("answer", answer, answerPath, notices);

        return {
          ...answer,
          effects: answer.effects.filter((effect, effectIndex) => {
            const effectPath = `${answerPath}.effects.${effectIndex}`;

            if (!orientationIds.has(effect.orientationId)) {
              notices.push({ code: "reference-dropped", path: effectPath });

              return false;
            }

            if (!(Number.isFinite(effect.weight) && effect.weight > 0)) {
              notices.push({ code: "effect-dropped", path: effectPath });

              return false;
            }

            return true;
          }),
        };
      }),
    };
  });

  const axes = renumberByPosition(draft.axes, "axes", notices).map(
    (axis, index) => {
      const path = `axes.${index}`;

      reportKeys("axis", axis, path, notices);

      return {
        ...axis,
        categoryId: keepKnownId(
          axis.categoryId,
          categoryIds,
          `${path}.categoryId`,
          notices,
        ),
        sides: {
          start: keepKnownIds(
            axis.sides.start,
            orientationIds,
            `${path}.sides.start`,
            notices,
          ),
          end: keepKnownIds(
            axis.sides.end,
            orientationIds,
            `${path}.sides.end`,
            notices,
          ),
        },
      };
    },
  );

  const resultModules = renumberByPosition(
    draft.resultModules,
    "resultModules",
    notices,
  ).map((module, index) => ({
    ...module,
    orientationIds: keepKnownIds(
      module.orientationIds,
      orientationIds,
      `resultModules.${index}.orientationIds`,
      notices,
    ),
    axisIds: keepKnownIds(
      module.axisIds,
      axisIds,
      `resultModules.${index}.axisIds`,
      notices,
    ),
  }));

  return {
    ok: true,
    draft: {
      ...draft,
      orientations,
      categories,
      questions,
      axes,
      resultModules,
    },
    notices,
  };
};
