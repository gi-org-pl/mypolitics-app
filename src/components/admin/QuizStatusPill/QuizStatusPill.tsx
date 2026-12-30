import { useLingui } from "@lingui/react/macro";

import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { MY_QUIZ_STATUS_LOOK } from "@/constants/my-quizzes";
import { toQuizStatusLabel } from "@/utils/admin/quizzes/quiz-status/toQuizStatusLabel";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { QuizStatusPillProps } from "./QuizStatusPill.types";

// The review status of a quiz as the author's own list draws it: a white
// pill with the status's icon in its colour and its name.
export const QuizStatusPill = ({ status, isPublic }: QuizStatusPillProps) => {
  const { i18n } = useLingui();
  const { icon, colorClassName, label } =
    MY_QUIZ_STATUS_LOOK[toQuizStatusLabel(status, isPublic)];

  return (
    <span className="inline-flex h-7 shrink-0 items-center gap-1.5 rounded-full bg-white pr-2.5 pl-2 text-[13px] leading-4 font-bold whitespace-nowrap text-gi-primary forced-colors:border">
      <span
        aria-hidden="true"
        className={`${ICON_MASK_CLASS_NAME} size-3.5 mask-contain forced-colors:bg-[color:CanvasText] ${colorClassName}`}
        style={getIconMaskStyle(icon)}
      />
      {i18n._(label)}
    </span>
  );
};
