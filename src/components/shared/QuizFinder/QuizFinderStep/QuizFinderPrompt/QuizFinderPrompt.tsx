import { Button } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";

import arrowLeftIcon from "@/assets/icons/arrow-left.svg";
import { SurveyQuestion } from "@/components/survey/SurveyQuestion/SurveyQuestion";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import {
  PROMPT_CLASS_NAME,
  PROMPT_PLACE_CLASS_NAME,
} from "../../QuizFinder.constants";
import { QuizFinderIllustration } from "./QuizFinderIllustration/QuizFinderIllustration";
import type { QuizFinderPromptProps } from "./QuizFinderPrompt.types";

// The question as the questionnaire shows it: the way back to the previous
// question - the questionnaire's outlined arrow, which cannot be pressed at
// the first question - the place of the question and, at the end of the
// row, the pictures of its answers, which show what it asks about, over the
// question's own bubble.
export const QuizFinderPrompt = ({
  ref,
  position,
  count,
  text,
  icons,
  onBack,
}: QuizFinderPromptProps) => {
  const { t } = useLingui();

  return (
    <div ref={ref} className={PROMPT_CLASS_NAME}>
      <div className="flex items-center gap-3">
        <Button
          type="outlined"
          variant="primary"
          isIconButton
          htmlType="button"
          aria-label={t`Poprzednie pytanie`}
          disabled={position === 1}
          onClick={onBack}
          className={`size-12 shrink-0 border-gi-dark-ash bg-background hover:bg-gi-primary/10 data-[disabled=true]:border-gi-dark-ash data-[disabled=true]:text-gi-dark-ash ${FOCUS_CLASS_NAME}`}
        >
          <span
            aria-hidden="true"
            className={`${BUTTON_ICON_MASK_CLASS_NAME} h-6 w-5.25 mask-contain forced-colors:in-data-[disabled=true]:bg-[color:GrayText]`}
            style={getIconMaskStyle(arrowLeftIcon)}
          />
        </Button>
        <p className={`${PROMPT_PLACE_CLASS_NAME} text-gi-primary`}>
          <Trans>
            pytanie {position} z {count}
          </Trans>
        </p>
        <QuizFinderIllustration icons={icons} />
      </div>
      <SurveyQuestion question={text} />
    </div>
  );
};
