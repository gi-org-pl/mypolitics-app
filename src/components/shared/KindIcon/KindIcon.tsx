import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { KindIconProps } from "./KindIcon.types";

// The icon of a kind or a group - in a filter chip or a group heading - in
// the colour of the text beside it.
export const KindIcon = ({ iconUrl }: KindIconProps) => (
  <span
    aria-hidden
    className={`${ICON_MASK_CLASS_NAME} size-4 shrink-0 mask-contain`}
    style={getIconMaskStyle(iconUrl)}
  />
);
