import type { ComparedQuestion, DrawnPerson } from "@/types/comparison";
import type { SurveyPossibleAnswer } from "@/types/survey";

export interface QuestionRowProps {
  compared: RowQuestion; // the question, everyone's answers to it, and how the taker and the other side stand on it
  people: DrawnPerson[]; // everyone of the comparison, the taker first
}

// A question of the list with everyone's answers: one list per person, the
// taker first.
export interface RowQuestion extends ComparedQuestion {
  answers: SurveyPossibleAnswer[][];
}
