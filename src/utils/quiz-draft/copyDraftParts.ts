import { QUIZ_DRAFT_SCHEMA_VERSION } from "@/constants/quiz-draft";
import type { DraftCopyPart, QuizDraft } from "@/types/quiz-draft";

import { createDraftId } from "./createDraftId";

export interface DraftCopyOptions {
  id: string; // the new draft's
  title: string; // in the source's default language
  parts: ReadonlySet<DraftCopyPart>;
  questionIds?: readonly string[]; // the questions to copy; all when absent
  now?: Date;
  createId?: () => string;
}

// A new draft made of the chosen parts of another. Everything copied gets a
// new id, and every reference follows it; a reference to a part that was
// not copied is dropped: questions copied without their orientations lose
// their effects (validation then lists them as unmatched), without their
// categories they have none, and axes and modules keep only the
// orientations and axes that came along. The banner and the logo come only
// with the description, as the same asset ids - the caller copies the
// images (`copyDraftAssets`), so no image is shared between drafts.
export const copyDraftParts = (
  source: QuizDraft,
  {
    id,
    title,
    parts,
    questionIds,
    now = new Date(),
    createId = createDraftId,
  }: DraftCopyOptions,
): QuizDraft => {
  const ids = new Map<string, string>();
  const renew = (old: string) => {
    const next = createId();

    ids.set(old, next);
    return next;
  };
  const keep = (old: string) => ids.get(old);
  const keepAll = (list: readonly string[]) =>
    list.flatMap((old) => ids.get(old) ?? []);

  const orientations = parts.has("orientations")
    ? source.orientations.map((each) => ({ ...each, id: renew(each.id) }))
    : [];
  const categories = parts.has("categories")
    ? source.categories.map((each) => ({ ...each, id: renew(each.id) }))
    : [];
  const picked = questionIds && new Set(questionIds);
  const questions = parts.has("questions")
    ? source.questions
        .filter((each) => !picked || picked.has(each.id))
        .map((question, position) => ({
          ...question,
          id: renew(question.id),
          position,
          categoryId:
            question.categoryId && (keep(question.categoryId) ?? null),
          answers: question.answers.map((answer) => ({
            ...answer,
            id: createId(),
            effects: answer.effects.flatMap((effect) => {
              const orientationId = keep(effect.orientationId);

              return orientationId ? [{ ...effect, orientationId }] : [];
            }),
          })),
        }))
    : [];
  const axes = parts.has("axes")
    ? source.axes.map((axis) => ({
        ...axis,
        id: renew(axis.id),
        categoryId: axis.categoryId && (keep(axis.categoryId) ?? null),
        sides: {
          start: keepAll(axis.sides.start),
          end: keepAll(axis.sides.end),
        },
      }))
    : [];
  const resultModules = parts.has("resultModules")
    ? source.resultModules.map((module) => ({
        ...module,
        id: createId(),
        orientationIds: keepAll(module.orientationIds),
        axisIds: keepAll(module.axisIds),
      }))
    : [];
  const withDescription = parts.has("description");
  const lang = source.languages.default;

  return {
    schemaVersion: QUIZ_DRAFT_SCHEMA_VERSION,
    id,
    revision: 0,
    status: "draft",
    source: { kind: "copy", ref: source.id, importedAt: now.toISOString() },
    languages: source.languages,
    config: withDescription
      ? source.config.filter(({ key }) => key.startsWith("image."))
      : [],
    copies: [
      ...(title.trim() ? [{ key: "title", lang, value: title }] : []),
      ...(withDescription
        ? source.copies.filter(({ key }) => key === "description")
        : []),
    ],
    assets: withDescription ? source.assets : [],
    orientations: orientations.map((each) => ({
      ...each,
      linkedOrientationIds: keepAll(each.linkedOrientationIds),
    })),
    categories,
    questions,
    axes,
    resultModules,
  };
};
