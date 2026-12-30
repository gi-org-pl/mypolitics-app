import { Button } from "@gi-org-pl/athena";
import { Trans } from "@lingui/react/macro";

import { SurveyAnswer } from "@/components/survey/SurveyAnswer/SurveyAnswer";
import { SurveyQuestion } from "@/components/survey/SurveyQuestion/SurveyQuestion";
import { QUIET_BUTTON_CLASS_NAME } from "@/constants/button";
import { FADE_IN_CLASS_NAME } from "@/constants/motion";

import type { HolidayQuestionProps } from "./HolidayQuestion.types";

// One question of the example quiz as the questionnaire asks it. An answer
// reports its press only when its acknowledgement has played, so the press
// is caught on the box around it, at the moment it happens.
export const HolidayQuestion = ({
  question,
  step: givenStep,
  onPress,
  onAnswer,
}: HolidayQuestionProps) => (
  <div className="flex w-full flex-col gap-4">
    <div key={question.id} className={FADE_IN_CLASS_NAME}>
      <SurveyQuestion question={question.text} />
    </div>
    <div
      role="group"
      aria-label={question.text}
      className="flex w-full flex-col gap-2"
    >
      {question.possibleAnswers.map((answer) => (
        <div
          key={answer.step}
          onClickCapture={({ currentTarget }) => onPress(answer, currentTarget)}
        >
          <SurveyAnswer
            title={answer.text}
            type={answer.step ?? "custom"}
            isSelected={answer.step === givenStep}
            onClick={() => onAnswer(answer.step ?? null)}
          />
        </div>
      ))}
    </div>
    <Button
      type="ghost"
      variant="primary"
      onClick={() => onAnswer(null)}
      className={`${QUIET_BUTTON_CLASS_NAME} self-center text-gi-dark-gray`}
    >
      <Trans>Pomiń</Trans>
    </Button>
  </div>
);
