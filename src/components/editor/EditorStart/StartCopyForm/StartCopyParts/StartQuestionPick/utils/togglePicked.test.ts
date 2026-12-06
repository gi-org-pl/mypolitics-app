import { describe, expect, it } from "vitest";

import { togglePicked } from "./togglePicked";

const ALL = ["a", "b", "c", "d"];

describe("togglePicked()", () => {
  describe("given an id that is not picked", () => {
    it("adds it in the order of all ids", () => {
      expect(togglePicked(ALL, ["a", "d"], "b")).toEqual(["a", "b", "d"]);
    });
  });

  describe("given an id that is picked", () => {
    it("takes it away", () => {
      expect(togglePicked(ALL, ["a", "b", "d"], "b")).toEqual(["a", "d"]);
    });
  });

  describe("given picked ids that are not among all ids", () => {
    it("drops them", () => {
      expect(togglePicked(ALL, ["x", "a"], "c")).toEqual(["a", "c"]);
    });
  });

  describe("given the last picked id", () => {
    it("leaves none", () => {
      expect(togglePicked(ALL, ["c"], "c")).toEqual([]);
    });
  });
});
