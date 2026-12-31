import { useCallback, useContext, useEffect, useRef } from "react";

import { GTM_ID } from "@/constants/analytics";
import type {
  AnalyticsEventName,
  AnalyticsEventParams,
} from "@/types/analytics";
import { ConsentContext } from "@/utils/consent/consentContext";

import { sendPosthogEvent } from "./sendPosthogEvent";
import { trackEvent } from "./trackEvent";

// A way to send an analytics event to each tool the build has and the person
// allows at the moment of sending: a callback kept by a sign-in that is still
// under way follows the consent given or withdrawn meanwhile. Where there is no
// consent around the component - a story, a test of one page - Google gets
// nothing. For what is on screen, not done, use `useTrackView`.
export const useTrackEvent = (
  gtmId: string | undefined = GTM_ID,
): ((name: AnalyticsEventName, params?: AnalyticsEventParams) => void) => {
  const consent = useContext(ConsentContext);
  const isAllowed = Boolean(gtmId) && consent?.hasConsent("ga4") === true;
  const isAllowedNow = useRef(isAllowed);

  useEffect(() => {
    isAllowedNow.current = isAllowed;
  }, [isAllowed]);

  return useCallback(
    (name: AnalyticsEventName, params?: AnalyticsEventParams) => {
      if (isAllowedNow.current) trackEvent(name, params);
      sendPosthogEvent(name, params);
    },
    [],
  );
};
