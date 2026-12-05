import { useEffect } from "react";
import { useLocation } from "react-router";

import { trackPageView } from "@/utils/analytics/trackPageView";
import { useConsent } from "@/utils/consent/useConsent";

// Reports each page on screen to analytics while it runs: the first one
// once analytics starts, then every page the app moves to.
export const useAnalyticsPageView = (gtmId: string | undefined): void => {
  const { pathname } = useLocation();
  const { hasConsent } = useConsent();
  const isActive = Boolean(gtmId) && hasConsent("analytics");

  useEffect(() => {
    if (isActive && pathname) trackPageView(window.location.href);
  }, [isActive, pathname]);
};
