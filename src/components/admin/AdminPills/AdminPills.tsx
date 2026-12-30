import { useLayoutEffect, useRef } from "react";

import { FOCUS_CLASS_NAME } from "@/constants/focus";

import {
  CHOSEN_PILL_CLASS_NAME,
  IDLE_PILL_CLASS_NAME,
  PILL_CLASS_NAME,
  PILL_SCROLL_MARGIN,
} from "./AdminPills.constants";
import type { AdminPillsProps } from "./AdminPills.types";

// A choice of what a part of the panel shows. The row scrolls sideways on a
// phone, and starts with the chosen pill in view.
export const AdminPills = <Value extends string>({
  label,
  pills,
  value,
  onChange,
  className = "",
}: AdminPillsProps<Value>) => {
  const rowRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const row = rowRef.current;
    const chosen = row?.querySelector<HTMLElement>(`[data-pill="${value}"]`);

    if (row && chosen) row.scrollLeft = chosen.offsetLeft - PILL_SCROLL_MARGIN;
  }, [value]);

  return (
    <div
      ref={rowRef}
      role="group"
      aria-label={label}
      className={`relative flex gap-2 max-md:-mx-4 max-md:-my-1 max-md:w-[calc(100%+2rem)] [scrollbar-width:none] max-md:overflow-x-auto max-md:px-4 max-md:py-1 ${className}`}
    >
      {pills.map((pill) => (
        <button
          key={pill.value}
          type="button"
          data-pill={pill.value}
          aria-pressed={pill.value === value}
          onClick={() => onChange(pill.value)}
          className={`${PILL_CLASS_NAME} ${pill.value === value ? CHOSEN_PILL_CLASS_NAME : IDLE_PILL_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
        >
          {pill.label}{" "}
          {pill.count !== undefined && (
            <span className="font-normal tabular-nums">{pill.count}</span>
          )}
        </button>
      ))}
    </div>
  );
};
