import type { DrawnPerson, InsightSide } from "@/types/comparison";
import type { Orientation } from "@/types/orientation";

export interface InsightCardProps {
  title: string;
  markUrl: string; // the icon before the title: a tick where people agree, a cross where they differ
  side: InsightSide;
  people: DrawnPerson[]; // everyone of the comparison, the taker first
  others: Orientation[]; // everyone but the taker as the bars draw them, in the same order
  footer: string; // the footer control, with the count of its side
  onFooterClick?: () => void; // absent = no footer
}
