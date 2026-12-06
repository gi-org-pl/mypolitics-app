import { describe, expect, it } from "vitest";

import { toCompassAxisIds } from "./toCompassAxisIds";

describe("toCompassAxisIds", () => {
  describe("given both sides", () => {
    it("lists X first", () => {
      expect(toCompassAxisIds({ x: "a", y: "b" })).toEqual(["a", "b"]);
    });
  });

  describe("given only one side", () => {
    it("lists just that one", () => {
      expect(toCompassAxisIds({ y: "b" })).toEqual(["b"]);
      expect(toCompassAxisIds({ x: "a" })).toEqual(["a"]);
    });
  });

  describe("given no side", () => {
    it("lists nothing", () => {
      expect(toCompassAxisIds({})).toEqual([]);
    });
  });

  describe("given the same axis as X and Y", () => {
    it("The same axis cannot be both X and Y", () => {
      expect(toCompassAxisIds({ x: "a", y: "a" })).toBeUndefined();
    });
  });
});
