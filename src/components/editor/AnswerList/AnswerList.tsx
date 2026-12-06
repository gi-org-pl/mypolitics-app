import { useLingui } from "@lingui/react/macro";

import { EditorSortableList } from "@/components/editor/EditorSortableList/EditorSortableList";
import {
  ANSWER_STEPS,
  QUIZ_DRAFT_ISSUE_MESSAGES,
  QUIZ_DRAFT_LIMITS,
} from "@/constants/quiz-draft";
import { getAnswersListId } from "@/utils/editor-dnd/getAnswersListId";
import { AnswerGhost } from "./AnswerGhost/AnswerGhost";
import type { AnswerListProps } from "./AnswerList.types";
import { AnswerRow } from "./AnswerRow/AnswerRow";
import { AnswerScaleButton } from "./AnswerScaleButton/AnswerScaleButton";
import { findRepeatedSteps } from "./utils/findRepeatedSteps";
import { useNewAnswerFocus } from "./utils/useNewAnswerFocus";

// The answers of a question (its answers sub-tab): one row per answer in
// order, reordered by the grip, then the outline answer, then the action
// that adds the agreement scale - left out once the question has every
// step. There is no question type to choose: answers that all have a step
// make a scale question. Over the soft limit of answers, a warning shows
// above the outline answer.
export const AnswerList = ({
  questionId,
  answers,
  onTextChange,
  onStepChange,
  onWeightChange,
  onReorder,
  onAdd,
  onAddScale,
}: AnswerListProps) => {
  const { t, i18n } = useLingui();
  const ids = answers.map(({ id }) => id);
  const newAnswer = useNewAnswerFocus(ids);
  const repeated = findRepeatedSteps(answers);
  const hasEveryStep = Object.keys(ANSWER_STEPS).every((step) =>
    answers.some((answer) => answer.step === step),
  );

  return (
    <div className="flex w-full flex-col gap-2">
      <ol ref={newAnswer.listRef} className="flex flex-col gap-2">
        <EditorSortableList
          listId={getAnswersListId(questionId)}
          ids={ids}
          getLabel={(id) =>
            answers.find((answer) => answer.id === id)?.text.trim() ||
            t`Odpowiedź bez treści`
          }
          onReorder={onReorder}
          renderItem={(id, controls) => {
            const answer = answers.find((item) => item.id === id);

            return (
              answer && (
                <AnswerRow
                  answer={answer}
                  controls={controls}
                  isRepeatedStep={repeated.has(id)}
                  onTextChange={(text) => onTextChange(id, text)}
                  onStepChange={(step) => onStepChange(id, step)}
                  onWeightChange={(weight) => onWeightChange(id, weight)}
                />
              )
            );
          }}
        />
      </ol>
      {answers.length > QUIZ_DRAFT_LIMITS.answersPerQuestion && (
        <p className="ms-7 text-xs leading-4 text-gi-dark-gray">
          {i18n._(QUIZ_DRAFT_ISSUE_MESSAGES["limit.answers"])}
        </p>
      )}
      <AnswerGhost
        onAdd={(text) => {
          newAnswer.expect();
          onAdd(text);
        }}
      />
      {!hasEveryStep && <AnswerScaleButton onAddScale={onAddScale} />}
    </div>
  );
};
