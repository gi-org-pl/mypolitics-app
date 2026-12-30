import { FUNDING_SIGNS_HEIGHT, PARTS_GAP } from "../ShortResultsCard.constants";

const BLOCK_PADDING = 32;

// The height of the block with the signs of the programmes that paid for the
// quiz, in px of the card at its own size; 0 without one.
export const getFundingHeight = (programmes: number): number =>
  programmes === 0
    ? 0
    : BLOCK_PADDING +
      programmes * FUNDING_SIGNS_HEIGHT +
      (programmes - 1) * PARTS_GAP;
