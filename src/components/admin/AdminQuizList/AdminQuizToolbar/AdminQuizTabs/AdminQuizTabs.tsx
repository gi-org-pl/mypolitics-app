import { useLingui } from "@lingui/react/macro";
import { useLayoutEffect, useRef } from "react";

import { ADMIN_QUIZ_TABS } from "@/constants/admin-quizzes";
import { FOCUS_CLASS_NAME } from "@/constants/focus";

import {
  CHOSEN_TAB_CLASS_NAME,
  IDLE_TAB_CLASS_NAME,
  TAB_CLASS_NAME,
  TAB_SCROLL_MARGIN,
} from "./AdminQuizTabs.constants";
import type { AdminQuizTabsProps } from "./AdminQuizTabs.types";

// The statuses of the list, each with how many quizzes it holds. The row
// scrolls sideways on a phone, and starts with the chosen one in view.
export const AdminQuizTabs = ({
  tab,
  counts,
  onChange,
}: AdminQuizTabsProps) => {
  const { t, i18n } = useLingui();
  const rowRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const row = rowRef.current;
    const chosen = row?.querySelector<HTMLElement>(`[data-tab="${tab}"]`);

    if (row && chosen) row.scrollLeft = chosen.offsetLeft - TAB_SCROLL_MARGIN;
  }, [tab]);

  return (
    <div
      ref={rowRef}
      role="group"
      aria-label={t`Status`}
      className="relative flex gap-2 max-md:order-2 max-md:-mx-4 max-md:-my-1 max-md:w-[calc(100%+2rem)] [scrollbar-width:none] max-md:overflow-x-auto max-md:px-4 max-md:py-1"
    >
      {ADMIN_QUIZ_TABS.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          data-tab={value}
          aria-pressed={value === tab}
          onClick={() => onChange(value)}
          className={`${TAB_CLASS_NAME} ${value === tab ? CHOSEN_TAB_CLASS_NAME : IDLE_TAB_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
        >
          {i18n._(label)}{" "}
          {counts && (
            <span className="font-normal tabular-nums">{counts[value]}</span>
          )}
        </button>
      ))}
    </div>
  );
};
