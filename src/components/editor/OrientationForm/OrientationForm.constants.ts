// The orientation form over Athena's Modal: a card with a head and a footer
// that stay in place while the fields scroll between them, as the frames
// draw it. Athena lays the card out as its head, the content and the
// actions, in that order; the classes below address the three.
//
// On a computer the card is 1048 px wide, the fields in the left column and
// the avatar in the right one, and 85% of the screen high whatever the avatar
// section shows. On a phone it fills the screen.
export const ORIENTATION_FORM_CLASS_NAME = [
  "flex h-[85dvh] w-[65.5rem] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-4xl p-0 shadow-none",
  "max-md:h-dvh max-md:max-h-none max-md:w-full max-md:max-w-none max-md:rounded-none max-md:border-0",
  "[&>div:first-child]:shrink-0 [&>div:first-child]:items-center [&>div:first-child]:border-b [&>div:first-child]:border-gi-ash [&>div:first-child]:px-6 [&>div:first-child]:pt-6 [&>div:first-child]:pb-4 max-md:[&>div:first-child]:px-4 max-md:[&>div:first-child]:pt-4",
  "[&>div:nth-child(2)]:mt-0 [&>div:nth-child(2)]:min-h-0 [&>div:nth-child(2)]:flex-1 [&>div:nth-child(2)]:overflow-y-auto",
  "[&>div:last-child]:mt-0 [&>div:last-child]:shrink-0 [&>div:last-child]:border-t [&>div:last-child]:border-gi-ash [&>div:last-child]:px-6 [&>div:last-child]:py-4 max-md:[&>div:last-child]:px-4",
].join(" ");

// The title of the card: 18 px bold on 28 px lines.
export const ORIENTATION_FORM_TITLE_CLASS_NAME =
  "block text-lg leading-7 font-bold";

// A text field of the form over Athena's Input: 48 px, white, a hairline
// grey edge and a 16 px corner, the text in regular 16 px; focused, the edge
// is 2 px of the primary colour. Athena draws the text twice (in the input
// and in a copy over it while the field is not focused): both get the type.
export const ORIENTATION_INPUT_CLASS_NAME =
  "min-h-12 rounded-2xl border-gi-light-gray-dark px-3.75 transition-colors focus-within:border-gi-primary focus-within:ring-1 focus-within:ring-gi-primary focus-within:ring-inset hover:border-gi-light-gray-dark [&_input]:py-3.5 [&_input]:text-base [&_input]:leading-5 [&_input]:font-normal [&_input]:placeholder:text-gi-primary/50 [&_span]:text-base [&_span]:leading-5";

// The same edge around Athena's TextArea: 16 px text on 22 px lines, 13 px
// above and under it, as wide as the form and growing with its text from
// one line ("Krótki opis") or two ("Długi opis"); Athena's fixed 346 × 122
// px box is replaced. Athena's own label and hint rows are not used: the
// form puts its label above every field.
const ORIENTATION_TEXT_AREA_CLASS_NAME =
  "field-sizing-content h-auto w-full resize-y rounded-2xl border border-gi-light-gray-dark bg-white px-4 py-3 text-base leading-5.5 text-gi-primary placeholder:text-gi-primary/50 hover:border-gi-light-gray-dark focus:border-gi-primary focus:ring-1 focus:ring-gi-primary focus:ring-inset focus:outline-none";

export const ORIENTATION_SHORT_TEXT_AREA_CLASS_NAME = `min-h-12 ${ORIENTATION_TEXT_AREA_CLASS_NAME}`;

export const ORIENTATION_LONG_TEXT_AREA_CLASS_NAME = `min-h-17.5 ${ORIENTATION_TEXT_AREA_CLASS_NAME}`;

export const ORIENTATION_TEXT_AREA_WRAPPER_CLASS_NAME =
  "[&>div]:gap-0 [&>div>div:last-child]:hidden [&>div>p:first-child]:hidden";

// The fields of the form: one column on a phone, in the order of the phone
// frame (the avatar after "Kolor"). On a computer the avatar takes the right
// column from the top, and the other fields fill the left one in their order;
// the last row of the left column takes what the avatar is taller by, so the
// fields keep their spacing.
export const ORIENTATION_FIELDS_CLASS_NAME =
  "flex w-full flex-col gap-4 md:grid md:grid-cols-[minmax(0,392fr)_minmax(0,584fr)] md:grid-rows-[repeat(6,auto)_1fr] md:gap-x-6";

export const ORIENTATION_AVATAR_PLACE_CLASS_NAME =
  "md:col-start-2 md:row-span-7 md:row-start-1";

// The headings of the avatar section, "Awatar" and "Symbol": 14 px bold, as
// "Wygląd postaci" of the part editor.
export const AVATAR_HEADING_CLASS_NAME =
  "text-sm leading-4.5 font-bold text-gi-primary";
