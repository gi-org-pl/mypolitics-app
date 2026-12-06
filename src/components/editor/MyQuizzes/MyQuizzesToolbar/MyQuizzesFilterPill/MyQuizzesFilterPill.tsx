import { useLingui } from "@lingui/react/macro";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME } from "@/constants/motion";
import {
  MY_QUIZ_STATUS_LOOK,
  MY_QUIZZES_FILTER_LABELS,
} from "@/constants/my-quizzes";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { MyQuizzesFilterPillProps } from "./MyQuizzesFilterPill.types";

// One status filter: a 40 px pill with the status's icon in its colour, the
// name of the group and how many quizzes it holds. The chosen one is filled,
// its icon white.
export const MyQuizzesFilterPill = ({
  filter,
  count,
  isActive,
  onSelect,
}: MyQuizzesFilterPillProps) => {
  const { i18n } = useLingui();
  const look = filter === "all" ? undefined : MY_QUIZ_STATUS_LOOK[filter];

  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={() => onSelect(filter)}
      className={`flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-full border px-3.5 text-sm leading-5 font-bold whitespace-nowrap ${isActive ? "border-gi-primary bg-gi-primary text-white" : "border-gi-primary/20 bg-white text-gi-primary hover:bg-gi-ash"} ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
    >
      {look && (
        <span
          aria-hidden="true"
          className={`${ICON_MASK_CLASS_NAME} size-3.5 mask-contain forced-colors:bg-[color:ButtonText] ${isActive ? "text-white" : look.colorClassName}`}
          style={getIconMaskStyle(look.icon)}
        />
      )}
      {i18n._(MY_QUIZZES_FILTER_LABELS[filter])}{" "}
      <span
        className={`flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-xs leading-4 font-bold text-gi-primary ${isActive ? "bg-white" : "bg-gi-ash"}`}
      >
        {count}
      </span>
    </button>
  );
};
