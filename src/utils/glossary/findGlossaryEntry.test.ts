import { describe, expect, it } from "vitest";

import {
  GLOSSARY_ENTRIES,
  RESULT_MODULE_GLOSSARY_ENTRY,
} from "@/constants/glossary";
import { RESULT_MODULE_TYPES } from "@/constants/results";

import { findGlossaryEntry } from "./findGlossaryEntry";

describe("findGlossaryEntry()", () => {
  describe("given an id of the glossary", () => {
    it("returns its entry", () => {
      expect(findGlossaryEntry("axis")?.id).toBe("axis");
    });
  });

  describe("given an id no entry has", () => {
    it("returns nothing", () => {
      expect(findGlossaryEntry("axis", [])).toBeUndefined();
    });
  });

  describe("given every result module type", () => {
    it("finds an entry of the results group for each", () => {
      for (const type of RESULT_MODULE_TYPES) {
        expect(
          findGlossaryEntry(RESULT_MODULE_GLOSSARY_ENTRY[type])?.group,
        ).toBe("results");
      }
    });
  });

  describe("given the whole glossary", () => {
    it("has each id once", () => {
      const ids = GLOSSARY_ENTRIES.map(({ id }) => id);

      expect(new Set(ids).size).toBe(ids.length);
    });
  });
});
