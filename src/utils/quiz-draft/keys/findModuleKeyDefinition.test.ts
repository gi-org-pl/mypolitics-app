import { describe, expect, it } from "vitest";

import { RESULT_MODULE_VALUE_DEFINITIONS } from "@/constants/results";

import { findModuleKeyDefinition } from "./findModuleKeyDefinition";

describe("findModuleKeyDefinition()", () => {
  describe("given a key the type reads", () => {
    it("returns the definition of the key", () => {
      expect(findModuleKeyDefinition("single_axis", "marker")).toBe(
        RESULT_MODULE_VALUE_DEFINITIONS.marker,
      );
    });
  });

  describe("given a key the type does not read", () => {
    it("returns nothing", () => {
      expect(findModuleKeyDefinition("single_axis", "visibleRows")).toBe(
        undefined,
      );
    });
  });

  describe("given a type the tables do not know", () => {
    it("returns nothing, also for names on the object prototype", () => {
      expect(findModuleKeyDefinition("hologram", "description")).toBe(
        undefined,
      );
      expect(findModuleKeyDefinition("toString", "description")).toBe(
        undefined,
      );
    });
  });
});
