import type { EditorDropAction } from "@/types/editor-dnd";
import { useEditorDraft } from "@/utils/editor/useEditorDraft";
import { readAnswersListId } from "@/utils/editor-dnd/readAnswersListId";
import { readAnswerTargetId } from "@/utils/editor-dnd/readAnswerTargetId";
import { addAnswerEffect } from "@/utils/quiz-draft/operations/addAnswerEffect";
import { moveAnswer } from "@/utils/quiz-draft/operations/moveAnswer";
import { moveListItem } from "@/utils/quiz-draft/operations/moveListItem";

import { QUESTIONS_LIST_ID } from "../EditorQuestionsTab.constants";

// What a finished drag does in Pytania: a question dropped on another takes
// its place in the whole quiz (also when the list is filtered), an answer
// dropped on another of its question takes that one's place, and a pill
// dropped on an answer of the open card supports that answer.
export const useQuestionsDrop = () => {
  const { apply } = useEditorDraft();

  return (action: EditorDropAction) => {
    if (action.type === "place") {
      const target = readAnswerTargetId(action.targetId);

      if (target) {
        apply((each) =>
          addAnswerEffect(
            each,
            target.questionId,
            target.answerId,
            action.orientationId,
          ),
        );
      }
      return;
    }

    const { listId, activeId, overId } = action;

    if (listId === QUESTIONS_LIST_ID) {
      apply((each) => {
        const index = each.questions.findIndex(({ id }) => id === overId);

        return index === -1
          ? each
          : moveListItem(each, "questions", activeId, index);
      });
      return;
    }

    const questionId = readAnswersListId(listId);

    if (questionId) {
      apply((each) => {
        const index =
          each.questions
            .find(({ id }) => id === questionId)
            ?.answers.findIndex(({ id }) => id === overId) ?? -1;

        return index === -1
          ? each
          : moveAnswer(each, questionId, activeId, index);
      });
    }
  };
};
