import type {
  AdminQuizListRow,
  AdminQuizSort,
  AdminQuizTab,
} from "@/types/admin-quizzes";

export interface AdminQuizTableProps {
  rows: AdminQuizListRow[];
  tab: AdminQuizTab;
  sort: AdminQuizSort;
  hasCards: boolean; // whether the questions and the solves are known
  senders?: ReadonlyMap<string, string>; // names by account id; undefined when they may not be known
  onSortChange: (sort: AdminQuizSort) => void;
}

// The columns the table has only at times.
export interface AdminQuizColumns {
  hasStatus: boolean;
  hasSender: boolean;
  hasCards: boolean;
}
