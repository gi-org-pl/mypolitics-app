import { plural } from "@lingui/core/macro";
import { useLingui } from "@lingui/react/macro";

import checkIcon from "@/assets/icons/check.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import {
  CHIP_CLASS_NAME,
  CHOSEN_CHIP_CLASS_NAME,
  IDLE_CHIP_CLASS_NAME,
} from "./QuizFilterChip.constants";
import type { QuizFilterChipProps } from "./QuizFilterChip.types";

// One option of the filters as a pill that is pressed while chosen: a check
// mark, its name and how many quizzes it lists ("Tożsamość 2"; for
// assistive technology "Tożsamość (2 quizy)").
export const QuizFilterChip = ({
  label,
  count,
  isChosen,
  onClick,
}: QuizFilterChipProps) => {
  const { t } = useLingui();

  return (
    <button
      type="button"
      aria-pressed={isChosen}
      onClick={onClick}
      className={`${CHIP_CLASS_NAME} ${isChosen ? CHOSEN_CHIP_CLASS_NAME : IDLE_CHIP_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
    >
      {isChosen && (
        <span
          aria-hidden="true"
          className={`${BUTTON_ICON_MASK_CLASS_NAME} size-3 mask-contain`}
          style={getIconMaskStyle(checkIcon)}
        />
      )}
      {label}
      {count !== undefined && (
        <>
          <span aria-hidden="true" className="font-normal opacity-70">
            {count}
          </span>{" "}
          <span className="sr-only">
            {t({
              message: plural(count, {
                one: "(# quiz)",
                few: "(# quizy)",
                many: "(# quizów)",
                other: "(# quizu)",
              }),
            })}
          </span>
        </>
      )}
    </button>
  );
};
