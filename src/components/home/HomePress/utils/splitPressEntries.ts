import type { HomePressEntry } from "@/types/home";

// Splits the publications into the highlighted ones, which the section shows
// at once, and the others, which open under "Wszystkie publikacje"; each part
// keeps the order it was given in.
export const splitPressEntries = (entries: readonly HomePressEntry[]) => ({
  highlighted: entries.filter((entry) => entry.isHighlighted),
  others: entries.filter((entry) => !entry.isHighlighted),
});
