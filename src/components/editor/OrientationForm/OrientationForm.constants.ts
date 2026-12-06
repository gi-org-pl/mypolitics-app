// The orientation form over Athena's Modal: a card with a head and a footer
// that stay in place while the fields scroll between them, as the frames
// draw it. Athena lays the card out as its head, the content and the
// actions, in that order; the classes below address the three.
//
// On a computer the card is as wide as the column of fields (the width of
// the colour choice that opens under "Kolor") until the avatar section takes
// the second column; at most 85% of the screen high. On a phone it fills the
// screen.
export const ORIENTATION_FORM_CLASS_NAME = [
  "flex max-h-[85dvh] w-[34rem] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-4xl p-0 shadow-none",
  "max-md:h-dvh max-md:max-h-none max-md:w-full max-md:max-w-none max-md:rounded-none max-md:border-0",
  "[&>div:first-child]:shrink-0 [&>div:first-child]:items-center [&>div:first-child]:border-b [&>div:first-child]:border-gi-ash [&>div:first-child]:px-6 [&>div:first-child]:pt-6 [&>div:first-child]:pb-4 max-md:[&>div:first-child]:px-4 max-md:[&>div:first-child]:pt-4",
  "[&>div:nth-child(2)]:mt-0 [&>div:nth-child(2)]:min-h-0 [&>div:nth-child(2)]:flex-1 [&>div:nth-child(2)]:overflow-y-auto",
  "[&>div:last-child]:mt-0 [&>div:last-child]:shrink-0 [&>div:last-child]:border-t [&>div:last-child]:border-gi-ash [&>div:last-child]:px-6 [&>div:last-child]:py-4 max-md:[&>div:last-child]:px-4",
].join(" ");

// The title of the card: 18 px bold on 28 px lines.
export const ORIENTATION_FORM_TITLE_CLASS_NAME =
  "block text-lg leading-7 font-bold";
