import type { DrawnPerson, InsightSide } from "@/types/comparison";

export interface InsightCardProps {
  title: string;
  side: InsightSide;
  people: DrawnPerson[]; // everyone of the comparison, the taker first
  footer: string; // the footer control, with the count of its side
  onFooterClick: () => void;
}
