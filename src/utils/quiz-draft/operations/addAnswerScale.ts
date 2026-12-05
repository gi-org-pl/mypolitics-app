import { ANSWER_STEPS } from "@/constants/quiz-draft";
import type { QuizDraft } from "@/types/quiz-draft";
import { createDraftId } from "@/utils/quiz-draft/createDraftId";
import { readConfig } from "@/utils/quiz-draft/keys/readConfig";

import { addAnswer } from "./addAnswer";

// "Dodaj skalę zgadzam się / nie zgadzam": adds the steps of the agreement
// scale the question does not have yet, each with its text (in `lang`) and
// its default weight.
export const addAnswerScale = (
  draft: QuizDraft,
  questionId: string,
  texts: Record<string, string>,
  lang: string,
  createId: () => string = createDraftId,
): QuizDraft => {
  const question = draft.questions.find(({ id }) => id === questionId);

  if (!question) {
    return draft;
  }

  const present = new Set(
    question.answers.map((answer) =>
      readConfig("answer", answer.config, "step"),
    ),
  );

  return Object.entries(ANSWER_STEPS)
    .filter(([step]) => !present.has(step))
    .reduce(
      (next, [step, { defaultWeight }]) =>
        addAnswer(next, questionId, {
          id: createId(),
          effects: [],
          config: [
            { key: "step", value: step },
            { key: "weight", value: defaultWeight },
          ],
          copies: [{ key: "text", lang, value: texts[step] ?? "" }],
        }),
      draft,
    );
};
