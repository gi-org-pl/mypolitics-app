import type { AdminFailure, SurveyReviewStatus } from "@/types/admin";

// One version of a quiz: the API keeps every version as a quiz of its own
// and joins them in a project.
export interface ProjectVersion {
  id: string; // the quiz the version is
  number: number; // from 1, the oldest one
  status: SurveyReviewStatus;
  previousVersionId: string | null; // the quiz it was made from
  createdAt: string; // ISO timestamp
}

export type ProjectVersionsOutcome =
  | { kind: "listed"; versions: ProjectVersion[] } // newest first
  | AdminFailure;

// A version as the review shows it.
export interface AdminQuizVersion extends ProjectVersion {
  isLive: boolean; // the one a taker of the quiz gets now
}
