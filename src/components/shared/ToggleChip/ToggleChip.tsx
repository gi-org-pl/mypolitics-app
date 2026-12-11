import { plural } from "@lingui/core/macro";
import { useLingui } from "@lingui/react/macro";

import checkIcon from "@/assets/icons/check.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import {
  CHIP_CLASS_NAME,
  CHOSEN_CHIP_CLASS_NAME,
  DISABLED_CHIP_CLASS_NAME,
  IDLE_CHIP_CLASS_NAME,
} from "./ToggleChip.constants";
import type { ToggleChipProps } from "./ToggleChip.types";

// One option of a choice of several as a pill that is pressed while chosen:
// a check mark, its name and, in a filter, how many quizzes it lists (the
// count is read out as "(2 quizy)"). An option that cannot be chosen now is
// faded and does not react.
export const ToggleChip = ({
  label,
  count,
  isChosen,
  isDisabled = false,
  onClick,
}: ToggleChipProps) => {
  const { t } = useLingui();

  return (
    <button
      type="button"
      aria-pressed={isChosen}
      disabled={isDisabled}
      onClick={onClick}
      className={`${CHIP_CLASS_NAME} ${isChosen ? CHOSEN_CHIP_CLASS_NAME : IDLE_CHIP_CLASS_NAME} ${isDisabled ? DISABLED_CHIP_CLASS_NAME : ""} ${FOCUS_CLASS_NAME}`}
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
