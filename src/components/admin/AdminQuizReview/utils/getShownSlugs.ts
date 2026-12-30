import { CLOSED_QUIZ_STATUSES } from "@/constants/admin";
import type { SurveyReviewStatus, TakenOverAddress } from "@/types/admin";

// The addresses the head of a quiz shows: its own, or those a new version
// takes over. A closed version will not take over any.
export const getShownSlugs = (
  ownSlugs: string[],
  status: SurveyReviewStatus,
  takenOverAddress?: TakenOverAddress,
): string[] =>
  ownSlugs.length > 0 || CLOSED_QUIZ_STATUSES.includes(status)
    ? ownSlugs
    : (takenOverAddress?.slugs ?? []);
