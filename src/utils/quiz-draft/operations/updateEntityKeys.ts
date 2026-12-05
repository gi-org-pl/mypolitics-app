import type { DraftEntityRef, KeyLists, QuizDraft } from "@/types/quiz-draft";

import { applyKeyListsChange } from "./applyKeyListsChange";
import { updateAnswer } from "./updateAnswer";
import { updateQuestion } from "./updateQuestion";

const LIST_OF = {
  orientation: "orientations",
  category: "categories",
  axis: "axes",
} as const;

// The draft with the `config` and `copies` of one entity changed.
export const updateEntityKeys = (
  draft: QuizDraft,
  ref: DraftEntityRef,
  change: (lists: KeyLists) => KeyLists,
): QuizDraft => {
  switch (ref.entity) {
    case "quiz": {
      return applyKeyListsChange(draft, change);
    }
    case "question": {
      return updateQuestion(draft, ref.id, (question) =>
        applyKeyListsChange(question, change),
      );
    }
    case "answer": {
      return updateAnswer(draft, ref.questionId, ref.id, (answer) =>
        applyKeyListsChange(answer, change),
      );
    }
    default: {
      const list = LIST_OF[ref.entity];

      return {
        ...draft,
        [list]: draft[list].map((item: KeyLists & { id: string }) =>
          item.id === ref.id ? applyKeyListsChange(item, change) : item,
        ),
      };
    }
  }
};
