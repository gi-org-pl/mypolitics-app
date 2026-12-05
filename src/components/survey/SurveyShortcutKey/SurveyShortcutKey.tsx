import { useLingui } from "@lingui/react/macro";

import arrowLeftIcon from "@/assets/icons/arrow-left.svg";
import { SurveyAnswerShortcut } from "@/components/survey/SurveyAnswerShortcut/SurveyAnswerShortcut";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import {
  ARROW_CLASS_NAME,
  BELOW_CLASS_NAME,
} from "./SurveyShortcutKey.constants";
import type { SurveyShortcutKeyProps } from "./SurveyShortcutKey.types";

// The key cap of an action of the questionnaire, in the badge the answers
// show their numbers in: the arrows drawn with the app's arrow icon, Space
// and Backspace as words. Below a control it hangs over the middle of its
// bottom edge.
export const SurveyShortcutKey = ({
  shortcut,
  placement = "inline",
}: SurveyShortcutKeyProps) => {
  const { t } = useLingui();
  const arrow = (
    <span
      data-testid="survey-shortcut-arrow"
      className={`${ARROW_CLASS_NAME} ${shortcut === "ArrowRight" ? "rotate-180" : ""}`}
      style={getIconMaskStyle(arrowLeftIcon)}
    />
  );
  const labels = {
    ArrowLeft: arrow,
    ArrowRight: arrow,
    Space: t`Spacja`,
    Backspace: t`Backspace`,
  };

  const key = <SurveyAnswerShortcut label={labels[shortcut]} />;

  return placement === "below" ? (
    <span data-testid="survey-shortcut-below" className={BELOW_CLASS_NAME}>
      {key}
    </span>
  ) : (
    key
  );
};
