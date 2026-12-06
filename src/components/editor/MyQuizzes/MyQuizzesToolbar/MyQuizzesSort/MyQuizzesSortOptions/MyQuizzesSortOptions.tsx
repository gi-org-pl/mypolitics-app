import { useLingui } from "@lingui/react/macro";
import { useEffect } from "react";

import checkIcon from "@/assets/icons/check.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { POP_IN_CLASS_NAME, TINT_CLASS_NAME } from "@/constants/motion";
import {
  MY_QUIZZES_SORT_LABELS,
  MY_QUIZZES_SORTS,
} from "@/constants/my-quizzes";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { MyQuizzesSortOptionsProps } from "./MyQuizzesSortOptions.types";

// The orders of the list, the current one ticked. The current order takes
// the focus when the menu opens.
export const MyQuizzesSortOptions = ({
  menuId,
  menuRef,
  sort,
  onPick,
}: MyQuizzesSortOptionsProps) => {
  const { t, i18n } = useLingui();

  useEffect(() => {
    menuRef.current?.querySelector<HTMLElement>("[aria-checked=true]")?.focus();
  }, [menuRef]);

  return (
    <div
      ref={menuRef}
      id={menuId}
      role="menu"
      aria-label={t`Sortuj`}
      className={`absolute top-full right-0 z-20 mt-2 flex w-60 origin-top-right flex-col rounded-2xl border border-gi-light-gray-dark bg-white p-2 shadow-[0_12px_32px_-8px_rgb(0_30_36/0.35)] ${POP_IN_CLASS_NAME}`}
    >
      {MY_QUIZZES_SORTS.map((each) => (
        <button
          key={each}
          type="button"
          role="menuitemradio"
          aria-checked={each === sort}
          onClick={() => onPick(each)}
          className={`flex h-11 w-full cursor-pointer items-center justify-between gap-3 rounded-[10px] px-3 text-left text-[15px] leading-5 font-medium text-gi-primary hover:bg-gi-ash focus-visible:bg-gi-ash ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
        >
          {i18n._(MY_QUIZZES_SORT_LABELS[each])}
          {each === sort && (
            <span
              aria-hidden="true"
              className={`${BUTTON_ICON_MASK_CLASS_NAME} size-3.5 mask-contain`}
              style={getIconMaskStyle(checkIcon)}
            />
          )}
        </button>
      ))}
    </div>
  );
};
