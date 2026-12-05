import { describe, expect, it } from "vitest";

import { QUIZ_DRAFT_KEYS } from "@/constants/quiz-draft";

import { findKeyDefinition } from "./findKeyDefinition";

describe("findKeyDefinition()", () => {
  describe("given a key listed by its full name", () => {
    it("returns its definition", () => {
      expect(findKeyDefinition("orientation", "color")).toEqual({
        list: "config",
        kind: "color",
      });
    });
  });

  describe("given a key covered by a row ending with .*", () => {
    it("returns the definition of that row", () => {
      expect(findKeyDefinition("orientation", "avatar.part.hair")).toBe(
        QUIZ_DRAFT_KEYS.orientation["avatar.part.*"],
      );
    });
  });

  describe("given only the prefix of such a row", () => {
    it("returns nothing", () => {
      expect(findKeyDefinition("orientation", "avatar.part.")).toBeUndefined();
    });
  });

  describe("given a key no table lists", () => {
    it("returns nothing", () => {
      expect(findKeyDefinition("answer", "colour")).toBeUndefined();
    });
  });

  describe("given a key that names an inherited object property", () => {
    it("returns nothing", () => {
      for (const key of ["constructor", "toString", "__proto__"]) {
        expect(findKeyDefinition("orientation", key)).toBeUndefined();
      }
    });
  });

  describe("given a key known to another entity only", () => {
    it("returns nothing", () => {
      expect(findKeyDefinition("question", "step")).toBeUndefined();
    });
  });

  describe("given a table with one more row", () => {
    it("finds the new key without any other change", () => {
      const tables = {
        ...QUIZ_DRAFT_KEYS,
        orientation: {
          ...QUIZ_DRAFT_KEYS.orientation,
          motto: { list: "copies" as const, kind: "text" as const },
        },
      };

      expect(findKeyDefinition("orientation", "motto", tables)).toEqual({
        list: "copies",
        kind: "text",
      });
    });
  });
});
