import type { DraftEntityRef, QuizDraft } from "@/types/quiz-draft";
import { getAnswerWeight } from "@/utils/quiz-draft/answers/getAnswerWeight";

import { updateAnswer } from "./updateAnswer";
import { updateEntityKeys } from "./updateEntityKeys";

// Removes a setting of an entity, so that it reads as its key's default.
// Removing an answer's weight or step changes what the answer is worth, so
// its effects take the weight it has afterwards.
export const removeConfigValue = (
  draft: QuizDraft,
  ref: DraftEntityRef,
  key: string,
): QuizDraft => {
  const next = updateEntityKeys(draft, ref, (lists) => ({
    ...lists,
    config: lists.config.filter((pair) => pair.key !== key),
  }));

  if (ref.entity !== "answer" || (key !== "weight" && key !== "step")) {
    return next;
  }

  return updateAnswer(next, ref.questionId, ref.id, (answer) => {
    const weight = getAnswerWeight(answer);

    return {
      ...answer,
      effects: answer.effects.map((effect) => ({ ...effect, weight })),
    };
  });
};
