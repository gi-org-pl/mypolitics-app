import { Trans } from "@lingui/react/macro";

import { SurveyAnswer } from "@/components/survey/SurveyAnswer/SurveyAnswer";
import { SurveyShortcutButton } from "@/components/survey/SurveyShortcutButton/SurveyShortcutButton";
import { isButtonPress } from "@/utils/event/isButtonPress";
import { getAnswerShortcut } from "@/utils/survey/shortcuts/getAnswerShortcut";
import { useAnswerShortcuts } from "@/utils/survey/shortcuts/useAnswerShortcuts";
import {
  CONTINUE_CLASS_NAME,
  SKIP_CLASS_NAME,
} from "./SurveyQuestionnaireAnswers.constants";
import type { SurveyQuestionnaireAnswersProps } from "./SurveyQuestionnaireAnswers.types";
import { useAnswersToDraw } from "./utils/useAnswersToDraw";

// The answers of a question, as a group named by its statement, and the skip
// button under the last one. An answer reports its press only when its
// acknowledgement has played, so the press is caught here, on the group, at
// the moment it happens. Keys 1-9 choose the answers in their order, and the
// numbers show while Ctrl or Meta is held (`useAnswerShortcuts`); the right
// arrow skips the question.
//
// An answer is drawn disabled or selected only while its question stays on
// screen answered: the given one is marked by its border alone, for a check
// mark would say it is right, the others are out of reach, and a continue
// button stands in place of the skip button, with its key.
export const SurveyQuestionnaireAnswers = ({
  question,
  givenAnswerId,
  onPress,
  onAnswer,
  onSkip,
  onContinue,
}: SurveyQuestionnaireAnswersProps) => {
  const answers = useAnswersToDraw(question);
  const { listRef, isHintShown } = useAnswerShortcuts<HTMLDivElement>();
  const isGiven = givenAnswerId !== undefined;

  return (
    <div className="flex w-full flex-col gap-4">
      <div
        ref={listRef}
        role="group"
        aria-label={question.text}
        onClick={(event) =>
          !isGiven &&
          isButtonPress(event) &&
          // A click made by a key has no pointer behind it, so it counts none.
          onPress(event.detail === 0 ? "keyboard" : "button")
        }
        className="flex w-full flex-col gap-2"
      >
        {answers.map(({ id, label, kind, step }, index) => (
          <SurveyAnswer
            key={id}
            title={label}
            type={kind}
            step={step}
            isSelected={id === givenAnswerId}
            isDisabled={isGiven && id !== givenAnswerId}
            shortcut={isGiven ? undefined : getAnswerShortcut(index)}
            isShortcutShown={isHintShown}
            onClick={isGiven ? undefined : () => onAnswer(id)}
          />
        ))}
      </div>
      <SurveyShortcutButton
        shortcut="ArrowRight"
        type="ghost"
        variant="primary"
        onClick={
          givenAnswerId === undefined ? onSkip : () => onContinue(givenAnswerId)
        }
        className={isGiven ? CONTINUE_CLASS_NAME : SKIP_CLASS_NAME}
      >
        {isGiven ? <Trans>Dalej</Trans> : <Trans>Pomiń</Trans>}
      </SurveyShortcutButton>
    </div>
  );
};
