import { describe, expect, it } from "vitest";

import { readSchemaVersion } from "./readSchemaVersion";

describe("readSchemaVersion()", () => {
  describe("given an object with a schema version", () => {
    it("returns the version as it is", () => {
      expect(readSchemaVersion({ schemaVersion: 1 })).toBe(1);
      expect(readSchemaVersion({ schemaVersion: "2" })).toBe("2");
    });
  });

  describe("given an object without one, null, or not an object", () => {
    it("returns nothing", () => {
      for (const input of [{}, null, "text", 1, undefined]) {
        expect(readSchemaVersion(input)).toBeUndefined();
      }
    });
  });
});
