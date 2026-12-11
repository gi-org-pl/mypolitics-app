import type { QuizCategory } from "@/types/home";
import type { QuizResultKind, QuizSort } from "@/types/quiz-catalogue";
import type { QuizTag } from "@/types/quiz-tags";

// How long a quiz takes, as the filters group it: up to 10 minutes, 11 to 20,
// and more than 20.
export type QuizLength = "short" | "medium" | "long";

// The category tabs of a quiz list: every quiz, or the quizzes of one
// category.
export type QuizCategoryTab = "all" | QuizCategory;

// What narrows and orders a quiz list: the search, the category tab, the
// result kinds, the tags and the lengths a quiz must have one of (none
// chosen: any), and the order. The home page and /quizzes keep it in the
// address.
export interface QuizFilters {
  query: string;
  category: QuizCategoryTab;
  resultKinds: QuizResultKind[];
  tags: QuizTag[];
  lengths: QuizLength[];
  sort: QuizSort;
}

// How many quizzes each option of the filters would list. Only the tags some
// quiz of the list has are counted: the others are not offered.
export interface QuizFilterCounts {
  resultKinds: Record<QuizResultKind, number>;
  tags: Partial<Record<QuizTag, number>>;
  lengths: Record<QuizLength, number>;
}
