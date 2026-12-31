import { useEffect } from "react";
import { useLocation } from "react-router";

import { sendPosthogEvent } from "@/utils/analytics/sendPosthogEvent";
import { toAnalyticsLocation } from "@/utils/analytics/toAnalyticsLocation";
import { useConsent } from "@/utils/consent/useConsent";

// Follows the consent to PostHog in a build that has its project: allowed, it
// reports the page on screen and every page the app moves to, which starts it;
// refused, it stops at once and what it kept in the browser is removed, also
// from an earlier visit. Until the choice is known, nothing happens.
export const usePosthogLoader = (key: string | undefined): void => {
  const { pathname } = useLocation();
  const { state, hasConsent } = useConsent();
  const isDecided = Boolean(key) && state.status === "decided";
  const isActive = isDecided && hasConsent("posthog");
  const isRefused = isDecided && !isActive;

  useEffect(() => {
    if (isActive && pathname) {
      sendPosthogEvent(
        "virtual_page_view",
        { page_location: toAnalyticsLocation(window.location.href) },
        key,
      );
    }
  }, [isActive, key, pathname]);

  useEffect(() => {
    if (isRefused) {
      import("@/utils/analytics/posthog/stopPosthog")
        .then(({ stopPosthog }) => stopPosthog())
        .catch(() => {});
    }
  }, [isRefused]);
};
