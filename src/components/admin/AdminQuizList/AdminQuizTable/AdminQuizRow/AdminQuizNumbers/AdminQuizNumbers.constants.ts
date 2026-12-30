import type { QuizCatalogueFact } from "@/types/quiz-catalogue";

// The columns of the numbers on a wide screen, whose heads carry the icons.
export const NUMBER_COLUMN_CLASS_NAMES: Partial<
  Record<QuizCatalogueFact["key"], string>
> = {
  questions: "xl:col-start-[questions]",
  takers: "xl:col-start-[takers]",
};
