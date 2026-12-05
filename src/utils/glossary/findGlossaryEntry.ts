import { GLOSSARY_ENTRIES } from "@/constants/glossary";
import type { GlossaryEntry, GlossaryEntryId } from "@/types/glossary";

// The glossary entry of a word, by its id.
export const findGlossaryEntry = (
  id: GlossaryEntryId,
  entries: readonly GlossaryEntry[] = GLOSSARY_ENTRIES,
): GlossaryEntry | undefined => entries.find((entry) => entry.id === id);
