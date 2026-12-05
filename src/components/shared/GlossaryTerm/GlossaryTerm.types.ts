import type { ReactNode } from "react";

import type { GlossaryEntryId } from "@/types/glossary";

export interface GlossaryTermProps {
  entryId: GlossaryEntryId;
  children: ReactNode; // the word as it stands in the editor: "Orientacje", "Znaczenie kategorii"
}
