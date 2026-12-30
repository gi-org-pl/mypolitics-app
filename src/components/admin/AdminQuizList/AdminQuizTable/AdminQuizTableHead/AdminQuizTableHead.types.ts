import type { AdminQuizSort } from "@/types/admin-quizzes";

import type { AdminQuizColumns } from "../AdminQuizTable.types";

export interface AdminQuizTableHeadProps {
  columns: AdminQuizColumns;
  sort: AdminQuizSort;
  onSortChange: (sort: AdminQuizSort) => void;
}
