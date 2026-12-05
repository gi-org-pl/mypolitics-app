import { useCallback, useState } from "react";

import type { GlossaryEntryId, OpenGlossary } from "@/types/glossary";

// Whether the glossary is open, and on which entry. `open` keeps its
// identity across renders: it is the provider's context value, so every
// term of the page does not render again when the glossary opens or closes.
export const useGlossaryState = () => {
  const [state, setState] = useState<{ entryId?: GlossaryEntryId }>();
  const open: OpenGlossary = useCallback(
    (entryId) => setState({ entryId }),
    [],
  );
  const close = useCallback(() => setState(undefined), []);

  return { state, open, close };
};
