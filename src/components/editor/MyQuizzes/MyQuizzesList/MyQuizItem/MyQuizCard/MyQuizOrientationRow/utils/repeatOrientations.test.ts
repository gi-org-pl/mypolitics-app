import { describe, expect, it } from "vitest";

import { repeatOrientations } from "./repeatOrientations";

describe("repeatOrientations()", () => {
  describe("given fewer orientations than places", () => {
    it("repeats them in order, each place with its own key", () => {
      const items = repeatOrientations([{ color: "#A" }, { color: "#B" }], 5);

      expect(items.map(({ orientation }) => orientation.color)).toEqual([
        "#A",
        "#B",
        "#A",
        "#B",
        "#A",
      ]);
      expect(new Set(items.map(({ key }) => key)).size).toBe(5);
    });
  });

  describe("given no orientations", () => {
    it("gives an empty row", () => {
      expect(repeatOrientations([], 5)).toEqual([]);
    });
  });
});
