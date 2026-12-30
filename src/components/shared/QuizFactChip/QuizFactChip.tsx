import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import {
  CHIP_CLASS_NAME,
  CHIP_ICON_SIZE_CLASS_NAME,
  TONE_CLASS_NAMES,
} from "./QuizFactChip.constants";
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
  <li className={`${CHIP_CLASS_NAME} ${TONE_CLASS_NAMES[tone]}`}>
    <span
      aria-hidden="true"
      className={`${ICON_MASK_CLASS_NAME} ${CHIP_ICON_SIZE_CLASS_NAME} mask-contain forced-colors:bg-[color:CanvasText]`}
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
