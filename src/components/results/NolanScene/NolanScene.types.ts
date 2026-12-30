import type { CompassPlanePoint } from "@/types/results";
import type { SurveyAnswerKind } from "@/types/survey";

// What one question of the quiz did to the place on the compass.
export interface CompassAnswer {
  questionId: string;
  categoryId?: string;
  thesis: string;
  answer?: string; // absent = the question was skipped
  kind?: SurveyAnswerKind; // absent with the answer
  move: CompassPlanePoint;
}
