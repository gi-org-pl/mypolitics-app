import {
  AD_COOKIE_PATTERN,
  ANALYTICS_COOKIE_PATTERN,
} from "@/constants/analytics";

import { clearCookies } from "./clearCookies";
import { gtag } from "./gtag";
import { toConsentModeUpdate } from "./toConsentModeUpdate";

// Withdraws analytics and advertising on a page where they were started:
// Consent Mode denies every storage again, so Google Analytics and the
// advertising stop writing cookies, and the cookies they wrote are removed. Google Tag Manager itself stays until
// the page is left; the next page does not load it. On a page where
// analytics never started there is nothing to withdraw.
export const stopAnalytics = (): void => {
  if (!window.dataLayer) return;

  gtag(
    "consent",
    "update",
    toConsentModeUpdate({ analytics: false, ads: false }),
  );
  clearCookies(ANALYTICS_COOKIE_PATTERN);
  clearCookies(AD_COOKIE_PATTERN);
};
