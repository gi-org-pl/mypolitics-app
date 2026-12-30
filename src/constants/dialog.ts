// A dialog that explains something, over Athena's Modal: the card with the
// side margin a narrow screen needs, its title, and the quiet text under it.
// The 1 px border of the card is part of its 24 px padding.
export const INFO_DIALOG_CLASS_NAME = "mx-4 rounded-4xl p-[23px] shadow-none";

// On a phone the dialog is a sheet at the bottom edge, as wide as the screen.
// The strip left above it shows what it explains, and closes it.
export const INFO_DIALOG_SHEET_CLASS_NAME =
  "max-md:mx-0 max-md:max-h-[calc(100dvh-2.5rem)] max-md:w-full max-md:max-w-none max-md:self-end max-md:rounded-b-none";

// The title and the way out stay at the top edge while the rest scrolls under
// them, and the way out is 44 px, with room for its focus
// ring next to a long title. Both are Athena's own elements, which take
// no class of their own.
export const INFO_DIALOG_STICKY_HEADER_CLASS_NAME =
  "[&>:first-child]:sticky [&>:first-child]:-top-[23px] [&>:first-child]:z-30 [&>:first-child]:-mx-[23px] [&>:first-child]:-mt-[23px] [&>:first-child]:items-center [&>:first-child]:gap-3 [&>:first-child]:rounded-t-4xl [&>:first-child]:bg-white [&>:first-child]:py-1.5 [&>:first-child]:pr-2.5 [&>:first-child]:pl-[23px] md:[&>:first-child]:pt-3 md:[&>:first-child]:pr-3.5 [&>:first-child>button]:flex [&>:first-child>button]:size-11 [&>:first-child>button]:shrink-0 [&>:first-child>button]:items-center [&>:first-child>button]:justify-center";

export const INFO_DIALOG_TITLE_CLASS_NAME =
  "block pb-1 text-lg leading-7 font-bold";

// The text is the palette's dark grey: the light grey of the frame has 2.5:1
// on the white card, below the 4.5:1 that text of this size needs.
export const INFO_DIALOG_TEXT_CLASS_NAME =
  "-mt-1 text-sm leading-5 text-gi-dark-gray";
