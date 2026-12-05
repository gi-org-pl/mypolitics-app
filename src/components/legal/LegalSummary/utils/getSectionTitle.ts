import type { LegalHeading, LegalSummaryItem } from "@/types/legal";

// The name of the section a point of the summary leads to: the text of its
// heading. The build already refuses a point whose section does not exist,
// so the heading of the point itself is only a last resort.
export const getSectionTitle = (
  item: LegalSummaryItem,
  headings: LegalHeading[],
): string =>
  headings.find((heading) => heading.id === item.section)?.text ?? item.heading;
