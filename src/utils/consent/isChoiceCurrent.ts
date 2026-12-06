import {
  CONSENT_POLICY_VERSION,
  CONSENT_VALIDITY_MONTHS,
} from "@/constants/consent";
import type { ConsentChoice } from "@/types/consent";

// Whether a choice still holds at a moment: it was made under the version
// of the privacy policy in force, and less than the validity period ago.
export const isChoiceCurrent = (
  choice: ConsentChoice,
  now: number,
): boolean => {
  const expiry = new Date(choice.decidedAt);

  expiry.setUTCMonth(expiry.getUTCMonth() + CONSENT_VALIDITY_MONTHS);

  return choice.version === CONSENT_POLICY_VERSION && now < expiry.getTime();
};
