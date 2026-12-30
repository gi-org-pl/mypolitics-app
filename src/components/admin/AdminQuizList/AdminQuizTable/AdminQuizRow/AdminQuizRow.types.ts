import type { AdminQuizListRow } from "@/types/admin-quizzes";

export interface AdminQuizRowProps {
  row: AdminQuizListRow;
  isStatusShown: boolean; // not in a tab of one status
  senders?: ReadonlyMap<string, string>; // names by account id; undefined when they may not be known
}
