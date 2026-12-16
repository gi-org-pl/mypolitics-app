// A 36 px pill with the pointer of a button: a hairline on white, filled
// with the brand's colour while chosen. Forced colours drop the fill, so a
// chosen chip keeps a thick edge there.
export const CHIP_CLASS_NAME =
  "flex h-9 items-center gap-1.5 rounded-full border px-3 text-sm leading-5 font-bold transition-colors duration-200 enabled:cursor-pointer";

export const CHOSEN_CHIP_CLASS_NAME =
  "border-gi-primary bg-gi-primary text-white forced-colors:border-3";

export const IDLE_CHIP_CLASS_NAME =
  "border-gi-primary/20 bg-white text-gi-primary enabled:hover:bg-gi-ash";

// An option that cannot be chosen now: faded, with no hover.
export const DISABLED_CHIP_CLASS_NAME = "cursor-not-allowed opacity-40";
