import { describe, expect, it } from "vitest";

import type { GlossaryEntry } from "@/types/glossary";

import { filterGlossary } from "./filterGlossary";

const entries = [
  { id: "axis", term: { id: "Oś" }, text: { id: "Para przeciwnych stron" } },
  { id: "compass", term: { id: "Kompas" }, text: { id: "Mapa z dwóch osi" } },
] as GlossaryEntry[];
const translate = (message: GlossaryEntry["term"]) => message.id;

describe("filterGlossary()", () => {
  describe("given no search", () => {
    it("keeps every entry", () => {
      expect(filterGlossary(entries, " ", translate)).toEqual(entries);
    });
  });

  describe("given a search", () => {
    it("matches the term or the text, ignoring case", () => {
      expect(
        filterGlossary(entries, "KOMPAS", translate).map(({ id }) => id),
      ).toEqual(["compass"]);
      expect(
        filterGlossary(entries, "stron", translate).map(({ id }) => id),
      ).toEqual(["axis"]);
      expect(filterGlossary(entries, "xyz", translate)).toEqual([]);
    });
  });
});
