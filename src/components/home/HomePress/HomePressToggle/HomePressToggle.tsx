import { Trans } from "@lingui/react/macro";

import chevronDownIcon from "@/assets/icons/chevron-down.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { HomePressToggleProps } from "./HomePressToggle.types";

// "Wszystkie publikacje" under the cards: a text button that shows the other
// publications in the same list, and hides them again as "Zwiń". Its chevron
// points to the side while the list is short and up once it is open.
export const HomePressToggle = ({
  isExpanded,
  controlsId,
  onToggle,
}: HomePressToggleProps) => (
  <button
    type="button"
    aria-expanded={isExpanded}
    aria-controls={controlsId}
    onClick={onToggle}
    className={`flex h-10 cursor-pointer items-center gap-1.5 self-start rounded-sm px-1.5 text-sm leading-4.5 font-bold text-gi-primary underline underline-offset-2 hover:text-gi-primary-hover ${FOCUS_CLASS_NAME}`}
  >
    {isExpanded ? <Trans>Zwiń</Trans> : <Trans>Wszystkie publikacje</Trans>}
    <span
      aria-hidden="true"
      className={`${BUTTON_ICON_MASK_CLASS_NAME} size-3 mask-contain transition-transform duration-200 motion-reduce:transition-none ${
        isExpanded ? "rotate-180" : "-rotate-90"
      }`}
      style={getIconMaskStyle(chevronDownIcon)}
    />
  </button>
);
