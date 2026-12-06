import playIcon from "@/assets/icons/play.svg";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import { ICON_CLASS_NAMES, PLAY_CLASS_NAMES } from "./QuizCardPlay.constants";
import type { QuizCardPlayProps } from "./QuizCardPlay.types";

// The round play mark of the card. The whole card is the link, so the mark
// is decoration: no second control, nothing for assistive technology.
export const QuizCardPlay = ({ layout }: QuizCardPlayProps) => (
  <span aria-hidden="true" className={PLAY_CLASS_NAMES[layout]}>
    <span
      className={`${ICON_MASK_CLASS_NAME} ${ICON_CLASS_NAMES[layout]} mask-contain forced-colors:bg-[color:LinkText]`}
      style={getIconMaskStyle(playIcon)}
    />
  </span>
);
