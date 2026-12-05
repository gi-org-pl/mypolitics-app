import type { DrawnPerson, InsightQuestion } from "@/types/comparison";

export interface InsightQuestionRowProps {
  insight: InsightQuestion;
  people: DrawnPerson[]; // everyone of the comparison, the taker first
}
