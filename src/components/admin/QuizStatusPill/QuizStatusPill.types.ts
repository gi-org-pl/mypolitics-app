import type { SurveyReviewStatus } from "@/types/admin";

export interface QuizStatusPillProps {
  status: SurveyReviewStatus;
  hasNote?: boolean; // a draft the review sent back: "Do poprawy"
  isPublic?: boolean; // an approved quiz: listed, or reachable only by its link
}

// What the pill says: the status, refined by what the view knows of it.
export type QuizStatusLabel =
  | "draft"
  | "returned"
  | "in-review"
  | "published"
  | "link-only";
