import { Trans } from "@lingui/react/macro";

import { SurveyAnswer } from "@/components/survey/SurveyAnswer/SurveyAnswer";
import { SurveyShortcutButton } from "@/components/survey/SurveyShortcutButton/SurveyShortcutButton";
import { isButtonPress } from "@/utils/event/isButtonPress";
import { getAnswerShortcut } from "@/utils/survey/shortcuts/getAnswerShortcut";
import { useAnswerShortcuts } from "@/utils/survey/shortcuts/useAnswerShortcuts";
import { SKIP_CLASS_NAME } from "./SurveyQuestionnaireAnswers.constants";
import type { SurveyQuestionnaireAnswersProps } from "./SurveyQuestionnaireAnswers.types";
import { useAnswersToDraw } from "./utils/useAnswersToDraw";

// The answers of a question, as a group named by its statement, and the skip
// button under the last one. An answer reports its press only when its
// acknowledgement has played, so the press is caught here, on the group, at
// the moment it happens. An answer of a question is never drawn disabled; on
// a question the taker stepped back to, the answer they gave before is drawn
// selected, so they can see it and pick it or another again. Keys 1-9 choose the answers in their order, and the
// numbers show while Ctrl or Meta is held (`useAnswerShortcuts`); the right
// arrow skips the question.
export const SurveyQuestionnaireAnswers = ({
  question,
  previousAnswerId,
  onPress,
  onAnswer,
  onSkip,
}: SurveyQuestionnaireAnswersProps) => {
  const answers = useAnswersToDraw(question);
  const { listRef, isHintShown } = useAnswerShortcuts<HTMLDivElement>();

  return (
    <div className="flex w-full flex-col gap-4">
      <div
        ref={listRef}
        role="group"
        aria-label={question.text}
        onClick={(event) => isButtonPress(event) && onPress()}
        className="flex w-full flex-col gap-2"
      >
        {answers.map(({ id, label, kind }, index) => (
          <SurveyAnswer
            key={id}
            title={label}
            type={kind}
            isSelected={id === previousAnswerId}
            shortcut={getAnswerShortcut(index)}
            isShortcutShown={isHintShown}
            onClick={() => onAnswer(id)}
          />
        ))}
      </div>
      <SurveyShortcutButton
        shortcut="ArrowRight"
        type="ghost"
        variant="primary"
        onClick={onSkip}
        className={SKIP_CLASS_NAME}
      >
        <Trans>Pomiń</Trans>
      </SurveyShortcutButton>
    </div>
  );
};
