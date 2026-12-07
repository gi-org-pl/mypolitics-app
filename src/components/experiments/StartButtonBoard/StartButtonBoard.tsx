import { MotionPauseButton } from "@/components/shared/MotionPauseButton/MotionPauseButton";

import { BOARD_ROWS } from "./StartButtonBoard.constants";
import type { StartButtonBoardProps } from "./StartButtonBoard.types";
import { StartButtonBoardRow } from "./StartButtonBoardRow/StartButtonBoardRow";

// EXPERIMENT - not used by any page. The three concepts of the start button
// side by side, each round and long, on a light page and on the dark teal of
// the hero, with the site's stop-motion button, so that they can be
// compared and tried with the pointer, the keyboard and a touch.
export const StartButtonBoard = ({
  isMotionReduced = false,
}: StartButtonBoardProps) => (
  <div className="flex w-full flex-col gap-8">
    <div className="flex justify-end">
      <MotionPauseButton />
    </div>
    {BOARD_ROWS.map((row) => (
      <StartButtonBoardRow
        key={row.concept}
        {...row}
        isMotionReduced={isMotionReduced}
      />
    ))}
  </div>
);
