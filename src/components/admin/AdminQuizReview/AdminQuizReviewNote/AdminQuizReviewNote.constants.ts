import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type { SurveyReviewStatus } from "@/types/admin";

// The statuses a quiz gets with a word from the moderator, and what that word
// is; one sent back is still to be worked on, the others are closed.
export const REVIEW_NOTES: Partial<
  Record<SurveyReviewStatus, { heading: MessageDescriptor; className: string }>
> = {
  BACK_FOR_FIXES: {
    heading: msg`Uwagi ze sprawdzenia`,
    className: "bg-gi-orange/12",
  },
  REJECTED: { heading: msg`Powód odrzucenia`, className: "bg-gi-red/8" },
  REMOVED: { heading: msg`Powód usunięcia`, className: "bg-gi-red/8" },
};
