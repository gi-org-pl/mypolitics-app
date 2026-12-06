import type { MatchingAnswer } from "@/components/editor/AnswerMatching/AnswerMatching.types";
import type { ListedOrientation } from "@/types/orientation";
import type { QuestionDraft } from "@/types/quiz-draft";

import { toAnswerListItems } from "./toAnswerListItems";

// The answers of a question as its Dopasowanie shows them: each with the
// orientations it supports, in order. An effect on an orientation the quiz
// does not list is left out.
export const toMatchingAnswers = (
  question: QuestionDraft,
  orientations: ReadonlyMap<string, ListedOrientation>,
  lang: string,
): MatchingAnswer[] =>
  toAnswerListItems(question, lang).map((answer, index) => ({
    ...answer,
    orientations: question.answers[index].effects.flatMap(
      ({ orientationId }) => {
        const orientation = orientations.get(orientationId);

        return orientation ? [orientation] : [];
      },
    ),
  }));
