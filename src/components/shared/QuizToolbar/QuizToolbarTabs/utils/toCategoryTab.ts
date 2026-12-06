import { QUIZ_CATEGORY_TABS } from "@/constants/quiz-filters";
import type { QuizCategoryTab } from "@/types/quiz-filters";

// The tab a value of Athena's Tabs stands for; an unknown value is the first
// tab.
export const toCategoryTab = (value: string): QuizCategoryTab =>
  QUIZ_CATEGORY_TABS.find((tab) => tab.value === value)?.value ??
  QUIZ_CATEGORY_TABS[0].value;
