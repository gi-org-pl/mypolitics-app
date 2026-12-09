// A part that is drawn in both views - the heading of the group that opens
// - carries the same `data-motion-id` in each: it moves from its old place
// to its new one instead of fading out and in again.
export const MOTION_ID_ATTRIBUTE = "data-motion-id";
export const KEPT_PART_SELECTOR = `[${MOTION_ID_ATTRIBUTE}]`;

// What marks each view in the box, by its key.
export const SWAP_VIEW_ATTRIBUTE = "data-swap-view";
