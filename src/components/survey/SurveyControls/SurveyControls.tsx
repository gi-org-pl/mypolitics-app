import { useLingui } from "@lingui/react/macro";

import arrowLeftIcon from "@/assets/icons/arrow-left.svg";
import resetIcon from "@/assets/icons/reset.svg";
import { SurveyShortcutButton } from "@/components/survey/SurveyShortcutButton/SurveyShortcutButton";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import { toTrimmedText } from "@/utils/text/toTrimmedText";

import {
  BUTTON_CLASS_NAME,
  BUTTON_ICON_CLASS_NAME,
  ICON_SIZE_CLASS_NAME,
} from "./SurveyControls.constants";
import type { SurveyControlsProps } from "./SurveyControls.types";
import { SurveyControlsOptions } from "./SurveyControlsOptions/SurveyControlsOptions";
import { SurveyControlsPill } from "./SurveyControlsPill/SurveyControlsPill";
import { SurveyControlsResetModal } from "./SurveyControlsResetModal/SurveyControlsResetModal";
import { useResetDialog } from "./utils/useResetDialog";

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
  const resetDialog = useResetDialog(onReset, isResetDisabled);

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
      <div className="flex shrink-0 items-center gap-1.5 min-[480px]:gap-2.5">
        {survey && <SurveyControlsOptions survey={survey} />}
        <SurveyShortcutButton
          shortcut="Backspace"
          hintPlacement="below"
          type="outlined"
          variant="primary"
          isIconButton
          aria-label={t`Zacznij od nowa`}
          disabled={isResetDisabled}
          onClick={resetDialog.open}
          className={BUTTON_CLASS_NAME}
        >
          <span
            aria-hidden="true"
            className={`${BUTTON_ICON_CLASS_NAME} ${ICON_SIZE_CLASS_NAME}`}
            style={getIconMaskStyle(resetIcon)}
          />
        </SurveyShortcutButton>
      </div>
      <SurveyControlsResetModal
        quizName={quizName}
        isOpen={resetDialog.isOpen}
        onClose={resetDialog.close}
        onConfirm={resetDialog.confirm}
      />
    </div>
  );
};
