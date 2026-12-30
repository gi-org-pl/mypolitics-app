import { PARTS_GAP } from "../ShortResultsCard.constants";
import { getFundingHeight } from "./getFundingHeight";

interface PanelFade {
  start: string;
  end: string;
}

// Where the panel of the card starts to turn white and where it is white, as
// CSS lengths from its top. The branding always stands on the white end, so the
// block of the signs under it is left out of the reckoning. With no block on
// the panel, it stays dark for as long as the white text of the identity lasts;
// the signs push that text closer to the branding.
export const getPanelFade = (
  hasBlocks: boolean,
  programmes: number,
): PanelFade => {
  const foot = programmes > 0 ? getFundingHeight(programmes) + PARTS_GAP : 0;
  const at = (share: number) => `calc((100% - ${foot}px) * ${share})`;

  if (hasBlocks) return { start: at(0.55), end: at(1) };

  return { start: at(programmes > 0 ? 0.8 : 0.75), end: at(0.92) };
};
