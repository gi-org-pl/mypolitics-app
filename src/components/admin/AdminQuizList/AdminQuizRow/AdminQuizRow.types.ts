import type { AdminSurvey } from "@/types/admin";

export interface AdminQuizRowProps {
  survey: AdminSurvey & { tags?: string[] }; // tags: as the queue lists them
}
