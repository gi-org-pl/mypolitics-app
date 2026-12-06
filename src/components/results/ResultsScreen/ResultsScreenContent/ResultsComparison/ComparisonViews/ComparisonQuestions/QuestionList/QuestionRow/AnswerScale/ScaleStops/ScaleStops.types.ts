import type { DrawnPerson } from "@/types/comparison";

import type { ScaleDrawing } from "../AnswerScale.types";

export interface ScaleStopsProps {
  drawing: ScaleDrawing;
  people: DrawnPerson[]; // everyone of the comparison, the taker first
}
