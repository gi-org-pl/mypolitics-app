import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { ActionMenuOptionContentProps } from "./ActionMenuOptionContent.types";

// What an item of a menu shows: its icon, and its name with the smaller
// line under it.
export const ActionMenuOptionContent = ({
  item: { icon, iconClassName = "", label, detail },
}: ActionMenuOptionContentProps) => (
  <>
    <span
      aria-hidden="true"
      className={`${BUTTON_ICON_MASK_CLASS_NAME} size-4 mask-contain ${iconClassName}`}
      style={getIconMaskStyle(icon)}
    />
    <span className="flex min-w-0 flex-1 flex-col">
      {label}
      {detail && (
        <span className="text-[13px] leading-4.5 font-medium text-gi-dark-gray">
          {detail}
        </span>
      )}
    </span>
  </>
);
