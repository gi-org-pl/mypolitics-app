import { useLingui } from "@lingui/react";

import { QuizOptionPicture } from "@/components/shared/QuizOptionPicture/QuizOptionPicture";
import { SurveyAnswer } from "@/components/survey/SurveyAnswer/SurveyAnswer";

import {
  ANSWERS_CLASS_NAME,
  LAST_ALONE_CLASS_NAME,
} from "../../QuizFinder.constants";
import type { QuizFinderAnswersProps } from "./QuizFinderAnswers.types";
import { useAnswerFocus } from "./utils/useAnswerFocus";

// The answers of a question of the finder as the survey's own buttons of a
// quiz's own answers, each with the picture of what it stands for in place
// of the mark of its type, two by two from the tablet up - the last one across
// both columns when it is alone in its row - and one under the other on a
// phone. They are one radio group named by the question, with the answer
// chosen before marked: Tab reaches one answer, the arrows move between them
// and Space or Enter chooses. An answer reports itself once its press has
// played.
export const QuizFinderAnswers = ({
  label,
  answers,
  chosenId,
  isFocusedOnMount,
  onAnswer,
}: QuizFinderAnswersProps) => {
  const { i18n } = useLingui();
  const chosenIndex = answers.findIndex(({ id }) => id === chosenId);
  const { groupRef, focusIndex, onKeyDown, onFocus } = useAnswerFocus(
    Math.max(0, chosenIndex),
    isFocusedOnMount,
  );
  const isLastAlone = answers.length % 2 === 1;

  return (
    <div
      ref={groupRef}
      role="radiogroup"
      aria-label={label}
      onKeyDown={onKeyDown}
      onFocus={onFocus}
      className={ANSWERS_CLASS_NAME}
    >
      {answers.map((answer, index) => (
        <div
          key={answer.id}
          className={
            isLastAlone && index === answers.length - 1
              ? LAST_ALONE_CLASS_NAME
              : undefined
          }
        >
          <SurveyAnswer
            title={i18n._(answer.label)}
            type="custom"
            icon={<QuizOptionPicture icon={answer.icon} />}
            isSelected={index === chosenIndex}
            radio={{
              isChecked: index === chosenIndex,
              isFocusable: index === focusIndex,
            }}
            onClick={() => onAnswer(answer.id)}
          />
        </div>
      ))}
    </div>
  );
};
