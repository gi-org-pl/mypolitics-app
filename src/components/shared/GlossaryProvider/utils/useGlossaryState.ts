import { useState } from "react";

import type { GlossaryEntryId, OpenGlossary } from "@/types/glossary";

// Whether the glossary is open, and on which entry.
export const useGlossaryState = () => {
  const [state, setState] = useState<{ entryId?: GlossaryEntryId }>();
  const open: OpenGlossary = (entryId) => setState({ entryId });

  return { state, open, close: () => setState(undefined) };
};
