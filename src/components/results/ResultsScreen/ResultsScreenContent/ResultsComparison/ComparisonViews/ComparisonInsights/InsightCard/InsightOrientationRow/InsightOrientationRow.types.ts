import type { DrawnPerson, InsightOrientation } from "@/types/comparison";

export interface InsightOrientationRowProps {
  insight: InsightOrientation;
  people: DrawnPerson[]; // everyone of the comparison, the taker first
}
