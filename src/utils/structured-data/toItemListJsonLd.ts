import { SITE_URL } from "@/constants/document";
import { SCHEMA_CONTEXT } from "@/constants/organization";
import type { ItemListEntry, JsonLd } from "@/types/structured-data";

// A list of pages in the order a page shows them (the quizzes of /quizzes),
// numbered from one, each by its name and absolute address.
export const toItemListJsonLd = (
  name: string,
  entries: readonly ItemListEntry[],
): JsonLd => ({
  "@context": SCHEMA_CONTEXT,
  "@type": "ItemList",
  name,
  numberOfItems: entries.length,
  itemListElement: entries.map((entry, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: entry.name,
    url: `${SITE_URL}${entry.path}`,
  })),
});
