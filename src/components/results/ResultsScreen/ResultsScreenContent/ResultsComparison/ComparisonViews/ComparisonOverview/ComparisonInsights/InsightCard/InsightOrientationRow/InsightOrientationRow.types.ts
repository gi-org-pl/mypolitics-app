import type { InsightOrientation } from "@/types/comparison";
import type { Orientation } from "@/types/orientation";

export interface InsightOrientationRowProps {
  insight: InsightOrientation;
  others: Orientation[]; // everyone but the taker as the bars draw them, in the order of the values
}
