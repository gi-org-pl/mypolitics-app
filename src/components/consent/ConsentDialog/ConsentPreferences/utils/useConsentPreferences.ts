import { useState } from "react";

import type { OptionalConsentCategory } from "@/types/consent";
import { toAllCategories } from "@/utils/consent/toAllCategories";
import { useConsent } from "@/utils/consent/useConsent";

// The draft of the preferences, as in the legacy app: every script starts
// switched off, and the button that accepts the selection leads once
// anything was switched. Accepting the selection saves the draft.
export const useConsentPreferences = () => {
  const { save } = useConsent();
  const [draft, setDraft] = useState(() => toAllCategories(false));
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
