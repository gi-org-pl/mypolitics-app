import { useEffect } from "react";

import { startAnalytics } from "@/utils/analytics/startAnalytics";
import { stopAnalytics } from "@/utils/analytics/stopAnalytics";
import { useConsent } from "@/utils/consent/useConsent";

// Follows the consent for analytics: allowed starts Google Tag Manager,
// refused withdraws it from a page where it had started (on a page where it
// never started that does nothing). Before the stored choice is read
// nothing is allowed, so nothing loads before it.
export const useAnalyticsLoader = (gtmId: string | undefined): void => {
  const { hasConsent } = useConsent();
  const isAllowed = hasConsent("analytics");

  useEffect(() => {
    if (!gtmId) return;

    if (isAllowed) startAnalytics(gtmId);
    else stopAnalytics();
  }, [gtmId, isAllowed]);
};
