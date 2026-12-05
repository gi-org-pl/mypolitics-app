import { useEffect } from "react";

import { clearAnalyticsCookies } from "@/utils/analytics/clearAnalyticsCookies";
import { startAnalytics } from "@/utils/analytics/startAnalytics";
import { stopAnalytics } from "@/utils/analytics/stopAnalytics";
import { useConsent } from "@/utils/consent/useConsent";

// Follows the consent: Google Analytics 4 or Ads by Google allowed starts
// Google Tag Manager with the matching Consent Mode, a change updates it,
// and both refused withdraws it from a page where it had started (on a page
// where it never started that does nothing). With Ads by Google allowed and
// Google Analytics 4 not, the cookies of Google Analytics are removed as
// well, so withdrawing it alone leaves none behind. Before the stored choice
// is read nothing is allowed, so nothing loads before it.
export const useAnalyticsLoader = (gtmId: string | undefined): void => {
  const { hasConsent } = useConsent();
  const analytics = hasConsent("ga4");
  const ads = hasConsent("adsbygoogle");

  useEffect(() => {
    if (!gtmId) return;

    if (!analytics && !ads) {
      stopAnalytics();

      return;
    }

    startAnalytics(gtmId, { analytics, ads });
    if (!analytics) clearAnalyticsCookies();
  }, [gtmId, analytics, ads]);
};
