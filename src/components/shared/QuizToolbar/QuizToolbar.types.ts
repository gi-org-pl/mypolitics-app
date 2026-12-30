import type { ReactNode } from "react";

import type { QuizResultKind, QuizSort } from "@/types/quiz-catalogue";
import type {
  QuizFilterCounts,
  QuizFilters,
  QuizLength,
  QuizOptionIcon,
} from "@/types/quiz-filters";
import type { QuizTag } from "@/types/quiz-tags";

export interface QuizToolbarProps {
  filters: QuizFilters;
  counts?: QuizFilterCounts; // how many quizzes each option would list; absent until the quizzes are read
  resultCount: number; // how many quizzes the list shows with these filters
  children: ReactNode; // what stands at the start of the first row: the heading of the list and what goes with it
  onChange: (change: Partial<QuizFilters>) => void;
}

// One option of a filter as the controls of the toolbar draw it.
export interface QuizToolbarOption<Value extends string = string> {
  value: Value;
  label: string; // translated
  icon: QuizOptionIcon;
  count?: number;
  isChosen: boolean;
}

// The options of every filter. The orders have no picture and no count.
export interface QuizToolbarGroups {
  tags: QuizToolbarOption<QuizTag>[];
  resultKinds: QuizToolbarOption<QuizResultKind>[];
  lengths: QuizToolbarOption<QuizLength>[];
  sorts: Omit<QuizToolbarOption<QuizSort>, "icon" | "count">[];
}
