import type { DrawnPerson } from "@/types/comparison";
import type { Orientation } from "@/types/orientation";
import type { RowQuestion } from "./QuestionRow/QuestionRow.types";

export interface QuestionListProps {
  questions: RowQuestion[]; // the questions to list, in the order they are listed
  other: Orientation; // who the other side is
  openIds: string[]; // the questions whose row is open
  onToggle: (questionId: string) => void; // a row was pressed
  people?: DrawnPerson[]; // everyone of the comparison, the taker first. Given = every row draws the answers under its question
}
