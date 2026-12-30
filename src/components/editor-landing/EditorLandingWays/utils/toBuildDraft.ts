import type { QuizDraft } from "@/types/quiz-draft";

const SHOWN_STEPS = ["agree", "disagree"];
const SHOWN_MODULES = ["header", "horizontal_bar"];

// The lead example in the size the section can show: its identities alone,
// two answers to a question, and a result page of the header and the
// ranking. Everything else is the draft as the editor holds it, so the
// result is computed by the app.
export const toBuildDraft = (draft: QuizDraft): QuizDraft => {
  const orientations = draft.orientations.filter(
    ({ kind }) => kind === "identity",
  );
  const ids = new Set(orientations.map(({ id }) => id));

  return {
    ...draft,
    orientations,
    axes: [],
    questions: draft.questions.map((question) => ({
      ...question,
      answers: question.answers
        .filter(({ config }) =>
          config.some(
            ({ key, value }) =>
              key === "step" && SHOWN_STEPS.includes(String(value)),
          ),
        )
        .map((answer) => ({
          ...answer,
          effects: answer.effects.filter(({ orientationId }) =>
            ids.has(orientationId),
          ),
        })),
    })),
    resultModules: draft.resultModules.filter(({ type }) =>
      SHOWN_MODULES.includes(type),
    ),
  };
};
