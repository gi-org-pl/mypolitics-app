import type {
  ConfigPair,
  Copy,
  DraftEntityRef,
  QuizDraft,
} from "@/types/quiz-draft";

import { updateAnswer } from "./updateAnswer";
import { updateQuestion } from "./updateQuestion";

type KeyLists = { config: ConfigPair[]; copies: Copy[] };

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
  const apply = <Item extends KeyLists>(item: Item): Item => ({
    ...item,
    ...change({ config: item.config, copies: item.copies }),
  });

  switch (ref.entity) {
    case "quiz": {
      return apply(draft);
    }
    case "question": {
      return updateQuestion(draft, ref.id, apply);
    }
    case "answer": {
      return updateAnswer(draft, ref.questionId, ref.id, apply);
    }
    default: {
      const list = LIST_OF[ref.entity];

      return {
        ...draft,
        [list]: draft[list].map((item: KeyLists & { id: string }) =>
          item.id === ref.id ? apply(item) : item,
        ),
      };
    }
  }
};
