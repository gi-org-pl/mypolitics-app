import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { PickerChipIconProps } from "./PickerChipIcon.types";

// The kind's icon in a filter chip or a group heading, in the text colour.
export const PickerChipIcon = ({ iconUrl }: PickerChipIconProps) => (
  <span
    aria-hidden
    className={`${ICON_MASK_CLASS_NAME} size-4 shrink-0 mask-contain`}
    style={getIconMaskStyle(iconUrl)}
  />
);
