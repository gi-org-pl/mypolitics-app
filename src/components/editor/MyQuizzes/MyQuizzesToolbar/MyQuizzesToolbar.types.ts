import type { MyQuizzesFilter, MyQuizzesSort } from "@/types/my-quizzes";

export interface MyQuizzesToolbarProps {
  counts: Record<MyQuizzesFilter, number>;
  filter: MyQuizzesFilter;
  sort: MyQuizzesSort;
  onFilterChange: (filter: MyQuizzesFilter) => void;
  onSortChange: (sort: MyQuizzesSort) => void;
}
