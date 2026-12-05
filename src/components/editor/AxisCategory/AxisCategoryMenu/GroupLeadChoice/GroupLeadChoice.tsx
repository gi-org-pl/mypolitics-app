import { Trans } from "@lingui/react/macro";

import tickIcon from "@/assets/icons/tick.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import type { GroupLeadChoiceProps } from "./GroupLeadChoice.types";

// The switch of the category menu that makes the axis name the group of its
// category: a checkbox and its label, as one item of the menu. It cannot be
// used while the axis has no category.
export const GroupLeadChoice = ({
  isChecked,
  isDisabled,
  onChange,
}: GroupLeadChoiceProps) => (
  <button
    type="button"
    role="menuitemcheckbox"
    aria-checked={isChecked}
    aria-disabled={isDisabled}
    onClick={() => {
      if (!isDisabled) onChange(!isChecked);
    }}
    className={`flex min-h-10 w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-base leading-5 text-gi-primary ${isDisabled ? "cursor-not-allowed opacity-50" : "hover:bg-gi-ash"} ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
  >
    <span
      aria-hidden="true"
      className={`flex size-6 shrink-0 items-center justify-center rounded-lg border ${isChecked ? "border-gi-primary bg-gi-primary" : "border-gi-light-gray-dark bg-white"} ${TINT_CLASS_NAME}`}
    >
      {isChecked && (
        <span
          className={`${ICON_MASK_CLASS_NAME} size-4 mask-contain bg-white forced-colors:bg-[color:ButtonText]`}
          style={getIconMaskStyle(tickIcon)}
        />
      )}
    </span>
    <span className="min-w-0 flex-1">
      <Trans>Ta oś nazywa grupę</Trans>
    </span>
  </button>
);
