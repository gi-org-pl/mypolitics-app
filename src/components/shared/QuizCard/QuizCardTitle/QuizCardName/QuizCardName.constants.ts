// The name is drawn at the size of the title as long as its longest word fits
// in one line, and smaller - down to 10 px - when it does not, so that a line
// breaks between words. A word that is too wide even then still breaks rather
// than leaves its card.
export const NAME_SIZE_CLASS_NAME =
  "text-[length:max(0.625rem,min(1em,calc(100cqw_/_var(--longest-word))))]";
