import { useState } from "react";

import type { OptionalConsentCategory } from "@/types/consent";
import { toAllCategories } from "@/utils/consent/toAllCategories";
import { useConsent } from "@/utils/consent/useConsent";

// The draft of the preferences. Before a choice, as in the legacy app, every
// script starts switched off; reopened from the footer, the draft starts from
// the stored choice, so accepting it unchanged keeps what was allowed. The
// button that accepts the selection leads once anything was switched.
// Accepting the selection saves the draft.
export const useConsentPreferences = () => {
  const { state, save } = useConsent();
  const [draft, setDraft] = useState(() =>
    state.status === "decided"
      ? { ...state.choice.categories }
      : toAllCategories(false),
  );
  const [hasChanged, setHasChanged] = useState(false);

  return {
    draft,
    hasChanged,
    switchScript: (id: OptionalConsentCategory, isOn: boolean) => {
      setDraft((current) => ({ ...current, [id]: isOn }));
      setHasChanged(true);
    },
    acceptSelection: () => save(draft),
  };
};
