import { useContext } from "react";

import type { ConsentValue } from "@/types/consent";

import { ConsentContext } from "./consentContext";

// The cookie consent of the person, and the ways to change it. Only inside
// ConsentProvider, which the root of the app puts around every page.
export const useConsent = (): ConsentValue => {
  const value = useContext(ConsentContext);

  if (!value) throw new Error("useConsent is used outside ConsentProvider");

  return value;
};
