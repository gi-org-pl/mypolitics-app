import type { MyQuizzesFilter } from "@/types/my-quizzes";

export interface MyQuizzesFilterPillProps {
  filter: MyQuizzesFilter;
  count: number;
  isActive: boolean;
  onSelect: (filter: MyQuizzesFilter) => void;
}
