import type { ComparedQuestion, DrawnPerson } from "@/types/comparison";
import type { Orientation } from "@/types/orientation";
import type { SurveyPossibleAnswer } from "@/types/survey";

import type { SideProps } from "./Side/Side.types";

export interface QuestionRowProps {
  compared: RowQuestion; // the question, what each side answers it, and how the two stand on it
  other: Orientation; // who the other side is
  isOpen: boolean;
  onToggle: (questionId: string) => void;
  people?: DrawnPerson[]; // everyone of the comparison, the taker first. Given with the answers = the answers are drawn under the question
}

// A side of an opened row, with what tells it from the other one.
export interface RowSide extends SideProps {
  id: "other" | "taker";
}

// A question of the list, with everyone's answers when they are drawn under
// it: one list per person, the taker first.
export interface RowQuestion extends ComparedQuestion {
  answers?: SurveyPossibleAnswer[][];
}
