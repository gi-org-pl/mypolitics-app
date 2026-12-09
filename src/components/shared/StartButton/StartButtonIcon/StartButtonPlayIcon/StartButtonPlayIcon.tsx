import playIcon from "@/assets/icons/play.svg";
import { LINK_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { StartButtonPlayIconProps } from "./StartButtonPlayIcon.types";

// The play triangle of the app, in the colour of the text of its button, and
// in the colour of links under forced colours: every start button is a link,
// or decorates one.
export const StartButtonPlayIcon = ({
  className,
}: StartButtonPlayIconProps) => (
  <span
    aria-hidden="true"
    className={`${LINK_ICON_MASK_CLASS_NAME} mask-contain ${className}`}
    style={getIconMaskStyle(playIcon)}
  />
);
