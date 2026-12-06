import type { QuizOrientation } from "@/types/orientation";
import type { SurveyAxis } from "@/types/survey";

export interface AdminQuizAxisProps {
  axis: SurveyAxis;
  orientations: QuizOrientation[]; // of the quiz, to name the ends
}
