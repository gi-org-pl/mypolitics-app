import { GTM_SCRIPT_ID } from "@/constants/analytics";

import { gtag } from "./gtag";

// Starts Google Tag Manager once the person has allowed analytics. Consent
// Mode v2 is set first, everything denied, and analytics storage is then
// granted - nothing else is: the app shows no ads. GTM is loaded once per
// page; a later call, after consent was withdrawn and given again, only
// grants analytics storage again.
export const startAnalytics = (gtmId: string): void => {
  if (document.getElementById(GTM_SCRIPT_ID)) {
    gtag("consent", "update", { analytics_storage: "granted" });

    return;
  }

  gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  gtag("consent", "update", { analytics_storage: "granted" });
  window.dataLayer?.push({ "gtm.start": Date.now(), event: "gtm.js" });

  const script = document.createElement("script");

  script.id = GTM_SCRIPT_ID;
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
  document.head.append(script);
};
