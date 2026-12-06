import type { DrawnPerson } from "@/types/comparison";

export interface AnswerChipProps {
  text: string; // the answer
  people: DrawnPerson[]; // who chose it
}
