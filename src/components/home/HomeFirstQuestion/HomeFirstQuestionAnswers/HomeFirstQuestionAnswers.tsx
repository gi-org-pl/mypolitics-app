import { useLingui } from "@lingui/react";

import { SurveyAnswer } from "@/components/survey/SurveyAnswer/SurveyAnswer";

import type { HomeFirstQuestionAnswersProps } from "./HomeFirstQuestionAnswers.types";
import { useAnswerFocus } from "./utils/useAnswerFocus";

// The answers of the question as the survey's own answer buttons, two by two
// from the tablet up and one under the other on a phone. They are one radio
// group named by the question: Tab reaches one answer, the arrows move
// between them and Space or Enter chooses. An answer reports itself once its
// press has played.
export const HomeFirstQuestionAnswers = ({
  label,
  answers,
  onAnswer,
}: HomeFirstQuestionAnswersProps) => {
  const { i18n } = useLingui();
  const { groupRef, focusIndex, onKeyDown, onFocus } = useAnswerFocus();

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
        <SurveyAnswer
          key={answer.id}
          title={i18n._(answer.text)}
          type={answer.kind}
          radio={{ isChecked: false, isFocusable: index === focusIndex }}
          onClick={() => onAnswer(answer.id)}
        />
      ))}
    </div>
  );
};
