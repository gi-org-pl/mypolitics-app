import type { MyQuizLayout } from "@/types/my-quizzes";

// White on a card's picture, in the brand's colour on a phone's row; both
// wrap and are never cut.
export const MY_QUIZ_TITLE_CLASS_NAMES: Record<MyQuizLayout, string> = {
  card: "min-w-0 font-(family-name:--font-family-poppins) text-2xl leading-8 font-bold wrap-break-word text-white",
  row: "min-w-0 font-(family-name:--font-family-poppins) text-base leading-5.5 font-bold wrap-break-word text-gi-primary",
};

// A quiz with no title yet is named so, dimmed.
export const MY_QUIZ_UNTITLED_CLASS_NAMES: Record<MyQuizLayout, string> = {
  card: "opacity-72",
  row: "text-gi-dark-gray opacity-72",
};
