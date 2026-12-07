import { StartButton } from "@/components/experiments/StartButton/StartButton";

import { PANEL_CLASS_NAMES } from "./StartButtonBoardPanel.constants";
import type { StartButtonBoardPanelProps } from "./StartButtonBoardPanel.types";

// The round and the long button of one concept on one surface: a white card
// for a light page, the dark teal of the hero for a dark picture.
export const StartButtonBoardPanel = ({
  concept,
  surface,
  isMotionReduced,
}: StartButtonBoardPanelProps) => (
  <div data-surface={surface} className={PANEL_CLASS_NAMES[surface]}>
    <StartButton
      concept={concept}
      shape="round"
      surface={surface}
      isMotionReduced={isMotionReduced}
    />
    <StartButton
      concept={concept}
      shape="pill"
      surface={surface}
      isMotionReduced={isMotionReduced}
    />
  </div>
);
