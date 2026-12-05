import { clearAnalyticsCookies } from "./clearAnalyticsCookies";
import { gtag } from "./gtag";

// Withdraws analytics on a page where it was started: Consent Mode denies
// analytics storage again, so Google Analytics stops writing cookies, and
// the cookies it wrote are removed. Google Tag Manager itself stays until
// the page is left; the next page does not load it. On a page where
// analytics never started there is nothing to withdraw.
export const stopAnalytics = (): void => {
  if (!window.dataLayer) return;

  gtag("consent", "update", { analytics_storage: "denied" });
  clearAnalyticsCookies();
};
