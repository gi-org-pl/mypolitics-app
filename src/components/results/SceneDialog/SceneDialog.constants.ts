// A dialog wide enough for a stage with its controls beside it, from the
// tablet up; as tall as the screen allows on a phone, where they lie one
// under the other. A low screen gives it half of its margin too.
export const WIDE_DIALOG_CLASS_NAME =
  "max-md:max-h-[calc(100dvh-2rem)] [@media(height<44rem)]:max-md:max-h-[calc(100dvh-1rem)] md:w-208 md:max-w-208";

// The footer of the dialog stays at its bottom edge while the rest scrolls
// under its soft upper edge, so the way back and the way out are there from
// any place. The footer is Athena's own last element, which takes no class of
// its own.
export const STICKY_FOOTER_CLASS_NAME =
  "[&>:last-child]:sticky [&>:last-child]:-bottom-[23px] [&>:last-child]:z-20 [&>:last-child]:-mx-[23px] [&>:last-child]:mt-4 [&>:last-child]:-mb-[23px] [&>:last-child]:bg-white [&>:last-child]:px-[23px] [&>:last-child]:pt-2 [&>:last-child]:pb-[23px] [@media(height<44rem)]:[&>:last-child]:pb-3 [&>:last-child]:before:pointer-events-none [&>:last-child]:before:absolute [&>:last-child]:before:inset-x-0 [&>:last-child]:before:bottom-full [&>:last-child]:before:h-4 [&>:last-child]:before:bg-linear-to-t [&>:last-child]:before:from-white";
