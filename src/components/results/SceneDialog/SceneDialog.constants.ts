// A dialog wide enough for a stage with its controls beside it, from the
// tablet up. On a phone, where they lie one under the other, it always has
// the same height, so nothing jumps when something in it is changed, and the
// footer stands at its bottom edge.
export const WIDE_DIALOG_CLASS_NAME =
  "max-md:flex max-md:h-[calc(100dvh-2.5rem)] max-md:flex-col md:w-208 md:max-w-208 max-md:[&>*]:shrink-0 max-md:[&>:nth-child(2)]:flex max-md:[&>:nth-child(2)]:grow max-md:[&>:nth-child(2)]:flex-col";

// The room of the footer that a change brings, from the tablet up: the dialog
// stands in the middle of the screen, and growing would move the stage away
// from under the pointer.
export const FOOTER_ROOM_CLASS_NAME = "md:pb-21";

// The footer of the dialog stays at its bottom edge while the rest scrolls
// under its soft upper edge, so the way back is there from any place. The
// footer is Athena's own last element, which takes no class of its own.
export const STICKY_FOOTER_CLASS_NAME =
  "[&>:last-child]:sticky [&>:last-child]:-bottom-[23px] [&>:last-child]:z-20 [&>:last-child]:-mx-[23px] [&>:last-child]:mt-4 [&>:last-child]:-mb-[23px] [&>:last-child]:bg-white [&>:last-child]:px-[23px] [&>:last-child]:pt-2 [&>:last-child]:pb-3 [&>:last-child]:before:pointer-events-none [&>:last-child]:before:absolute [&>:last-child]:before:inset-x-0 [&>:last-child]:before:bottom-full [&>:last-child]:before:h-4 [&>:last-child]:before:bg-linear-to-t [&>:last-child]:before:from-white";
