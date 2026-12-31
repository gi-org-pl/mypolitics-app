import type { ConsentSignals } from "@/types/analytics";

const toState = (isGranted: boolean) => (isGranted ? "granted" : "denied");

// The Consent Mode v2 update for what the person allowed: analytics storage
// follows Google Analytics 4; ad storage and ad user data follow Ads by Google.
// Ad personalisation is denied whatever the choice: no ads may be aimed at a
// person by the quizzes they opened, and the site does not know who is a minor.
export const toConsentModeUpdate = ({ analytics, ads }: ConsentSignals) => ({
  analytics_storage: toState(analytics),
  ad_storage: toState(ads),
  ad_user_data: toState(ads),
  ad_personalization: "denied",
});
