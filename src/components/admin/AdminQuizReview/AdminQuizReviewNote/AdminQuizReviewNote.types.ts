import type { SurveyReviewStatus } from "@/types/admin";

export interface AdminQuizReviewNoteProps {
  status: SurveyReviewStatus;
  note?: string; // what the moderator wrote with the last move
}
