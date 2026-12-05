import tickIcon from "@/assets/icons/tick.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import type { CategoryChoiceProps } from "./CategoryChoice.types";

// One choice of the category menu: the name, wrapped when it is long, and a
// tick at the end of the current one, which is also bold on a grey fill.
export const CategoryChoice = ({
  name,
  isChecked,
  onPick,
}: CategoryChoiceProps) => (
  <button
    type="button"
    role="menuitemradio"
    aria-checked={isChecked}
    onClick={onPick}
    className={`flex min-h-10 w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-base leading-5 wrap-break-word text-gi-primary hover:bg-gi-ash ${isChecked ? "bg-gi-ash font-bold" : ""} ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
  >
    <span className="min-w-0 flex-1">{name}</span>
    {isChecked && (
      <span
        aria-hidden="true"
        className={`${BUTTON_ICON_MASK_CLASS_NAME} size-4 mask-contain`}
        style={getIconMaskStyle(tickIcon)}
      />
    )}
  </button>
);
