import type { LegalHistoryEntry } from "@/types/legal";

export interface LegalDocumentHistoryProps {
  // Newest first, as the front matter lists them.
  history: LegalHistoryEntry[];
}
