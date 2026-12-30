import type { ReactNode } from "react";

import type { QuizResultKind, QuizSort } from "@/types/quiz-catalogue";
import type {
  QuizFilterCounts,
  QuizFilters,
  QuizLength,
  QuizToolbarOption,
} from "@/types/quiz-filters";
import type { QuizTag } from "@/types/quiz-tags";

export interface QuizToolbarProps {
  filters: QuizFilters;
  counts?: QuizFilterCounts; // how many quizzes each option would list; absent until the quizzes are read
  resultCount: number; // how many quizzes the list shows with these filters
  children: ReactNode; // what stands at the start of the first row: the heading of the list and what goes with it
  onChange: (change: Partial<QuizFilters>) => void;
}

// The options of every filter. The orders have no picture and no count.
export interface QuizToolbarGroups {
  tags: QuizToolbarOption<QuizTag>[];
  resultKinds: QuizToolbarOption<QuizResultKind>[];
  lengths: QuizToolbarOption<QuizLength>[];
  sorts: Omit<QuizToolbarOption<QuizSort>, "icon" | "count">[];
}
