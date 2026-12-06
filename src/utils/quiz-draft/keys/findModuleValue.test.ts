import { describe, expect, it } from "vitest";

import { findModuleValue } from "./findModuleValue";

const module = {
  values: [
    { key: "marker", value: 50 },
    { key: "description", value: { pl: "Opis" } },
  ],
};

describe("findModuleValue()", () => {
  describe("given a key the module holds", () => {
    it("returns the value as saved", () => {
      expect(findModuleValue(module, "marker")).toBe(50);
      expect(findModuleValue(module, "description")).toEqual({ pl: "Opis" });
    });
  });

  describe("given a key the module leaves out", () => {
    it("returns nothing", () => {
      expect(findModuleValue(module, "lowMatch")).toBe(undefined);
    });
  });
});
