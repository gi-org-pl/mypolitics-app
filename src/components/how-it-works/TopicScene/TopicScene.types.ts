import type { HolidayAnswers, HolidayQuiz } from "@/types/how-it-works";

export interface TopicSceneProps {
  quiz: HolidayQuiz;
  answers: HolidayAnswers;
  isOwn: boolean;
}
