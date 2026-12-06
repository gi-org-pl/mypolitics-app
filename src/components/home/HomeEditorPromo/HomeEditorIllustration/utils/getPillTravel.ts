import { DROP_OFFSET } from "../HomeEditorIllustration.constants";
import type { PillTravel } from "../HomeEditorIllustration.types";

type Box = Pick<DOMRect, "left" | "top">;

// The way of the pill in the air, from the boxes of the card, of the pill in
// the pool and of the first answer's slot: it starts over the pill of the
// pool, against the card, and ends a little in from the corner of the slot.
export const getPillTravel = (card: Box, from: Box, to: Box): PillTravel => ({
  left: from.left - card.left,
  top: from.top - card.top,
  x: to.left - from.left + DROP_OFFSET.x,
  y: to.top - from.top + DROP_OFFSET.y,
});
