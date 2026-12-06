import { describe, expect, it } from "vitest";

import type { PartnerSection } from "../PartnersList.types";
import { getPartnersSummary } from "./getPartnersSummary";

const toSection = (
  count: number,
  visibleCount: PartnerSection["visibleCount"],
): PartnerSection => ({
  title: { id: "Grupa" },
  visibleCount,
  partners: Array.from({ length: count }, (_, index) => ({
    title: `Partner ${index + 1}`,
    logoUrl: `/partner-${index + 1}.png`,
  })),
});

describe("getPartnersSummary()", () => {
  describe("given groups with logos behind the button", () => {
    it("counts every organisation and says some are hidden", () => {
      expect(
        getPartnersSummary([
          toSection(9, { phone: 6, desktop: 6 }),
          toSection(24, { phone: 9, desktop: 18 }),
        ]),
      ).toEqual({ total: 33, hasHidden: true });
    });
  });

  describe("given a group that a phone shows only in part", () => {
    it("says some are hidden", () => {
      expect(
        getPartnersSummary([toSection(12, { phone: 9, desktop: 18 })])
          .hasHidden,
      ).toBe(true);
    });
  });

  describe("given groups that show every logo", () => {
    it("says none is hidden", () => {
      expect(
        getPartnersSummary([toSection(6, { phone: 6, desktop: 6 })]),
      ).toEqual({ total: 6, hasHidden: false });
    });
  });
});
