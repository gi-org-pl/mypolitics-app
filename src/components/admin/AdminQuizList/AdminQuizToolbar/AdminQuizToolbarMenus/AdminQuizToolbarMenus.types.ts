import type { AdminQuizFilters } from "@/types/admin-quizzes";

import type { AdminQuizFilterGroups } from "../AdminQuizToolbar.types";

export interface AdminQuizToolbarMenusProps {
  filters: AdminQuizFilters;
  groups: AdminQuizFilterGroups;
  onChange: (change: Partial<AdminQuizFilters>) => void;
}
