import { describe, expect, it } from "vitest";

import { renderHookWithI18n } from "@/utils/vitest/renderHookWithI18n";

import { useRaceStatements } from "./useRaceStatements";

const getStatements = (...names: string[]) =>
  renderHookWithI18n(() => useRaceStatements(names)).result.current;

describe("useRaceStatements", () => {
  describe("given two results", () => {
    it("speaks for one at a time", () => {
      expect(getStatements("Lew", "Orzeł")).toEqual([
        "W tej sprawie rację ma „Orzeł”.",
        "W tej sprawie rację ma „Lew”.",
      ]);
    });
  });

  describe("given more", () => {
    it("speaks for two at once", () => {
      expect(getStatements("Lew", "Orzeł", "Sowa")).toEqual([
        "W tej sprawie rację mają „Orzeł” i „Sowa”.",
        "W tej sprawie rację mają „Lew” i „Sowa”.",
        "W tej sprawie rację mają „Lew” i „Orzeł”.",
      ]);
    });
  });
});
