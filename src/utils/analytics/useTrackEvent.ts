import { useCallback, useContext } from "react";

import { GTM_ID } from "@/constants/analytics";
import type {
  AnalyticsEventName,
  AnalyticsEventParams,
} from "@/types/analytics";
import { ConsentContext } from "@/utils/consent/consentContext";

import { trackEvent } from "./trackEvent";

// A way to send an analytics event that sends it only when the build has a
// container and the person allowed analytics. Where there is no consent
// around the component - a story, a test of one page - it sends nothing.
// It changes when the consent changes, so an effect that depends on it
// sends its event once analytics is allowed.
export const useTrackEvent = (
  gtmId: string | undefined = GTM_ID,
): ((name: AnalyticsEventName, params?: AnalyticsEventParams) => void) => {
  const consent = useContext(ConsentContext);
  const isAllowed = Boolean(gtmId) && consent?.hasConsent("analytics") === true;

  return useCallback(
    (name: AnalyticsEventName, params?: AnalyticsEventParams) => {
      if (isAllowed) trackEvent(name, params);
    },
    [isAllowed],
  );
};
