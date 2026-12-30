import type { HolidayAnswers, HolidayQuiz } from "@/types/how-it-works";

export interface HolidayAnswerListProps
  extends Pick<HolidayQuiz, "questions" | "orientations"> {
  answers: HolidayAnswers;
  onOpen: (questionId: string) => void; // asks the question again
  onRestart: () => void;
}
