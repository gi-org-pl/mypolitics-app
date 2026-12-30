import { describe, expect, it } from "vitest";

import type { StartSource } from "../EditorStart.types";
import { filterSources } from "./filterSources";

const SOURCES: StartSource[] = [
  { key: "a", kind: "draft", ref: "a", title: "Wybory Miejskie" },
  { key: "b", kind: "draft", ref: "b", title: "Test poglądów" },
  { key: "c", kind: "quiz", ref: "c", title: "Quiz prezydencki" },
];

const keys = (sources: StartSource[]) => sources.map(({ key }) => key);

describe("filterSources()", () => {
  describe("given an empty search", () => {
    it("keeps all the sources", () => {
      expect(filterSources(SOURCES, "")).toEqual(SOURCES);
      expect(filterSources(SOURCES, "   ")).toEqual(SOURCES);
    });
  });

  describe("given text in another letter case", () => {
    it("keeps the sources whose title holds it", () => {
      expect(keys(filterSources(SOURCES, "  wYBORY "))).toEqual(["a"]);
      expect(keys(filterSources(SOURCES, "POGLĄD"))).toEqual(["b"]);
    });
  });

  describe("given text without its diacritics", () => {
    it("keeps the sources whose title holds it", () => {
      expect(keys(filterSources(SOURCES, "pogladow"))).toEqual(["b"]);
    });
  });

  describe("given text no title holds", () => {
    it("keeps none", () => {
      expect(filterSources(SOURCES, "xyz")).toEqual([]);
    });
  });
});
