import type { DrawnPerson } from "@/types/comparison";
import type { RowQuestion } from "./QuestionRow/QuestionRow.types";

export interface QuestionListProps {
  questions: RowQuestion[]; // the questions to list, in the order they are listed
  people: DrawnPerson[]; // everyone of the comparison, the taker first
}
