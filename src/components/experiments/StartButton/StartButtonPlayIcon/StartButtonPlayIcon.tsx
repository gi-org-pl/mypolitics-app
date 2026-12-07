import playIcon from "@/assets/icons/play.svg";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { StartButtonPlayIconProps } from "./StartButtonPlayIcon.types";

// The play triangle of the app, in the colour of the text of its button. By
// default it sits a pixel right of the middle, where it looks centred; a
// concept replaces that with its own place and movement.
export const StartButtonPlayIcon = ({
  className = "relative ml-0.5",
}: StartButtonPlayIconProps) => (
  <span
    aria-hidden="true"
    className={`${BUTTON_ICON_MASK_CLASS_NAME} h-4 w-3.5 mask-contain ${className}`}
    style={getIconMaskStyle(playIcon)}
  />
);
