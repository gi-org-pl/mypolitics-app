import type { LegalHeading, LegalSummaryItem } from "@/types/legal";

export interface LegalSummaryProps {
  items: LegalSummaryItem[];
  // The headings of the document, to name the section each point leads to.
  headings: LegalHeading[];
}
