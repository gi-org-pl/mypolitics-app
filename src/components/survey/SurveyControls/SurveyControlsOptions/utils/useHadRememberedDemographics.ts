import { useState } from "react";

import { useRememberedDemographics } from "@/utils/survey/remembered-demographics/useRememberedDemographics";

// Whether demographics are remembered, or were at any moment since the screen
// opened. Removing them in the dialog must not take the dialog away.
export const useHadRememberedDemographics = (): boolean => {
  const isRemembered = useRememberedDemographics() !== undefined;
  const [wasRemembered, setWasRemembered] = useState(false);

  if (isRemembered && !wasRemembered) setWasRemembered(true);

  return isRemembered || wasRemembered;
};
