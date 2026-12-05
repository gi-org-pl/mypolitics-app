import { QUIZ_DRAFT_SCHEMA_VERSION } from "@/constants/quiz-draft";
import { quizDraftSchema } from "@/services/draft-store/schemas/quizDraft";
import type {
  ConfigPair,
  Copy,
  QuizDraft,
  QuizDraftEntity,
  QuizDraftNotice,
  QuizDraftReadResult,
} from "@/types/quiz-draft";

import { findKeyDefinition } from "./findKeyDefinition";

type Positioned = { id: string; position: number };

const collectIds = (draft: QuizDraft): string[] => [
  draft.id,
  ...draft.assets.map(({ id }) => id),
  ...draft.orientations.map(({ id }) => id),
  ...draft.categories.map(({ id }) => id),
  ...draft.axes.map(({ id }) => id),
  ...draft.resultModules.map(({ id }) => id),
  ...draft.questions.flatMap((question) => [
    question.id,
    ...question.answers.map(({ id }) => id),
  ]),
];

const hasDuplicates = (ids: readonly string[]): boolean =>
  new Set(ids).size !== ids.length;

// Sorted by position, then renumbered from 0 when the positions were not
// already 0, 1, 2, ... in that order.
const renumber = <Item extends Positioned>(
  items: readonly Item[],
  path: string,
  notices: QuizDraftNotice[],
): Item[] => {
  const sorted = items
    .map((item, index) => ({ item, index }))
    .sort((a, b) => a.item.position - b.item.position || a.index - b.index)
    .map(({ item }) => item);
  const isClean = sorted.every((item, index) => item.position === index);

  if (isClean) {
    return sorted;
  }

  notices.push({ code: "positions-renumbered", path });

  return sorted.map((item, index) => ({ ...item, position: index }));
};

const keepKnownIds = (
  ids: readonly string[],
  known: ReadonlySet<string>,
  path: string,
  notices: QuizDraftNotice[],
): string[] =>
  ids.filter((id, index) => {
    if (known.has(id)) {
      return true;
    }

    notices.push({ code: "reference-dropped", path: `${path}.${index}` });

    return false;
  });

const keepKnownId = (
  id: string | null,
  known: ReadonlySet<string>,
  path: string,
  notices: QuizDraftNotice[],
): string | null => {
  if (id === null || known.has(id)) {
    return id;
  }

  notices.push({ code: "reference-dropped", path });

  return null;
};

const reportUnknownKeys = (
  entity: QuizDraftEntity,
  lists: { config: readonly ConfigPair[]; copies: readonly Copy[] },
  path: string,
  notices: QuizDraftNotice[],
): void => {
  for (const { key } of [...lists.config, ...lists.copies]) {
    if (!findKeyDefinition(entity, key)) {
      notices.push({ code: "unknown-key", path: `${path}.${key}` });
    }
  }
};

// Reads a stored or imported document of the current version. The shape is
// checked by the schema; then what holds between the parts: identifiers are
// unique, references point at what the draft has, positions run from 0.
// What can be repaired is repaired and reported; unknown keys are kept as
// they are, for a newer app. Older versions go through the migrations first.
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

  if (hasDuplicates(collectIds(draft))) {
    return { ok: false, error: "duplicate-id" };
  }

  const notices: QuizDraftNotice[] = [];
  const orientationIds = new Set(draft.orientations.map(({ id }) => id));
  const categoryIds = new Set(draft.categories.map(({ id }) => id));
  const axisIds = new Set(draft.axes.map(({ id }) => id));

  reportUnknownKeys("quiz", draft, "quiz", notices);

  const orientations = renumber(
    draft.orientations,
    "orientations",
    notices,
  ).map((orientation, index) => {
    reportUnknownKeys(
      "orientation",
      orientation,
      `orientations.${index}`,
      notices,
    );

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

  const categories = renumber(draft.categories, "categories", notices);

  for (const [index, category] of categories.entries()) {
    reportUnknownKeys("category", category, `categories.${index}`, notices);
  }

  const questions = renumber(draft.questions, "questions", notices).map(
    (question, index) => {
      const path = `questions.${index}`;

      reportUnknownKeys("question", question, path, notices);

      return {
        ...question,
        categoryId: keepKnownId(
          question.categoryId,
          categoryIds,
          `${path}.categoryId`,
          notices,
        ),
        answers: renumber(question.answers, `${path}.answers`, notices).map(
          (answer, answerIndex) => {
            const answerPath = `${path}.answers.${answerIndex}`;

            reportUnknownKeys("answer", answer, answerPath, notices);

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
          },
        ),
      };
    },
  );

  const axes = renumber(draft.axes, "axes", notices).map((axis, index) => {
    const path = `axes.${index}`;

    reportUnknownKeys("axis", axis, path, notices);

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
  });

  const resultModules = renumber(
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
