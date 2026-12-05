import { clearAnalyticsCookies } from "./clearAnalyticsCookies";
import { gtag } from "./gtag";
import { toConsentModeUpdate } from "./toConsentModeUpdate";

// Withdraws analytics and advertising on a page where they were started:
// Consent Mode denies every storage again, so Google Analytics stops writing cookies, and
// the cookies it wrote are removed. Google Tag Manager itself stays until
// the page is left; the next page does not load it. On a page where
// analytics never started there is nothing to withdraw.
export const stopAnalytics = (): void => {
  if (!window.dataLayer) return;

  gtag(
    "consent",
    "update",
    toConsentModeUpdate({ analytics: false, ads: false }),
  );
  clearAnalyticsCookies();
};
