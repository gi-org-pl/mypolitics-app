import { StartButton } from "@/components/shared/StartButton/StartButton";

import { PLAY_PROPS, RING_CLASS_NAMES } from "./QuizCardPlay.constants";
import type { QuizCardPlayProps } from "./QuizCardPlay.types";

// The round play mark of the card: the round start button, which moves
// with the card. The whole card is the link, so the mark is decoration: no
// second control, nothing for assistive technology.
export const QuizCardPlay = ({ layout }: QuizCardPlayProps) => (
  <StartButton
    shape="round"
    {...PLAY_PROPS[layout]}
    className={RING_CLASS_NAMES[layout]}
  />
);
