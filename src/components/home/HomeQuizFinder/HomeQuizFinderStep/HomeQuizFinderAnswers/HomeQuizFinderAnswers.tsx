import { useLingui } from "@lingui/react";

import { SurveyAnswer } from "@/components/survey/SurveyAnswer/SurveyAnswer";

import type { HomeQuizFinderAnswersProps } from "./HomeQuizFinderAnswers.types";
import { useAnswerFocus } from "./utils/useAnswerFocus";

// The answers of a question of the finder as the survey's own buttons of a
// quiz's own answers, two by two from the tablet up - the last one across
// both columns when it is alone in its row - and one under the other on a
// phone. They are one radio group named by the question, with the answer
// chosen before marked: Tab reaches one answer, the arrows move between them
// and Space or Enter chooses. An answer reports itself once its press has
// played.
export const HomeQuizFinderAnswers = ({
  label,
  answers,
  chosenId,
  isFocusedOnMount,
  onAnswer,
}: HomeQuizFinderAnswersProps) => {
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
      className="grid w-full grid-cols-1 gap-2 md:grid-cols-2"
    >
      {answers.map((answer, index) => (
        <div
          key={answer.id}
          className={
            isLastAlone && index === answers.length - 1
              ? "md:col-span-2"
              : undefined
          }
        >
          <SurveyAnswer
            title={i18n._(answer.label)}
            type="custom"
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
