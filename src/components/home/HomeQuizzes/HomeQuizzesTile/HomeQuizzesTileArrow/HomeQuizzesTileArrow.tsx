import arrowRightIcon from "@/assets/icons/arrow-right.svg";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import {
  ARROW_CLASS_NAMES,
  ICON_CLASS_NAMES,
} from "./HomeQuizzesTileArrow.constants";
import type { HomeQuizzesTileArrowProps } from "./HomeQuizzesTileArrow.types";

// The round arrow of the tile. The whole tile is the link, so the arrow is
// decoration.
export const HomeQuizzesTileArrow = ({ size }: HomeQuizzesTileArrowProps) => (
  <span
    aria-hidden="true"
    className={`flex shrink-0 items-center justify-center rounded-full bg-gi-primary text-white forced-colors:border forced-colors:border-[color:LinkText] ${ARROW_CLASS_NAMES[size]}`}
  >
    <span
      className={`${ICON_MASK_CLASS_NAME} mask-contain forced-colors:bg-[color:LinkText] ${ICON_CLASS_NAMES[size]}`}
      style={getIconMaskStyle(arrowRightIcon)}
    />
  </span>
);
