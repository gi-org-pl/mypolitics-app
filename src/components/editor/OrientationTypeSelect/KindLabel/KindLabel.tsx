import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getOrientationKindIcon } from "@/utils/quiz-draft/getOrientationKindIcon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { KindLabelProps } from "./KindLabel.types";

// A kind as the select names it: its icon, then its name.
export const KindLabel = ({ kind, label, kinds }: KindLabelProps) => (
  <span className="flex min-w-0 items-center gap-3 text-gi-primary">
    <span
      aria-hidden
      className={`${ICON_MASK_CLASS_NAME} size-4 shrink-0 mask-contain`}
      style={getIconMaskStyle(getOrientationKindIcon(kind, kinds))}
    />
    <span className="truncate">{label}</span>
  </span>
);
