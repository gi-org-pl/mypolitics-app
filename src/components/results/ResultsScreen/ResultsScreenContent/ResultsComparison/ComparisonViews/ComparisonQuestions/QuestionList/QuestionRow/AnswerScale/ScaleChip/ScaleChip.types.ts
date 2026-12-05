import type { DrawnPerson } from "@/types/comparison";

export interface ScaleChipProps {
  text: string; // the answer
  people: DrawnPerson[]; // who chose it
}
