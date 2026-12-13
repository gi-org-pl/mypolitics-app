import { Button } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import resetIcon from "@/assets/icons/reset.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import { QuizFinderChip } from "./QuizFinderChip/QuizFinderChip";
import type { QuizFinderSummaryProps } from "./QuizFinderSummary.types";
import { getChosenAnswer } from "./utils/getChosenAnswer";

// The answers of the finder once every question is answered: a pill per
// answer, which opens its question again, and the questionnaire's outlined
// button that starts over. It grows in from a little smaller, as a question
// does.
export const QuizFinderSummary = ({
  questions,
  answers,
  onEdit,
  onRestart,
}: QuizFinderSummaryProps) => {
  const { t, i18n } = useLingui();

  return (
    <div className="flex w-full items-start justify-between gap-3 motion-safe:transition-[opacity,scale] motion-safe:duration-250 motion-safe:ease-in-out motion-safe:starting:scale-95 motion-safe:starting:opacity-0 md:items-center">
      <ul
        aria-label={t`Twoje odpowiedzi`}
        className="flex min-w-0 flex-wrap gap-2"
      >
        {questions.map((question, index) => {
          const chosen = getChosenAnswer(question, answers[index]);

          return (
            <li key={question.id} className="min-w-0">
              <QuizFinderChip
                name={i18n._(question.name)}
                answer={i18n._(chosen.label)}
                icon={chosen.icon}
                onEdit={() => onEdit(index)}
              />
            </li>
          );
        })}
      </ul>
      <Button
        type="outlined"
        variant="primary"
        isIconButton
        htmlType="button"
        aria-label={t`Zacznij od nowa`}
        title={t`Zacznij od nowa`}
        onClick={onRestart}
        className={`size-10 shrink-0 border-gi-dark-ash bg-background hover:bg-gi-primary/10 ${FOCUS_CLASS_NAME}`}
      >
        <span
          aria-hidden="true"
          className={`${BUTTON_ICON_MASK_CLASS_NAME} size-5 mask-contain`}
          style={getIconMaskStyle(resetIcon)}
        />
      </Button>
    </div>
  );
};
