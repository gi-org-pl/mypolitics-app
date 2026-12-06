import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import { TONE_CLASS_NAMES } from "./QuizFactChip.constants";
import type { QuizFactChipProps } from "./QuizFactChip.types";

// One fact of a quiz as a chip: a hairline, the icon and the fact - white on
// a dark picture, in the brand's colour on a light surface. Nothing to press.
// A short label ("102") can carry a longer one for assistive technology
// ("102 pytania").
export const QuizFactChip = ({
  icon,
  label,
  accessibleLabel,
  tone = "dark",
}: QuizFactChipProps) => (
  <li
    className={`flex min-h-10 items-center gap-2 rounded-full border px-2.75 py-2 text-base leading-none font-bold tracking-[-0.01em] ${TONE_CLASS_NAMES[tone]}`}
  >
    <span
      aria-hidden="true"
      className={`${ICON_MASK_CLASS_NAME} size-4 mask-contain forced-colors:bg-[color:CanvasText]`}
      style={getIconMaskStyle(icon)}
    />
    {accessibleLabel === undefined ? (
      label
    ) : (
      <>
        <span aria-hidden="true">{label}</span>
        <span className="sr-only">{accessibleLabel}</span>
      </>
    )}
  </li>
);
