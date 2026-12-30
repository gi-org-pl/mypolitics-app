import { Trans } from "@lingui/react/macro";

import linkIcon from "@/assets/icons/link.svg";
import warningIcon from "@/assets/icons/warning.svg";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { AdminQuizAddressProps } from "./AdminQuizAddress.types";

// The main address of a quiz under its title, and how many more it has; a
// quiz without one says so in red, as it cannot be published.
export const AdminQuizAddress = ({ slugs, size }: AdminQuizAddressProps) => {
  const isMissing = slugs.length === 0;
  const isSmall = size === "small";

  return (
    <span
      className={`flex min-w-0 items-start gap-1.5 leading-4.5 ${isSmall ? "text-[13px]" : "text-sm"} ${isMissing ? "font-bold text-gi-red" : "font-medium text-gi-dark-gray"}`}
    >
      <span
        aria-hidden="true"
        className={`${ICON_MASK_CLASS_NAME} ${isSmall ? "mt-[3px] size-3" : "mt-0.5 size-3.5"} mask-contain forced-colors:bg-[color:CanvasText]`}
        style={getIconMaskStyle(isMissing ? warningIcon : linkIcon)}
      />
      {isMissing ? (
        <Trans>Brak adresu</Trans>
      ) : (
        <span className="min-w-0 wrap-anywhere">
          {slugs[0]}
          {slugs.length > 1 && ` +${slugs.length - 1}`}
        </span>
      )}
    </span>
  );
};
