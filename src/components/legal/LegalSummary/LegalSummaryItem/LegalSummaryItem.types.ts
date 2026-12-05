import type { LegalSummaryItem } from "@/types/legal";

export interface LegalSummaryItemProps extends LegalSummaryItem {
  // The text of the heading the point leads to.
  sectionTitle: string;
}
