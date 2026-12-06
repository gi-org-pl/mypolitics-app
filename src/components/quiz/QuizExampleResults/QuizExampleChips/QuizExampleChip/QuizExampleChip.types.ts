import type { Orientation } from "@/types/orientation";

export interface QuizExampleChipProps {
  leader?: Orientation; // what leads the example; absent = it is named by its number
  number: number; // its place among the examples, from 1
  isActive: boolean;
  onSelect: () => void;
}
