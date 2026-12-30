export const NUMBER_ANIMATION_MS = 300;

export const ICON_CLASS_NAME =
  "block shrink-0 bg-current mask-contain mask-center mask-no-repeat";

// Forced colours replace a background that is not a system colour, which
// would leave the mask with nothing to show: name the system colour instead.
export const BUTTON_ICON_CLASS_NAME = `${ICON_CLASS_NAME} forced-colors:bg-[color:ButtonText] forced-colors:in-data-[disabled=true]:bg-[color:GrayText]`;

// Athena's Button draws focus as a half-transparent ring, which forced colours
// remove. An outline replaces it so that keyboard focus is always visible.
export const FOCUS_CLASS_NAME =
  "focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-gi-primary";

// Athena's own 40px icon button on a phone, 48px from 480px; the tap area stays
// 44px through a pseudo-element, 2px past the edge, which the 6px gap between
// the controls keeps from overlapping the next one.
export const BUTTON_CLASS_NAME = `relative before:absolute before:-inset-0.5 min-[480px]:size-12 min-[480px]:before:hidden border-gi-dark-ash hover:bg-gi-primary/10 active:bg-gi-primary/10 data-[disabled=true]:border-gi-dark-ash data-[disabled=true]:text-gi-dark-ash ${FOCUS_CLASS_NAME}`;

export const ICON_SIZE_CLASS_NAME = "size-5 min-[480px]:size-6";
