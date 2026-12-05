import { useCallback, useContext, useEffect, useRef } from "react";

import { GTM_ID } from "@/constants/analytics";
import type {
  AnalyticsEventName,
  AnalyticsEventParams,
} from "@/types/analytics";
import { ConsentContext } from "@/utils/consent/consentContext";

import { trackEvent } from "./trackEvent";

// A way to send an analytics event that sends it only when the build has a
// container and the person allows analytics at the moment of sending: a
// callback kept by a sign-in that is still under way follows the consent
// given or withdrawn meanwhile. Where there is no consent around the component
// - a story, a test of one page - it sends nothing. It changes when the
// consent changes, so an effect that depends on it sends its event once
// analytics is allowed.
export const useTrackEvent = (
  gtmId: string | undefined = GTM_ID,
): ((name: AnalyticsEventName, params?: AnalyticsEventParams) => void) => {
  const consent = useContext(ConsentContext);
  const isAllowed = Boolean(gtmId) && consent?.hasConsent("analytics") === true;
  const isAllowedNow = useRef(isAllowed);

  useEffect(() => {
    isAllowedNow.current = isAllowed;
  }, [isAllowed]);

  return useCallback(
    (name: AnalyticsEventName, params?: AnalyticsEventParams) => {
      if (isAllowedNow.current) trackEvent(name, params);
    },
    // A new callback for every change of the consent, so effects that send
    // on it run again; what it sends follows the consent of the moment.
    [isAllowed],
  );
};
