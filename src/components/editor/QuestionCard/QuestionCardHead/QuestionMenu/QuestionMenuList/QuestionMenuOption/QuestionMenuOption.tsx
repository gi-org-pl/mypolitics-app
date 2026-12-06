import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { QuestionMenuOptionProps } from "./QuestionMenuOption.types";

// One item of a question's ⋯ menu with its icon - deleting in red. It
// closes the menu before it acts, so what it opens - the confirmation, the
// list of categories - takes the focus.
export const QuestionMenuOption = ({
  item,
  isSheet,
  onClose,
}: QuestionMenuOptionProps) => (
  <button
    type="button"
    role="menuitem"
    onClick={() => {
      onClose();
      item.onSelect();
    }}
    className={`flex w-full cursor-pointer items-center rounded-[10px] text-left text-base leading-4.75 outline-none hover:bg-gi-ash focus-visible:bg-gi-ash forced-colors:focus-visible:outline-2 forced-colors:focus-visible:outline-solid ${isSheet ? "h-12 gap-3 px-2" : "gap-2.5 px-3.5 py-2.5"} ${item.isDanger ? "text-gi-red" : "text-gi-primary"} ${TINT_CLASS_NAME}`}
  >
    <span
      aria-hidden
      className={`${BUTTON_ICON_MASK_CLASS_NAME} size-3.5 shrink-0 mask-contain`}
      style={getIconMaskStyle(item.icon)}
    />
    {item.label}
  </button>
);
