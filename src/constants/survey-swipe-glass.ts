// The card turns into glass on its way (`drawSwipeGlass`): the first is on the
// card for as long as that lasts, the second on the layers it is made of.
export const SWIPE_GLASS_ATTRIBUTE = "data-swipe-glass";
export const SWIPE_SURFACE_ATTRIBUTE = "data-swipe-surface";

// Read by the layers of the surface: how much of the way to glass the card has
// gone (0-1), and where the light falls on its edge (%).
export const SWIPE_GLASS_PROPERTY = "--swipe-glass";
export const SWIPE_LIGHT_X_PROPERTY = "--swipe-light-x";
export const SWIPE_LIGHT_Y_PROPERTY = "--swipe-light-y";

// How close (%) to a corner the light goes after the finger.
export const SWIPE_LIGHT_MARGIN = 15;

export const REDUCED_TRANSPARENCY_QUERY =
  "(prefers-reduced-transparency: reduce)";
