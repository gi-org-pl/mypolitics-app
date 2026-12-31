import { useLingui } from "@lingui/react/macro";

import arrowLeftIcon from "@/assets/icons/arrow-left.svg";
import { SurveyShortcutButton } from "@/components/survey/SurveyShortcutButton/SurveyShortcutButton";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import { toTrimmedText } from "@/utils/text/toTrimmedText";

import {
  BUTTON_CLASS_NAME,
  BUTTON_ICON_CLASS_NAME,
} from "./SurveyControls.constants";
import type { SurveyControlsProps } from "./SurveyControls.types";
import { SurveyControlsOptions } from "./SurveyControlsOptions/SurveyControlsOptions";
import { SurveyControlsPill } from "./SurveyControlsPill/SurveyControlsPill";

export const SurveyControls = ({
  survey,
  quizName,
  label,
  categoryName,
  questionsLeft,
  isPreviousDisabled = false,
  isResetDisabled = false,
  previousLabel,
  onPrevious,
  onReset,
}: SurveyControlsProps) => {
  const { t } = useLingui();

  return (
    <div className="@container flex w-full items-center justify-between gap-1.5 min-[480px]:gap-2.5">
      <SurveyShortcutButton
        shortcut="ArrowLeft"
        hintPlacement="below"
        type="outlined"
        variant="primary"
        isIconButton
        aria-label={toTrimmedText(previousLabel) ?? t`Poprzednie pytanie`}
        disabled={isPreviousDisabled}
        onClick={onPrevious}
        className={BUTTON_CLASS_NAME}
      >
        <span
          aria-hidden="true"
          className={`${BUTTON_ICON_CLASS_NAME} h-5 w-4.5 min-[480px]:h-6 min-[480px]:w-5.25`}
          style={getIconMaskStyle(arrowLeftIcon)}
        />
      </SurveyShortcutButton>
      <SurveyControlsPill
        quizName={quizName}
        label={label}
        categoryName={categoryName}
        questionsLeft={questionsLeft}
      />
      <SurveyControlsOptions
        survey={survey}
        isResetDisabled={isResetDisabled}
        onReset={onReset}
      />
    </div>
  );
};
