import { describe, expect, it } from "vitest";

import {
  RANKING_WITHOUT_VALUES_TEXT,
  SEPARATE_AXIS_TEXTS,
} from "@/constants/glossary";
import type { GlossaryEntryId } from "@/types/glossary";
import type { ResolvedModule, ResultEntry } from "@/types/results";
import { findGlossaryEntry } from "@/utils/glossary/findGlossaryEntry";
import {
  SCENE_CATEGORY_RANKING,
  SCENE_COMPASS,
  SCENE_RANKING,
} from "@/utils/module-scene/sceneModules.fixtures";
import { findModule } from "@/utils/result-modules/resolvedModules.fixtures";

import { getModuleExplanation } from "./getModuleExplanation";

const strip = <Entry extends ResultEntry>(entry: Entry): Entry => ({
  ...entry,
  value: undefined,
});

const [FIRST_ENTRY, ...OTHER_ENTRIES] = SCENE_RANKING.entries;

describe("getModuleExplanation()", () => {
  describe("given a module with the values of the person", () => {
    it.each<[GlossaryEntryId, ResolvedModule]>([
      ["compass", SCENE_COMPASS],
      ["module-ranking", SCENE_RANKING],
      ["module-ranking", SCENE_CATEGORY_RANKING],
    ])("returns the words of the glossary: %s", (entryId, module) => {
      const text = findGlossaryEntry(entryId)?.text;

      expect(text).toBeDefined();
      expect(getModuleExplanation(module)).toBe(text);
    });
  });

  describe("given axes", () => {
    it.each<["double_axis" | "multi_axis", GlossaryEntryId]>([
      ["double_axis", "module-two-sided-axis"],
      ["multi_axis", "module-axis-set"],
    ])("explains the scale the module uses: %s", (type, entryId) => {
      const module = findModule(type);

      expect(getModuleExplanation(module)).toBe(
        findGlossaryEntry(entryId)?.text,
      );
      expect(getModuleExplanation({ ...module, axisScale: "separate" })).toBe(
        SEPARATE_AXIS_TEXTS[type],
      );
    });
  });

  describe("given a ranking in which only one result has a value", () => {
    it("returns the words of the glossary", () => {
      expect(
        getModuleExplanation({
          ...SCENE_RANKING,
          entries: [FIRST_ENTRY, ...OTHER_ENTRIES.map(strip)],
        }),
      ).toBe(findGlossaryEntry("module-ranking")?.text);
    });
  });

  describe("given a ranking in which no result has a value", () => {
    it.each<[string, ResolvedModule]>([
      [
        "one list",
        { ...SCENE_RANKING, entries: SCENE_RANKING.entries.map(strip) },
      ],
      [
        "by categories",
        {
          ...SCENE_CATEGORY_RANKING,
          categories: SCENE_CATEGORY_RANKING.categories.map((category) => ({
            ...category,
            entries: category.entries.map(strip),
          })),
        },
      ],
    ])("returns the words that promise no percents: %s", (_, module) => {
      expect(getModuleExplanation(module)).toBe(RANKING_WITHOUT_VALUES_TEXT);
    });
  });
});
