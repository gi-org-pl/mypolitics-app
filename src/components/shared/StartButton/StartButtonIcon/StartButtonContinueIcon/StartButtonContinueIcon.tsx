import forwardIcon from "@/assets/icons/forward.svg";
import { LINK_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { StartButtonContinueIconProps } from "./StartButtonContinueIcon.types";

// The continue icon of a quiz that was begun: two triangles one after the
// other, in the colour of the text of its button, like the play triangle it
// stands in for, and in the colour of links under forced colours.
export const StartButtonContinueIcon = ({
  className,
}: StartButtonContinueIconProps) => (
  <span
    aria-hidden="true"
    className={`${LINK_ICON_MASK_CLASS_NAME} mask-contain ${className}`}
    style={getIconMaskStyle(forwardIcon)}
  />
);
