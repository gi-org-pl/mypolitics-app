import { useContext, useEffect } from "react";

import { GTM_ID } from "@/constants/analytics";
import type { AnalyticsEventName } from "@/types/analytics";
import { ConsentContext } from "@/utils/consent/consentContext";

import { sendPosthogEvent } from "./sendPosthogEvent";
import { trackEvent } from "./trackEvent";

interface TrackedView {
  name: AnalyticsEventName;
  // What is on screen: another one is another view. Absent = nothing yet. It
  // is never sent - the identifier of a result is a key to it.
  view?: string;
  // The slug of the quiz on screen, which is sent.
  quiz?: string;
}

// Reports what is on screen once to each tool, as soon as the person allows
// that tool: a consent to one never repeats the view in the other. Where there
// is no consent around the component, it sends nothing.
export const useTrackView = (
  { name, view, quiz }: TrackedView,
  gtmId: string | undefined = GTM_ID,
): void => {
  const consent = useContext(ConsentContext);
  const isGoogleAllowed = Boolean(gtmId) && consent?.hasConsent("ga4") === true;
  const isPosthogAllowed = consent?.hasConsent("posthog") === true;

  useEffect(() => {
    if (view && isGoogleAllowed) trackEvent(name, { quiz });
  }, [name, view, quiz, isGoogleAllowed]);

  useEffect(() => {
    if (view && isPosthogAllowed) sendPosthogEvent(name, { quiz });
  }, [name, view, quiz, isPosthogAllowed]);
};
