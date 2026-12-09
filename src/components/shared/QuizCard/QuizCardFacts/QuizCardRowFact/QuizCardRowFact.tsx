import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { QuizCardRowFactProps } from "./QuizCardRowFact.types";

// One fact on a phone row: a small icon and the short label, with the full
// label for assistive technology.
export const QuizCardRowFact = ({ fact }: QuizCardRowFactProps) => (
  <li className="flex items-center gap-1.25 text-sm leading-4.5 font-medium whitespace-nowrap text-gi-dark-gray">
    <span
      aria-hidden="true"
      className={`${ICON_MASK_CLASS_NAME} size-3.5 mask-contain forced-colors:bg-[color:CanvasText]`}
      style={getIconMaskStyle(fact.icon)}
    />
    <span aria-hidden="true">{fact.label}</span>
    <span className="sr-only">{fact.accessibleLabel}</span>
  </li>
);
