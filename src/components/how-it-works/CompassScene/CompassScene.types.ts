import type {
  HolidayAnswers,
  HolidayQuiz,
  HolidayResult,
} from "@/types/how-it-works";
import type { SurveyAnswerKind } from "@/types/survey";

export interface CompassSceneProps {
  quiz: HolidayQuiz;
  answers: HolidayAnswers;
  result: HolidayResult;
  isOwn: boolean;
  onChange: (questionId: string, step: SurveyAnswerKind) => void;
}
