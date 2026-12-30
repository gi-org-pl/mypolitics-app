import { GTM_BLOCKLIST, GTM_SCRIPT_ID } from "@/constants/analytics";
import type { ConsentSignals } from "@/types/analytics";

import { gtag } from "./gtag";
import { toAnalyticsLocation } from "./toAnalyticsLocation";
import { toConsentModeUpdate } from "./toConsentModeUpdate";

// Starts Google Tag Manager once the person has allowed Google Analytics 4
// or Ads by Google. Consent Mode v2 is set first, everything denied, and
// then granted as the person chose (`toConsentModeUpdate`). The address and
// the referrer are set as analytics may see them (`toAnalyticsLocation`), and
// the container may not run the tags that read the address themselves
// (`GTM_BLOCKLIST`).
// GTM is loaded once per page; a later call, after a change of the choice,
// only updates the consent.
export const startAnalytics = (
  gtmId: string,
  signals: ConsentSignals,
): void => {
  if (document.getElementById(GTM_SCRIPT_ID)) {
    gtag("consent", "update", toConsentModeUpdate(signals));

    return;
  }

  gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  gtag("consent", "update", toConsentModeUpdate(signals));
  // Before the container runs, so no hit of it reports the address as it
  // is: the identifier of a result in it is a key to the result.
  gtag("set", {
    page_location: toAnalyticsLocation(window.location.href),
    page_referrer: toAnalyticsLocation(document.referrer),
  });
  window.dataLayer?.push({ "gtm.blocklist": GTM_BLOCKLIST });
  window.dataLayer?.push({ "gtm.start": Date.now(), event: "gtm.js" });

  const script = document.createElement("script");

  script.id = GTM_SCRIPT_ID;
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
  document.head.append(script);
};
