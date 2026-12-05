import { describe, expect, it } from "vitest";

import { toMockId } from "./toMockId";

const UUID_V4 =
  /^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/;

// Reads a mock identifier back: the Mongo identifier and the suffix.
const readBack = (id: string) => {
  const digits = id.replaceAll("-", "");

  return {
    legacyId: digits.slice(0, 12) + digits.slice(13, 16) + digits.slice(17, 26),
    suffix: Number.parseInt(digits.slice(26), 16),
  };
};

describe("toMockId", () => {
  describe("given a Mongo identifier of the old site", () => {
    it("puts its digits into a UUID v4 in order, ending in six zeros", () => {
      expect(toMockId("aaaaaaaabbbbcccdddeeeeee")).toBe(
        "aaaaaaaa-bbbb-4ccc-8ddd-eeeeee000000",
      );
      expect(toMockId("606d83eb9e9c380006447f27")).toBe(
        "606d83eb-9e9c-4380-8006-447f27000000",
      );
    });

    it("is a lower-case UUID v4 even for an identifier in upper case", () => {
      const id = toMockId("606D83EB9E9C380006447F27");

      expect(id).toBe("606d83eb-9e9c-4380-8006-447f27000000");
      expect(id).toMatch(UUID_V4);
    });

    it("can be read back", () => {
      expect(readBack(toMockId("606d89af9e9c380006455172", 0x1_03))).toEqual({
        legacyId: "606d89af9e9c380006455172",
        suffix: 0x1_03,
      });
    });
  });

  describe("given a suffix", () => {
    it("ends in the suffix as six hexadecimal digits", () => {
      expect(toMockId("606d83eb9e9c380006447f27", 1)).toBe(
        "606d83eb-9e9c-4380-8006-447f27000001",
      );
      expect(toMockId("606d83eb9e9c380006447f27", 0xff_ff_ff)).toBe(
        "606d83eb-9e9c-4380-8006-447f27ffffff",
      );
    });

    it("throws for a suffix that does not fit in six digits or is not a whole number", () => {
      expect(() => toMockId("606d83eb9e9c380006447f27", -1)).toThrow(
        RangeError,
      );
      expect(() => toMockId("606d83eb9e9c380006447f27", 0x1_00_00_00)).toThrow(
        RangeError,
      );
      expect(() => toMockId("606d83eb9e9c380006447f27", 1.5)).toThrow(
        RangeError,
      );
    });
  });

  describe("given a UUID made from a Mongo identifier", () => {
    it("is the same UUID with no suffix", () => {
      expect(toMockId("606D83EB-9E9C-4380-8006-447F27000000")).toBe(
        "606d83eb-9e9c-4380-8006-447f27000000",
      );
    });

    it("takes a suffix in place of its six zeros, as its Mongo identifier would", () => {
      expect(toMockId("606d83eb-9e9c-4380-8006-447f27000000", 0x1_02)).toBe(
        toMockId("606d83eb9e9c380006447f27", 0x1_02),
      );
    });
  });

  describe("given a record that already has a UUID", () => {
    it("keeps it, in lower case", () => {
      expect(toMockId("8FB2FC66-4C93-4BBB-9FF1-D5A8B4A7B743")).toBe(
        "8fb2fc66-4c93-4bbb-9ff1-d5a8b4a7b743",
      );
    });

    it("throws when a suffix is asked for", () => {
      expect(() => toMockId("8fb2fc66-4c93-4bbb-9ff1-d5a8b4a7b743", 1)).toThrow(
        TypeError,
      );
    });
  });

  describe("given anything else", () => {
    it("throws", () => {
      expect(() => toMockId("")).toThrow(TypeError);
      expect(() => toMockId("606d83eb9e9c380006447f2")).toThrow(TypeError);
      expect(() => toMockId("606d83eb9e9c380006447f2g")).toThrow(TypeError);
    });
  });
});
