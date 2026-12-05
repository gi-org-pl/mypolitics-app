import { useState } from "react";

import { ConsentContext } from "@/utils/consent/consentContext";
import { getSafeLocalStorage } from "@/utils/storage/getSafeLocalStorage";

import type { ConsentProviderProps } from "./ConsentProvider.types";
import { useConsentState } from "./utils/useConsentState";

// Holds the cookie consent for the whole app; useConsent reads it. The
// storage is picked once, so the choice is read once per page load.
export const ConsentProvider = ({
  storage,
  children,
}: ConsentProviderProps) => {
  const [consentStorage] = useState(() => storage ?? getSafeLocalStorage());
  const value = useConsentState(consentStorage);

  return <ConsentContext value={value}>{children}</ConsentContext>;
};
