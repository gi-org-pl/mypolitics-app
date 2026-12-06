import { describe, expect, it } from "vitest";

import { RESULT_MODULE_VALUE_DEFINITIONS } from "@/constants/results";
import type { ResultModuleValueDefinition } from "@/types/results";

import { isValidModuleValue } from "./isValidModuleValue";

const { marker, lowMatch, description, visibleRows } =
  RESULT_MODULE_VALUE_DEFINITIONS;

describe("isValidModuleValue()", () => {
  describe("given a number key", () => {
    it("takes a whole number within the bounds", () => {
      expect(isValidModuleValue(marker, 0)).toBe(true);
      expect(isValidModuleValue(marker, 70)).toBe(true);
      expect(isValidModuleValue(marker, 100)).toBe(true);
    });

    it("takes the word that switches the key off", () => {
      expect(isValidModuleValue(marker, "none")).toBe(true);
    });

    it("refuses numbers out of bounds, fractions and other words", () => {
      expect(isValidModuleValue(marker, 101)).toBe(false);
      expect(isValidModuleValue(marker, -1)).toBe(false);
      expect(isValidModuleValue(marker, 2.5)).toBe(false);
      expect(isValidModuleValue(marker, "abc")).toBe(false);
    });

    it("refuses any word on a key that has no off word", () => {
      expect(isValidModuleValue(visibleRows, "none")).toBe(false);
    });
  });

  describe("given a choice key", () => {
    it("takes one of its choices only", () => {
      expect(isValidModuleValue(lowMatch, "named")).toBe(true);
      expect(isValidModuleValue(lowMatch, "other")).toBe(false);
      expect(isValidModuleValue(lowMatch, 1)).toBe(false);
    });
  });

  describe("given a localized text key", () => {
    it("takes a text per language and nothing else", () => {
      expect(isValidModuleValue(description, { pl: "Tekst" })).toBe(true);
      expect(
        isValidModuleValue(description, { pl: 1 } as unknown as never),
      ).toBe(false);
      expect(isValidModuleValue(description, "Tekst")).toBe(false);
    });
  });

  describe("given a text key", () => {
    it("takes a string only", () => {
      const definition = { kind: "text" } as ResultModuleValueDefinition;

      expect(isValidModuleValue(definition, "a")).toBe(true);
      expect(isValidModuleValue(definition, 1)).toBe(false);
    });
  });

  describe("given a colour key", () => {
    it("takes a colour that passes the colour check", () => {
      const definition = { kind: "color" } as ResultModuleValueDefinition;

      expect(isValidModuleValue(definition, "#ff0000")).toBe(true);
      expect(isValidModuleValue(definition, "blue")).toBe(false);
      expect(isValidModuleValue(definition, 3)).toBe(false);
    });
  });
});
