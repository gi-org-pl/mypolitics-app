import type { SurveyReviewStatus } from "@/types/admin";

export interface QuizStatusPillProps {
  status: SurveyReviewStatus;
  isPublic?: boolean; // a published quiz: listed, or reachable only by its link
}

// What the pill says: the status, refined by what the view knows of it.
export type QuizStatusLabel =
  | "draft"
  | "returned"
  | "in-review"
  | "published"
  | "link-only"
  | "replaced"
  | "rejected"
  | "removed";
