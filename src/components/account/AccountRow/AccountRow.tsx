import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { AccountRowProps } from "./AccountRow.types";

// One row of the account page, the same shape for every setting: the icon in
// a round tile, what the row is about, its value, and one control at the
// end. What edits the row or answers it appears under it. The value is the
// person's own (an address, a name), so it wraps instead of being cut.
export const AccountRow = ({
  icon,
  label,
  labelId,
  value,
  action,
  children,
}: AccountRowProps) => (
  <div className="flex flex-col gap-3 px-3 py-3 md:px-4">
    <div className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gi-ash text-gi-primary"
      >
        {typeof icon === "string" ? (
          <span
            className={`${BUTTON_ICON_MASK_CLASS_NAME} size-5 mask-contain`}
            style={getIconMaskStyle(icon)}
          />
        ) : (
          icon
        )}
      </span>
      <div className="flex min-w-0 flex-1 flex-col">
        <span id={labelId} className="text-sm leading-5 text-gi-primary/60">
          {label}
        </span>
        {value !== undefined && (
          <span className="text-base leading-6 font-bold wrap-break-word text-gi-primary">
            {value}
          </span>
        )}
      </div>
      {action}
    </div>
    {children}
  </div>
);
