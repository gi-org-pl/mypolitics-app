import { useLingui } from "@lingui/react/macro";

import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { MY_QUIZ_STATUS_LOOK } from "@/constants/my-quizzes";
import { toQuizStatusLabel } from "@/utils/admin/quizzes/quiz-status/toQuizStatusLabel";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { AdminQuizStateLabelProps } from "./AdminQuizStateLabel.types";

// The status of a version, with the icon and the words of the author's own
// list. The usual one, published, is quiet, so the others stand out.
export const AdminQuizStateLabel = ({
  status,
  isPublic,
  phoneLabel,
}: AdminQuizStateLabelProps) => {
  const { i18n } = useLingui();
  const { icon, colorClassName, label } =
    MY_QUIZ_STATUS_LOOK[toQuizStatusLabel(status, isPublic)];

  return (
    <span
      title={i18n._(label)}
      className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap ${phoneLabel === undefined ? "" : "max-md:pointer-fine:relative max-md:pointer-fine:z-10"} ${status === "PUBLISHED" ? "" : "font-bold text-gi-primary"}`}
    >
      <span
        aria-hidden="true"
        className={`${ICON_MASK_CLASS_NAME} size-3.5 mask-contain forced-colors:bg-[color:CanvasText] ${colorClassName}`}
        style={getIconMaskStyle(icon)}
      />
      {phoneLabel && (
        <span aria-hidden="true" className="md:hidden">
          {phoneLabel}
        </span>
      )}
      <span className={phoneLabel === undefined ? "" : "max-md:sr-only"}>
        {i18n._(label)}
      </span>
    </span>
  );
};
