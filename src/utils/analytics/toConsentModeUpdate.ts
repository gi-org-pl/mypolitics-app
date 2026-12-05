import type { ConsentSignals } from "@/types/analytics";

const toState = (isGranted: boolean) => (isGranted ? "granted" : "denied");

// The Consent Mode v2 update for what the person allowed: analytics storage
// follows Google Analytics 4; ad storage, ad user data and ad
// personalisation follow Ads by Google.
export const toConsentModeUpdate = ({ analytics, ads }: ConsentSignals) => ({
  analytics_storage: toState(analytics),
  ad_storage: toState(ads),
  ad_user_data: toState(ads),
  ad_personalization: toState(ads),
});
