import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";

import { getClosestEntry } from "./getClosestEntry";

const entry = (id: string, value?: number) => ({
  orientation: createOrientation(id, id),
  value,
});

const getClosestId = (...entries: ReturnType<typeof entry>[]) =>
  getClosestEntry(entries).orientation.id;

describe("getClosestEntry", () => {
  describe("given entries with values", () => {
    it("is the highest, the first one of equals", () => {
      expect(getClosestId(entry("a", 20), entry("b", 70), entry("c", 70))).toBe(
        "b",
      );
    });
  });

  describe("given entries without a value", () => {
    it("puts them under a zero, and is the first when there is no value", () => {
      expect(getClosestId(entry("a"), entry("b", 0))).toBe("b");
      expect(getClosestId(entry("a"), entry("b"))).toBe("a");
    });
  });
});
