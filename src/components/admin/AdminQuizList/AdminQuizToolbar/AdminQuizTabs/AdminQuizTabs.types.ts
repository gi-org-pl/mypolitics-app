import type { AdminQuizCounts, AdminQuizTab } from "@/types/admin-quizzes";

export interface AdminQuizTabsProps {
  tab: AdminQuizTab;
  counts?: AdminQuizCounts["tabs"]; // absent until the quizzes are read
  onChange: (tab: AdminQuizTab) => void;
}
