import type { PartnerSection } from "../PartnersList.types";

// How many organisations the wall holds in all, and whether any of them waits
// behind "Pokaż wszystkie" at some width.
export const getPartnersSummary = (sections: readonly PartnerSection[]) => ({
  total: sections.reduce((sum, section) => sum + section.partners.length, 0),
  hasHidden: sections.some(
    ({ partners, visibleCount }) =>
      partners.length > Math.min(visibleCount.phone, visibleCount.desktop),
  ),
});
