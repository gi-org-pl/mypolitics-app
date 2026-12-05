import type { GlossaryEntryId } from "@/types/glossary";

export interface GlossaryDrawerProps {
  entryId?: GlossaryEntryId; // the entry to open on; none: the full list
  sampleQuizHref?: string; // where "Zobacz przykładowy quiz" leads; none: the link is left out
  onClose: () => void;
}
