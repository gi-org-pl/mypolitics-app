import type { GlossaryEntry } from "@/types/glossary";
import { containsText } from "@/utils/text/containsText";

// The entries whose term or text contains the search, in the language the
// glossary is read in.
export const filterGlossary = (
  entries: readonly GlossaryEntry[],
  search: string,
  translate: (entry: GlossaryEntry["term"]) => string,
): GlossaryEntry[] =>
  entries.filter(
    ({ term, text }) =>
      containsText(translate(term), search) ||
      containsText(translate(text), search),
  );
