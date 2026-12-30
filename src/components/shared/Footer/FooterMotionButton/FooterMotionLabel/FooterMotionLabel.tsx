import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { FooterMotionLabelProps } from "./FooterMotionLabel.types";

// What the stop-motion button does in one state of movement: a sign and words.
export const FooterMotionLabel = ({
  icon,
  className,
  children,
}: FooterMotionLabelProps) => (
  <span className={`inline-flex items-center gap-1.5 ${className}`}>
    <span
      aria-hidden="true"
      className={`${BUTTON_ICON_MASK_CLASS_NAME} size-3.5 mask-contain`}
      style={getIconMaskStyle(icon)}
    />
    {children}
  </span>
);
