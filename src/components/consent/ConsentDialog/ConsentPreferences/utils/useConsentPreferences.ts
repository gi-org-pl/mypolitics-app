import { useState } from "react";

import { useConsent } from "@/utils/consent/useConsent";

// The draft of the preferences: whether analytics is switched on, starting
// from the choice in force, and whether anything was switched yet (the
// button that accepts the selection leads once it was). Accepting the
// selection saves the draft.
export const useConsentPreferences = () => {
  const { hasConsent, save } = useConsent();
  const [isAnalyticsOn, setIsAnalyticsOn] = useState(() =>
    hasConsent("analytics"),
  );
  const [hasChanged, setHasChanged] = useState(false);

  return {
    isAnalyticsOn,
    hasChanged,
    switchAnalytics: (isOn: boolean) => {
      setIsAnalyticsOn(isOn);
      setHasChanged(true);
    },
    acceptSelection: () => save({ analytics: isAnalyticsOn }),
  };
};
