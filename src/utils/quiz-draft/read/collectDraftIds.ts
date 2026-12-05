import type { QuizDraft } from "@/types/quiz-draft";

// Every identifier a quiz draft holds, its own included, in document order.
export const collectDraftIds = (draft: QuizDraft): string[] => [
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
