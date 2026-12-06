import type { QuizDraft, ResultModuleDraft } from "@/types/quiz-draft";

// Changes one result module of the draft; the draft comes back unchanged
// when it has no module of that id.
export const updateResultModule = (
  draft: QuizDraft,
  moduleId: string,
  update: (module: ResultModuleDraft) => ResultModuleDraft,
): QuizDraft =>
  draft.resultModules.some(({ id }) => id === moduleId)
    ? {
        ...draft,
        resultModules: draft.resultModules.map((module) =>
          module.id === moduleId ? update(module) : module,
        ),
      }
    : draft;
