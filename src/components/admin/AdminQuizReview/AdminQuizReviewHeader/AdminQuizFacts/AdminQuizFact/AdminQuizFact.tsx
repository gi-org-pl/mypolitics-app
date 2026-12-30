import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { AdminQuizFactProps } from "./AdminQuizFact.types";

// One number of the quiz with its sign, as in the rows of the public list; a
// screen reader gets the whole phrase.
export const AdminQuizFact = ({
  fact: { icon, label, accessibleLabel },
}: AdminQuizFactProps) => (
  <li className="flex items-center gap-1.25 text-sm leading-4.5 font-medium whitespace-nowrap text-gi-dark-gray">
    <span
      aria-hidden="true"
      className={`${ICON_MASK_CLASS_NAME} size-3.5 mask-contain forced-colors:bg-[color:CanvasText]`}
      style={getIconMaskStyle(icon)}
    />
    <span aria-hidden="true">{label}</span>
    <span className="sr-only">{accessibleLabel}</span>
  </li>
);
