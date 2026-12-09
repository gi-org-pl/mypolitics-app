import { describe, expect, it } from "vitest";

import type { HomePressEntry } from "@/types/home";

import { splitPressEntries } from "./splitPressEntries";

const toEntry = (outlet: string, isHighlighted?: boolean): HomePressEntry => ({
  outlet,
  logoUrl: `/${outlet}.png`,
  headline: `Headline of ${outlet}`,
  date: "2025-05-01",
  url: `https://${outlet}.example/article`,
  kind: "article",
  isHighlighted,
});

describe("splitPressEntries()", () => {
  describe("given highlighted and other publications mixed", () => {
    it("puts the highlighted ones apart, each part in the given order", () => {
      const a = toEntry("a");
      const b = toEntry("b", true);
      const c = toEntry("c");
      const d = toEntry("d", true);

      expect(splitPressEntries([a, b, c, d])).toEqual({
        highlighted: [b, d],
        others: [a, c],
      });
    });
  });

  describe("given no publications", () => {
    it("returns two empty parts", () => {
      expect(splitPressEntries([])).toEqual({ highlighted: [], others: [] });
    });
  });
});
