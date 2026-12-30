import { useLingui } from "@lingui/react/macro";

import chevronIcon from "@/assets/icons/chevron-down.svg";
import dotsIcon from "@/assets/icons/dots.svg";
import spinnerIcon from "@/assets/icons/spinner-ring.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { ActionMenuButtonProps } from "./ActionMenuButton.types";

const ROUND_CLASS_NAME = "size-10 justify-center hover:bg-gi-ash";

const LABELLED_CLASS_NAME =
  "h-7 gap-1.5 pr-2 pl-2.5 text-[13px] leading-4 font-bold whitespace-nowrap hover:bg-gi-primary/10 forced-colors:border";

// The button of a menu: round with dots, outlined over a phone's sheet, or a
// pill with its own words and a chevron, as tall as the pills beside it.
export const ActionMenuButton = ({
  title,
  label,
  layout,
  isBusy,
  ...button
}: ActionMenuButtonProps) => {
  const { t } = useLingui();
  const isRound = label === undefined;

  return (
    <button
      {...button}
      type="button"
      aria-label={isRound ? t`Więcej: ${title}` : undefined}
      aria-busy={isBusy}
      disabled={isBusy}
      className={`flex cursor-pointer items-center rounded-full bg-white text-gi-primary disabled:cursor-progress ${isRound ? ROUND_CLASS_NAME : LABELLED_CLASS_NAME} ${isRound && layout === "sheet" ? "border border-gi-primary/20" : ""} ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
    >
      {label}
      {isBusy ? (
        <img
          src={spinnerIcon}
          alt=""
          className="size-5 max-w-none animate-spin motion-reduce:animate-none"
        />
      ) : (
        <span
          aria-hidden="true"
          className={`${BUTTON_ICON_MASK_CLASS_NAME} mask-contain ${isRound ? "size-5" : "size-3"}`}
          style={getIconMaskStyle(isRound ? dotsIcon : chevronIcon)}
        />
      )}
    </button>
  );
};
