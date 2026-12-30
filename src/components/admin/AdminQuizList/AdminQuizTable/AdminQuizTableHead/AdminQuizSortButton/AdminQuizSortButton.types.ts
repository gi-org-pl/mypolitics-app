import type { AdminQuizSort } from "@/types/admin-quizzes";

export interface AdminQuizSortButtonProps {
  label: string; // the name of the column, passed translated
  icon?: string; // stands for the name, which is then its tooltip
  orders: readonly [AdminQuizSort, AdminQuizSort]; // the one a first press asks for, and its reverse
  sort: AdminQuizSort;
  onSortChange: (sort: AdminQuizSort) => void;
}
