import type { MyQuizzesSort as Sort } from "@/types/my-quizzes";

export interface MyQuizzesSortProps {
  sort: Sort;
  onChange: (sort: Sort) => void;
}
