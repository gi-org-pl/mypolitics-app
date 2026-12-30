import { Trans } from "@lingui/react/macro";

import warningIcon from "@/assets/icons/warning.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { AdminQuizMissingAddressProps } from "./AdminQuizMissingAddress.types";

// What keeps the quiz from being published, with the way to add it.
export const AdminQuizMissingAddress = ({
  id,
  onShow,
}: AdminQuizMissingAddressProps) => (
  <div className="flex flex-wrap items-center gap-x-2 max-sm:justify-center text-sm leading-5 font-bold">
    <p id={id} className="flex items-center gap-2 text-gi-red">
      <span
        aria-hidden
        className={`${ICON_MASK_CLASS_NAME} size-4 mask-contain forced-colors:bg-[color:CanvasText]`}
        style={getIconMaskStyle(warningIcon)}
      />
      <Trans>Brak adresu</Trans>
    </p>
    <button
      type="button"
      onClick={onShow}
      className={`cursor-pointer rounded-sm py-0.5 underline underline-offset-2 ${FOCUS_CLASS_NAME}`}
    >
      <Trans>Ustaw adres</Trans>
    </button>
  </div>
);
