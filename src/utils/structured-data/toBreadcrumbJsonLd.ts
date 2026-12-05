import { SITE_URL } from "@/constants/document";
import { SCHEMA_CONTEXT } from "@/constants/organization";
import type { BreadcrumbStep, JsonLd } from "@/types/structured-data";

// The trail from the home page to a page, step by step.
export const toBreadcrumbJsonLd = (
  steps: readonly BreadcrumbStep[],
): JsonLd => ({
  "@context": SCHEMA_CONTEXT,
  "@type": "BreadcrumbList",
  itemListElement: steps.map(({ name, path }, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name,
    item: `${SITE_URL}${path}`,
  })),
});
