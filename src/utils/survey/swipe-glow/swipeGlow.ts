import { createSwipeGlow } from "./createSwipeGlow";

// The one glow of the page. It outlives the content of the card, which may be
// replaced while its colour is still on its way out.
export const swipeGlow = createSwipeGlow();
