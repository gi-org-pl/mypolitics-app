import { describe, expect, it } from "vitest";

import { shuffle } from "./shuffle";

// A random that gives the numbers it is given, one by one, round and round.
const sequence = (numbers: number[]) => {
  let index = 0;

  return () => {
    const number = numbers[index % numbers.length] ?? 0;

    index += 1;

    return number;
  };
};

describe("shuffle()", () => {
  describe("given items", () => {
    it("returns the same items, each once", () => {
      const items = ["a", "b", "c", "d", "e"];

      expect([...shuffle(items)].sort()).toEqual(items);
    });

    it("leaves the given array as it was", () => {
      const items = ["a", "b", "c"];

      shuffle(items, () => 0);

      expect(items).toEqual(["a", "b", "c"]);
    });

    it("puts them in the order the random numbers pick", () => {
      // Each step swaps the last unplaced item with the first one.
      expect(shuffle(["a", "b", "c"], () => 0)).toEqual(["b", "c", "a"]);
      // Each step leaves the last unplaced item where it is.
      expect(shuffle(["a", "b", "c"], () => 0.9999)).toEqual(["a", "b", "c"]);
      expect(shuffle(["a", "b", "c"], sequence([0.5, 0]))).toEqual([
        "c",
        "a",
        "b",
      ]);
    });
  });

  describe("given one item or none", () => {
    it("returns a copy of them", () => {
      expect(shuffle(["a"])).toEqual(["a"]);
      expect(shuffle([])).toEqual([]);
    });
  });
});
