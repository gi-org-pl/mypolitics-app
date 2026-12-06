import type { RefObject } from "react";

import type { MyQuizzesSort } from "@/types/my-quizzes";

export interface MyQuizzesSortOptionsProps {
  menuId: string;
  menuRef: RefObject<HTMLDivElement | null>;
  sort: MyQuizzesSort;
  onPick: (sort: MyQuizzesSort) => void;
}
