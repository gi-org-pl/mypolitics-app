import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { QuestionCardTabLabelProps } from "./QuestionCardTabLabel.types";

// The name of a sub-tab of a question card, after its icon on a computer;
// a phone has the name alone.
export const QuestionCardTabLabel = ({
  icon,
  label,
}: QuestionCardTabLabelProps) => (
  <>
    <span
      aria-hidden
      className={`${ICON_MASK_CLASS_NAME} hidden size-4 shrink-0 mask-contain md:block`}
      style={getIconMaskStyle(icon)}
    />
    {label}
  </>
);
