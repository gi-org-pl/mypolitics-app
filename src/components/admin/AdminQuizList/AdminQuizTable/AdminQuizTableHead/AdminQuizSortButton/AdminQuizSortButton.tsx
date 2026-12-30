import { useLingui } from "@lingui/react/macro";

import chevronIcon from "@/assets/icons/chevron-down.svg";
import { ADMIN_QUIZ_SORT_OPTIONS } from "@/constants/admin-quizzes";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import { ASCENDING_SORTS } from "./AdminQuizSortButton.constants";
import type { AdminQuizSortButtonProps } from "./AdminQuizSortButton.types";

// The head of a column that orders the list: a press asks for its order, the
// next one reverses it. Its arrow is faint until the column sets the order.
export const AdminQuizSortButton = ({
  label,
  icon,
  orders: [first, second],
  sort,
  onSortChange,
}: AdminQuizSortButtonProps) => {
  const { i18n } = useLingui();
  const isActive = sort === first || sort === second;
  const order = ADMIN_QUIZ_SORT_OPTIONS.find(({ value }) => value === sort);
  const name = isActive && order ? `${label}: ${i18n._(order.label)}` : label;

  return (
    <button
      type="button"
      aria-label={name}
      title={name}
      onClick={() => onSortChange(sort === first ? second : first)}
      className={`group flex h-7 items-center gap-1 rounded-full ${FOCUS_CLASS_NAME}`}
    >
      {icon ? (
        <span
          className={`${BUTTON_ICON_MASK_CLASS_NAME} size-4 mask-contain`}
          style={getIconMaskStyle(icon)}
        />
      ) : (
        label
      )}
      <span
        className={`${BUTTON_ICON_MASK_CLASS_NAME} size-2.5 mask-contain ${isActive ? "" : "opacity-35 group-hover:opacity-100"} ${ASCENDING_SORTS.includes(isActive ? sort : first) ? "rotate-180" : ""}`}
        style={getIconMaskStyle(chevronIcon)}
      />
    </button>
  );
};
