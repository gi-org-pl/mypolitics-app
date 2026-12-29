import checkmarkIcon from "@/assets/icons/checkmark.svg";
import checkmarkStrongIcon from "@/assets/icons/checkmark-strong.svg";
import dashIcon from "@/assets/icons/dash.svg";
import xIcon from "@/assets/icons/x.svg";
import xStrongIcon from "@/assets/icons/x-strong.svg";
import type { SurveyAnswerKind } from "@/types/survey";

// The icons the answer step table names, by name: the same round marks the
// questionnaire shows beside an answer. A step names its icon in its row
// (ANSWER_STEPS); a new icon is one more entry here.
export const ANSWER_STEP_ICONS: Record<string, string> = {
  "agree-strongly": checkmarkStrongIcon,
  agree: checkmarkIcon,
  disagree: xIcon,
  "disagree-strongly": xStrongIcon,
};

// The same marks by the kind of an answer.
export const ANSWER_KIND_ICONS: Record<SurveyAnswerKind, string> = {
  "strongly-agree": checkmarkStrongIcon,
  agree: checkmarkIcon,
  disagree: xIcon,
  "strongly-disagree": xStrongIcon,
  custom: dashIcon,
};

// The mark of a custom answer, which has no step: the questionnaire's
// custom answer icon.
export const CUSTOM_ANSWER_ICON = dashIcon;
