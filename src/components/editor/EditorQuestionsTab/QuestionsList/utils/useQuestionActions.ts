import { useLingui } from "@lingui/react/macro";

import { ANSWER_STEPS } from "@/constants/quiz-draft";
import { useEditorDraft } from "@/utils/editor/useEditorDraft";
import { createDraftId } from "@/utils/quiz-draft/createDraftId";
import { addAnswer } from "@/utils/quiz-draft/operations/addAnswer";
import { addAnswerScale } from "@/utils/quiz-draft/operations/addAnswerScale";
import { duplicateQuestion } from "@/utils/quiz-draft/operations/duplicateQuestion";
import { moveAnswer } from "@/utils/quiz-draft/operations/moveAnswer";
import { moveListItem } from "@/utils/quiz-draft/operations/moveListItem";
import { moveQuestionToCategory } from "@/utils/quiz-draft/operations/moveQuestionToCategory";
import { removeListItem } from "@/utils/quiz-draft/operations/removeListItem";
import { setAnswerEffects } from "@/utils/quiz-draft/operations/setAnswerEffects";
import { setAnswerStep } from "@/utils/quiz-draft/operations/setAnswerStep";
import { setAnswerWeight } from "@/utils/quiz-draft/operations/setAnswerWeight";
import { setCopyValue } from "@/utils/quiz-draft/operations/setCopyValue";

import { findMovedItem } from "./findMovedItem";

// What the controls of a question card and of its sub-tabs change in the
// draft, in the language the editor edits. A reorder by "up", "down" or the
// keyboard hands back a whole new order: a question moved in a filtered
// list takes the place, in the whole quiz, of the one it passed.
export const useQuestionActions = () => {
  const { i18n } = useLingui();
  const { draft, apply } = useEditorDraft();
  const lang = draft.languages.default;
  const write = (questionId: string, key: string, value: string) =>
    apply((each) =>
      setCopyValue(
        each,
        { entity: "question", id: questionId },
        key,
        lang,
        value,
      ),
    );

  return {
    setText: (questionId: string, text: string) =>
      write(questionId, "text", text),
    setExplanation: (questionId: string, explanation: string) =>
      write(questionId, "explanation", explanation),
    setCategory: (questionId: string, categoryId: string | null) =>
      apply((each) => moveQuestionToCategory(each, questionId, categoryId)),
    duplicate: (questionId: string) =>
      apply((each) => duplicateQuestion(each, questionId)),
    remove: (questionId: string) =>
      apply((each) => removeListItem(each, "questions", questionId)),
    reorder: (previous: readonly string[], next: readonly string[]) => {
      const moved = findMovedItem(previous, next);

      if (!moved) return;

      apply((each) =>
        moveListItem(
          each,
          "questions",
          moved.id,
          each.questions.findIndex(({ id }) => id === moved.overId),
        ),
      );
    },
    setAnswerText: (questionId: string, answerId: string, text: string) =>
      apply((each) =>
        setCopyValue(
          each,
          { entity: "answer", questionId, id: answerId },
          "text",
          lang,
          text,
        ),
      ),
    setAnswerStep: (
      questionId: string,
      answerId: string,
      step: string | null,
    ) => apply((each) => setAnswerStep(each, questionId, answerId, step)),
    setAnswerWeight: (questionId: string, answerId: string, weight: number) =>
      apply((each) => setAnswerWeight(each, questionId, answerId, weight)),
    reorderAnswers: (questionId: string, next: readonly string[]) =>
      apply((each) => {
        const moved = findMovedItem(
          each.questions
            .find(({ id }) => id === questionId)
            ?.answers.map(({ id }) => id) ?? [],
          next,
        );

        return moved
          ? moveAnswer(each, questionId, moved.id, next.indexOf(moved.id))
          : each;
      }),
    addAnswer: (questionId: string, text: string) =>
      apply((each) =>
        addAnswer(each, questionId, {
          id: createDraftId(),
          effects: [],
          config: [],
          copies: [{ key: "text", lang, value: text }],
        }),
      ),
    addScale: (questionId: string) =>
      apply((each) =>
        addAnswerScale(
          each,
          questionId,
          Object.fromEntries(
            Object.entries(ANSWER_STEPS).map(([step, { label }]) => [
              step,
              i18n._(label),
            ]),
          ),
          lang,
        ),
      ),
    setMatching: (
      questionId: string,
      answerId: string,
      orientationIds: string[],
    ) =>
      apply((each) =>
        setAnswerEffects(each, questionId, answerId, orientationIds),
      ),
  };
};
