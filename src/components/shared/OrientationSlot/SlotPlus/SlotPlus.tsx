import plusIcon from "@/assets/icons/plus.svg";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { SlotPlusProps } from "./SlotPlus.types";

// The plus of an empty place in a slot: a 28 px grey circle inside the
// dashed edge, white while a pill is dragged over the slot, which tints the
// place around it.
export const SlotPlus = ({ isDropTarget = false }: SlotPlusProps) => (
  <span
    aria-hidden
    data-testid="slot-plus"
    className={`flex size-7 shrink-0 items-center justify-center rounded-full ${isDropTarget ? "bg-white" : "bg-gi-ash"} ${TINT_CLASS_NAME}`}
  >
    <span
      className={`${BUTTON_ICON_MASK_CLASS_NAME} size-3.5 mask-contain`}
      style={getIconMaskStyle(plusIcon)}
    />
  </span>
);
