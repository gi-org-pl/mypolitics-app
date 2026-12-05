import { useEffect } from "react";

import { startAnalytics } from "@/utils/analytics/startAnalytics";
import { stopAnalytics } from "@/utils/analytics/stopAnalytics";
import { useConsent } from "@/utils/consent/useConsent";

// Follows the consent: Google Analytics 4 or Ads by Google allowed starts
// Google Tag Manager with the matching Consent Mode, a change updates it,
// and both refused withdraws it from a page where it had started (on a page
// where it never started that does nothing). Before the stored choice is
// read nothing is allowed, so nothing loads before it.
export const useAnalyticsLoader = (gtmId: string | undefined): void => {
  const { hasConsent } = useConsent();
  const analytics = hasConsent("ga4");
  const ads = hasConsent("adsbygoogle");

  useEffect(() => {
    if (!gtmId) return;

    if (analytics || ads) startAnalytics(gtmId, { analytics, ads });
    else stopAnalytics();
  }, [gtmId, analytics, ads]);
};
